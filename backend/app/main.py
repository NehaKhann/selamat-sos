import hashlib
import hmac
import json
import secrets
from collections import defaultdict, deque
from contextlib import asynccontextmanager
from datetime import timedelta
from io import BytesIO
from threading import Lock
from time import monotonic
from uuid import uuid4

import jwt
from argon2 import PasswordHasher
from argon2.exceptions import VerifyMismatchError
from fastapi import (
    BackgroundTasks,
    Depends,
    FastAPI,
    File,
    Form,
    HTTPException,
    Request,
    Response,
    UploadFile,
)
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from PIL import Image, ImageOps, UnidentifiedImageError
from pydantic import ValidationError
from sqlalchemy import delete, select, update
from sqlalchemy.exc import IntegrityError, SQLAlchemyError
from sqlalchemy.orm.exc import StaleDataError
from starlette.concurrency import run_in_threadpool

from . import weather
from .config import settings
from .intelligence import process
from .models import Case, CaseEvent, CasePhoto, User, now
from .repository import Session, demo_case, demo_cases
from .scenarios import SCENARIOS
from .schemas import Login, Report, Review, WeatherEvaluate

config = settings()
hasher = PasswordHasher()
expirations = defaultdict(deque)
limiter_lock = Lock()
transitions = {
    "received": {"acknowledged", "reviewing"},
    "acknowledged": {"reviewing", "dispatched", "resolved"},
    "reviewing": {"dispatched", "resolved"},
    "dispatched": {"resolved"},
    "resolved": set(),
}


def digest(value: str):
    return hashlib.sha256(value.encode()).hexdigest()


def enforce_limit(request, group, maximum):
    key = (group, request.client.host if request.client else "unknown")
    cutoff = monotonic() - 60
    with limiter_lock:
        for expired in [key for key, window in expirations.items() if window and window[-1] < cutoff]:
            del expirations[expired]
        window = expirations[key]
        while window and window[0] < cutoff:
            window.popleft()
        if len(window) >= maximum:
            raise HTTPException(429, "Too many attempts. Try again in a minute.")
        window.append(monotonic())


@asynccontextmanager
async def lifespan(_app):
    with Session.begin() as db:
        if config.demo_dispatcher_password:
            user = db.scalar(select(User).where(User.username == config.demo_dispatcher_username))
            if user:
                user.password_hash = hasher.hash(config.demo_dispatcher_password)
            else:
                db.add(User(username=config.demo_dispatcher_username, password_hash=hasher.hash(config.demo_dispatcher_password)))
        db.execute(delete(Case).where(Case.is_demo.is_(True), Case.created_at < now() - timedelta(hours=config.data_retention_hours)))
        db.execute(delete(CasePhoto).where(CasePhoto.uploaded_at < now() - timedelta(hours=config.photo_retention_hours)))
        db.execute(update(Case).where(
            Case.is_demo.is_(True), Case.processing_status == "processing",
            Case.updated_at < now() - timedelta(minutes=5),
        ).values(processing_status="failed"))
    yield


app = FastAPI(title="SELAMAT SOS Demo API", lifespan=lifespan)
app.add_middleware(CORSMiddleware, allow_origins=config.origins, allow_methods=["GET", "POST", "PATCH", "DELETE"], allow_headers=["Authorization", "Content-Type"])


@app.middleware("http")
async def request_boundary(request, call_next):
    is_report = request.url.path == "/api/reports" and request.method == "POST"
    is_photo = request.url.path.endswith("/photos") and request.method == "POST"
    if is_report or is_photo:
        limit = (config.max_audio_size_mb * 1024**2 + 24000) if is_report else (config.max_photo_size_mb * 1024**2 + 12000)
        length = request.headers.get("content-length")
        if length is not None and (not length.isdecimal() or len(length) > 10 or int(length) > limit):
            message = "Photo upload is too large." if is_photo else "Report is too large."
            return JSONResponse({"detail": message}, status_code=413, headers={"Cache-Control": "no-store"})
        data = bytearray()
        async for chunk in request.stream():
            if len(data) + len(chunk) > limit:
                message = "Photo upload is too large." if is_photo else "Report is too large."
                return JSONResponse({"detail": message}, status_code=413, headers={"Cache-Control": "no-store"})
            data.extend(chunk)
        request._body = bytes(data)
    response = await call_next(request)
    if request.url.path.startswith("/api/"):
        response.headers["Cache-Control"] = "no-store"
        response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.exception_handler(RequestValidationError)
@app.exception_handler(ValidationError)
async def invalid(_request, exc):
    fields = [".".join(str(part) for part in issue["loc"]) or "report" for issue in exc.errors()]
    return JSONResponse({"detail": "Check these fields: " + ", ".join(fields)}, status_code=422)


@app.exception_handler(SQLAlchemyError)
async def database_error(_request, _error):
    return JSONResponse({"detail": "The demo database is unavailable."}, status_code=503)


def bearer(request: Request):
    scheme, _, token = request.headers.get("authorization", "").partition(" ")
    return token if scheme.lower() == "bearer" and len(token) <= 2048 else ""


def dispatcher(request: Request):
    try:
        token = jwt.decode(bearer(request), config.jwt_secret, algorithms=["HS256"], audience="selamat-dispatch", options={"require": ["exp", "iat", "sub"]})
        if not config.demo_dispatcher_password or token["sub"] != config.demo_dispatcher_username:
            raise ValueError
    except (jwt.PyJWTError, ValueError):
        raise HTTPException(401, "Dispatcher sign-in required.") from None
    return token["sub"]


def iso(value):
    if value.tzinfo is None:
        return value.isoformat() + "Z"
    return value.isoformat()


def view(row, privileged=False):
    result = {
        "id": row.id, "reference": row.public_case_reference, "status": row.status, "processing_status": row.processing_status,
        "created_at": iso(row.created_at), "updated_at": iso(row.updated_at), "report": row.report,
        "intelligence": row.intelligence, "transcript": row.transcript, "revision": row.revision,
    }
    if privileged:
        result.update(assigned_agency=row.assigned_agency, notes=row.notes, has_audio=bool(row.audio_mime))
    return result


def finish_case(case_id, payload, audio, mime):
    with Session.begin() as db:
        claimed = db.execute(update(Case).where(
            Case.id == case_id, Case.is_demo.is_(True), Case.processing_status == "pending",
        ).values(processing_status="processing", updated_at=now()))
        if claimed.rowcount != 1:
            return
    try:
        analysis = process(payload, audio, mime)
    except Exception:
        analysis = {
            "state": "failed", "mode": "analysis_failed", "transcript": None,
            "warning": "Analysis could not complete. The original report is available for human review.",
            "final_urgency": "unknown", "triggered_rules": [], "clarifications": [],
        }
    with Session.begin() as db:
        db.execute(update(Case).where(Case.id == case_id, Case.is_demo.is_(True)).values(
            processing_status=analysis["state"], intelligence=analysis, transcript=analysis["transcript"], updated_at=now(),
        ))


def create_case(report, token, background, audio=None, mime=None, actor="caller"):
    data = report.model_dump(mode="json", exclude={"idempotency_key"})
    fingerprint = digest(json.dumps(data, sort_keys=True) + (hashlib.sha256(audio).hexdigest() if audio else ""))
    with Session() as db:
        row = Case(id=str(uuid4()), public_case_reference="SOS-" + secrets.token_hex(5).upper(),
                   report=data, caller_access_token_hash=digest(token), idempotency_key=str(report.idempotency_key),
                   fingerprint=fingerprint, original_audio=audio, audio_mime=mime)
        db.add(row)
        try:
            db.flush()
            db.add(CaseEvent(case_id=row.id, actor=actor, event="received"))
            db.commit()
        except IntegrityError:
            db.rollback()
            existing = db.scalar(demo_cases().where(Case.idempotency_key == str(report.idempotency_key)))
            if not existing or not hmac.compare_digest(existing.caller_access_token_hash, digest(token)) or existing.fingerprint != fingerprint:
                raise HTTPException(409, "This submission cannot reuse the previous identifier.") from None
            if existing.processing_status == "pending":
                background.add_task(finish_case, existing.id, data, audio, mime)
            return JSONResponse(view(existing), status_code=200, background=background)
        result = view(row)
        background.add_task(finish_case, row.id, data, audio, mime)
        return JSONResponse(result, status_code=201, background=background)


@app.get("/api/health")
def health():
    with Session() as db:
        db.execute(select(Case.id).limit(1))
    return {"status": "ok", "demo": True, "mode": "mock/fallback" if config.mock_ai else ("live configured" if config.groq_api_key else "live unavailable")}


@app.get("/api/weather/current")
def weather_current():
    return weather.current()


@app.get("/api/weather/forecast")
def weather_forecast():
    try:
        return weather.forecast()
    except weather.ProviderUnavailable:
        return {"status": "unavailable", "message": "Weather data temporarily unavailable.", "items": [], "sources": []}


@app.get("/api/weather/warnings")
def weather_warnings():
    try:
        return weather.warnings()
    except weather.ProviderUnavailable:
        return {"status": "unavailable", "message": "Weather data temporarily unavailable.", "items": [], "sources": []}


@app.post("/api/weather/evaluate")
def weather_evaluate(data: WeatherEvaluate):
    return {"status": "unavailable", "indicators": [], "summary": "No validated rainfall or river-level dataset is configured.",
            "window_hours": data.window_hours,
            "limitations": ["Historical flood analysis is not available.", "No risk score or safety conclusion is produced."],
            "real_emergency": "For a real emergency in Malaysia, call 999."}


@app.post("/api/auth/login")
def login(data: Login, request: Request):
    enforce_limit(request, "login", 8)
    with Session() as db:
        user = db.scalar(select(User).where(User.username == config.demo_dispatcher_username))
        if not user or not config.demo_dispatcher_password:
            raise HTTPException(503, "Configure a demo dispatcher password in the backend environment.")
        try:
            matches = hasher.verify(user.password_hash, data.password)
        except VerifyMismatchError:
            matches = False
        if not matches or data.username != user.username:
            raise HTTPException(401, "Invalid demo credentials.")
        current = now()
        return {"token": jwt.encode({"sub": user.username, "aud": "selamat-dispatch", "iat": current,
                                     "exp": current + timedelta(minutes=config.jwt_expiry_minutes)}, config.jwt_secret, algorithm="HS256")}


@app.get("/api/auth/me")
def me(user=Depends(dispatcher)):
    return {"username": user, "role": "demo dispatcher"}


def identify_audio(audio):
    if audio.startswith(b"\x1a\x45\xdf\xa3"):
        return "audio/webm"
    if audio.startswith(b"OggS"):
        return "audio/ogg"
    if audio.startswith(b"RIFF") and audio[8:12] == b"WAVE":
        return "audio/wav"
    if audio[4:8] == b"ftyp":
        return "audio/mp4"
    return None


@app.post("/api/reports")
async def submit(request: Request, background: BackgroundTasks):
    enforce_limit(request, "report", 30)
    token = bearer(request)
    if len(token) < 32 or len(token) > 128 or not token.isascii():
        raise HTTPException(422, "A valid private case access token is required.")
    audio, mime = None, None
    try:
        content_type = request.headers.get("content-type", "").split(";")[0]
        if content_type == "multipart/form-data":
            async with request.form(max_files=1, max_fields=1, max_part_size=16000) as form:
                report = Report.model_validate_json(form.get("report", ""))
                upload = form.get("audio")
                if upload is not None:
                    if not hasattr(upload, "read") or not report.audio_consent or report.survival:
                        raise HTTPException(422, "Recording consent is required and Survival Mode uses text.")
                    audio = await upload.read(config.max_audio_size_mb * 1024**2 + 1)
                    if len(audio) > config.max_audio_size_mb * 1024**2:
                        raise HTTPException(413, "Audio exceeds the upload limit.")
                    mime = identify_audio(audio)
                    if not mime or upload.content_type not in {mime, "video/webm", "application/ogg", "video/mp4"}:
                        raise HTTPException(415, "Unsupported audio format.")
        elif content_type == "application/json":
            report = Report.model_validate_json(await request.body())
        else:
            raise HTTPException(415, "Send JSON or multipart form data.")
    except (TypeError, ValueError) as exc:
        if isinstance(exc, ValidationError):
            raise
        raise HTTPException(422, "Invalid report.") from None
    if not report.text and not audio:
        raise HTTPException(422, "Enter text or add a recording.")
    if report.survival and len(report.model_dump_json(exclude_defaults=True, exclude_none=True).encode()) >= 1024:
        raise HTTPException(422, "Review the text to keep the Survival Mode payload under 1 KB.")
    return await run_in_threadpool(create_case, report, token, background, audio, mime)


@app.get("/api/reports/{case_id}/status")
def caller_status(case_id: str, request: Request, background: BackgroundTasks):
    with Session() as db:
        row = demo_case(db, case_id)
        if not row or not hmac.compare_digest(row.caller_access_token_hash, digest(bearer(request))):
            raise HTTPException(404, "Demo case unavailable.")
        if row.processing_status == "pending":
            background.add_task(finish_case, row.id, row.report, row.original_audio, row.audio_mime)
        return view(row)


def require_case(db, case_id):
    row = demo_case(db, case_id)
    if not row:
        raise HTTPException(404, "Demo case unavailable.")
    return row


@app.get("/api/cases")
def cases(_user=Depends(dispatcher)):
    with Session() as db:
        rows = list(db.scalars(demo_cases().order_by(Case.created_at.desc()).limit(200)))
        priority = {"red": 3, "orange": 2, "green": 1, "unknown": 0}
        rows.sort(key=lambda row: priority.get((row.intelligence or {}).get("final_urgency"), 0), reverse=True)
        return [view(row, True) for row in rows]


@app.get("/api/cases/{case_id}")
def detail(case_id: str, _user=Depends(dispatcher)):
    with Session() as db:
        return view(require_case(db, case_id), True)


@app.get("/api/incidents/{case_id}/weather")
def incident_weather(case_id: str, _user=Depends(dispatcher)):
    with Session() as db:
        row = require_case(db, case_id)
        return weather.for_incident(row)


def photo_principal(request, row):
    token = bearer(request)
    try:
        claims = jwt.decode(token, config.jwt_secret, algorithms=["HS256"], audience="selamat-dispatch",
                            options={"require": ["exp", "iat", "sub"]})
        if config.demo_dispatcher_password and claims["sub"] == config.demo_dispatcher_username:
            return claims["sub"]
    except (jwt.PyJWTError, ValueError):
        pass
    if token and hmac.compare_digest(row.caller_access_token_hash, digest(token)):
        return "caller"
    raise HTTPException(401, "Case access required.")


@app.post("/api/incidents/{case_id}/photos", status_code=201)
async def upload_photo(case_id: str, request: Request, photo: UploadFile = File(...),
                       consent: bool = Form(...)):
    if consent is not True:
        raise HTTPException(422, "Explicit photo consent is required.")
    with Session() as db:
        row = require_case(db, case_id)
        uploader = photo_principal(request, row)
    original = await photo.read(config.max_photo_size_mb * 1024**2 + 1)
    if len(original) > config.max_photo_size_mb * 1024**2:
        raise HTTPException(413, "Photo exceeds the configured upload limit.")
    accepted = {"JPEG": "image/jpeg", "PNG": "image/png", "WEBP": "image/webp"}
    try:
        with Image.open(BytesIO(original)) as image:
            image.verify()
            image_format = image.format
            if image.width * image.height > 20_000_000:
                raise HTTPException(413, "Image dimensions exceed the upload limit.")
    except (UnidentifiedImageError, OSError, Image.DecompressionBombError):
        raise HTTPException(415, "Upload a valid JPEG, PNG, or WebP image.") from None
    if image_format not in accepted or photo.content_type != accepted[image_format]:
        raise HTTPException(415, "Image content does not match a supported file type.")
    photo_id = str(uuid4())
    uploaded_at = now()
    with Session.begin() as db:
        require_case(db, case_id)
        record = CasePhoto(id=photo_id, case_id=case_id, uploaded_at=uploaded_at, uploader=uploader,
                           mime_type=accepted[image_format], original=original, consent=True)
        db.add(record)
        db.add(CaseEvent(case_id=case_id, actor="caller" if uploader == "caller" else "dispatcher", event="photo_uploaded"))
    return {"id": photo_id, "case_id": case_id, "uploaded_at": iso(uploaded_at),
            "uploader": uploader, "mime_type": accepted[image_format],
            "evidence_notice": "Supporting evidence only; image is not a verified measurement.",
            "retention_hours": config.photo_retention_hours}


@app.get("/api/incidents/{case_id}/photos")
def list_photos(case_id: str, _user=Depends(dispatcher)):
    with Session() as db:
        require_case(db, case_id)
        rows = db.scalars(select(CasePhoto).where(CasePhoto.case_id == case_id).order_by(CasePhoto.uploaded_at))
        return [{"id": row.id, "uploaded_at": iso(row.uploaded_at), "uploader": row.uploader,
                 "mime_type": row.mime_type, "evidence_notice": "Supporting evidence only; image is not a verified measurement."}
                for row in rows]


@app.get("/api/incidents/{case_id}/photos/{photo_id}")
def get_photo(case_id: str, photo_id: str, _user=Depends(dispatcher)):
    with Session() as db:
        require_case(db, case_id)
        row = db.scalar(select(CasePhoto).where(CasePhoto.id == photo_id, CasePhoto.case_id == case_id))
        if not row:
            raise HTTPException(404, "Photo unavailable.")
        original, mime_type = row.original, row.mime_type
    try:
        with Image.open(BytesIO(original)) as image:
            clean = ImageOps.exif_transpose(image)
            if mime_type == "image/jpeg":
                clean = clean.convert("RGB")
            output = BytesIO()
            clean.save(output, format={"image/jpeg": "JPEG", "image/png": "PNG", "image/webp": "WEBP"}[mime_type])
    except (UnidentifiedImageError, OSError, KeyError):
        raise HTTPException(410, "Photo derivative is unavailable.") from None
    return Response(output.getvalue(), media_type=mime_type, headers={"Cache-Control": "no-store", "Content-Disposition": "inline"})


@app.get("/api/cases/{case_id}/events")
def events(case_id: str, _user=Depends(dispatcher)):
    with Session() as db:
        require_case(db, case_id)
        rows = db.scalars(select(CaseEvent).where(CaseEvent.case_id == case_id).order_by(CaseEvent.id))
        return [{"timestamp": iso(row.timestamp), "actor": row.actor, "event": row.event, "detail": row.detail} for row in rows]


@app.patch("/api/cases/{case_id}")
def review(case_id: str, data: Review, _user=Depends(dispatcher)):
    with Session() as db:
        row = require_case(db, case_id)
        if row.revision != data.revision or (data.status and data.status not in transitions[row.status]):
            raise HTTPException(409, "Refresh the case before changing its status.")
        if data.status:
            row.status = data.status
        if data.agency is not None:
            row.assigned_agency = data.agency
        if data.notes is not None:
            row.notes = data.notes
        row.updated_at = now()
        db.add(CaseEvent(case_id=row.id, actor="demo dispatcher", event=data.status or "review_updated"))
        try:
            db.commit()
        except StaleDataError:
            raise HTTPException(409, "Another dispatcher updated this case. Refresh it.") from None
        return view(row, True)


@app.get("/api/cases/{case_id}/audio")
def audio(case_id: str, _user=Depends(dispatcher)):
    with Session() as db:
        row = require_case(db, case_id)
        if not row.original_audio:
            raise HTTPException(404, "No recording is stored for this case.")
        return Response(row.original_audio, media_type=row.audio_mime, headers={"Content-Disposition": "attachment"})


@app.get("/api/dashboard/summary")
def summary(_user=Depends(dispatcher)):
    with Session() as db:
        rows = list(db.scalars(demo_cases()))
        return {
            "reports": len(rows), "high_urgency": sum((row.intelligence or {}).get("final_urgency") == "red" for row in rows),
            "awaiting_review": sum(row.status == "received" for row in rows),
            "simulated_dispatch": sum(row.status == "dispatched" for row in rows),
            "resolved": sum(row.status == "resolved" for row in rows),
            "low_signal": sum(row.report["network"] in {"weak", "offline"} or row.report["survival"] for row in rows),
        }


@app.get("/api/demo/scenarios")
def scenarios():
    return [{"id": key, "language": value[0], "category": value[1], "text": value[2]} for key, value in SCENARIOS.items()]


@app.post("/api/demo/simulate/{scenario}")
def simulate(scenario: str, background: BackgroundTasks, request: Request, _user=Depends(dispatcher)):
    enforce_limit(request, "simulation", 12)
    if scenario not in SCENARIOS:
        raise HTTPException(404, "Unknown fictional scenario.")
    language, category, report_text = SCENARIOS[scenario]
    return create_case(Report(idempotency_key=uuid4(), category=category, language=language, text=report_text,
                              fictional=True, consent=True), secrets.token_urlsafe(32), background, actor="scenario simulator")


@app.delete("/api/demo/expired")
def cleanup(_user=Depends(dispatcher)):
    with Session.begin() as db:
        result = db.execute(delete(Case).where(Case.is_demo.is_(True), Case.created_at < now() - timedelta(hours=config.data_retention_hours)))
        return {"deleted": result.rowcount}


@app.delete("/api/demo/cases")
def reset_demo(confirm: str = "", _user=Depends(dispatcher)):
    if confirm != "reset-fictional-cases":
        raise HTTPException(422, "Explicit fictional-case reset confirmation is required.")
    with Session.begin() as db:
        result = db.execute(delete(Case).where(Case.is_demo.is_(True)))
        return {"deleted": result.rowcount}
