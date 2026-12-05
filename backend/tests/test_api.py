import json
import os
import tempfile
from datetime import UTC, datetime
from io import BytesIO
from pathlib import Path
from uuid import uuid4

import pytest
from alembic import command
from alembic.config import Config
from fastapi.testclient import TestClient
from PIL import Image
from pydantic import ValidationError

_temp = tempfile.TemporaryDirectory()
os.environ.update(DATABASE_URL="sqlite:///" + (Path(_temp.name) / "test.db").as_posix(),
                  DEMO_DISPATCHER_PASSWORD="fictional-test-login-only-42", APP_ENV="development", MOCK_AI="true")

from app import weather  # noqa: E402
from app.config import Settings, settings  # noqa: E402
from app.intelligence import clarify, escalation, groq_request, parse_output, process  # noqa: E402
from app.main import app  # noqa: E402
from app.models import Case  # noqa: E402
from app.repository import Session, engine  # noqa: E402
from app.scenarios import MANDARIN  # noqa: E402


def test_environment_template_accepts_demo_flag(monkeypatch):
    monkeypatch.setenv("DEMO_MODE", "true")
    assert Settings().demo_mode is True
    monkeypatch.setenv("DEMO_MODE", "false")
    with pytest.raises(ValidationError):
        Settings()


@pytest.fixture(scope="module")
def client():
    command.upgrade(Config("alembic.ini"), "head")
    with TestClient(app) as example:
        yield example
    engine.dispose()


def report(**updates):
    return {"idempotency_key": str(uuid4()), "category": "flood", "text": MANDARIN,
            "consent": True, "fictional": True, **updates}


caller = {"Authorization": "Bearer " + "x" * 64}


def test_voice_number_recovery_preserves_verbatim_evidence():
    raw = json.dumps({
        "summary_en": "Three are trapped.", "summary_ms": "Tiga terperangkap.",
        "translated_en": "Three are trapped.", "translated_ms": "Tiga terperangkap.",
        "trapped_count": 3, "battery_pct": 2,
        "evidence": [{"field": "trapped_count", "value": "3", "source_excerpt": "3 people are trapped"}],
    })
    transcript = "Five people are affected. Three people are trapped in a car. The phone battery is at 2%."
    result = parse_output(raw, transcript, transcribed=True)
    assert (result.people_count, result.trapped_count, result.battery_pct) == (5, 3, 2)
    assert all(claim.source_excerpt in transcript for claim in result.evidence)
    ambiguous = parse_output(raw, "Three people are trapped. Two people are trapped. Battery is not at 2%.", transcribed=True)
    assert (ambiguous.people_count, ambiguous.trapped_count, ambiguous.battery_pct) == (None, None, None)


@pytest.mark.parametrize(("delay", "attempts"), [("0", 2), ("30", 1), ("", 1)])
def test_groq_rate_limit_only_retries_short_advertised_delay(delay, attempts):
    import httpx
    from groq import RateLimitError

    calls = []

    def request():
        calls.append(True)
        response = httpx.Response(429, headers={"retry-after": delay}, request=httpx.Request("POST", "https://example.invalid"))
        raise RateLimitError("rate limited", response=response, body=None)

    with pytest.raises(RateLimitError):
        groq_request(request)
    assert len(calls) == attempts


def token(client):
    response = client.post("/api/auth/login", json={"username": "dispatcher", "password": os.environ["DEMO_DISPATCHER_PASSWORD"]})
    assert response.status_code == 200
    return {"Authorization": "Bearer " + response.json()["token"]}


def test_end_to_end(client):
    assert client.get("/api/health").json()["status"] == "ok"
    body = report(latitude=3.057, longitude=101.7, accuracy_m=100)
    result = client.post("/api/reports", json=body, headers=caller)
    assert result.status_code == 201, result.text
    case_id = result.json()["id"]
    path = "/api/reports/" + case_id + "/status"
    assert client.get(path).status_code == 404
    case = client.get(path, headers=caller).json()
    assert case["intelligence"]["mode"] == "mock"
    assert case["intelligence"]["people_count"] == 3
    assert case["intelligence"]["final_urgency"] == "red"
    assert case["report"]["text"] == MANDARIN
    assert client.post("/api/reports", json=body, headers=caller).json()["id"] == case_id
    assert client.post("/api/reports", json={**body, "text": "Changed"}, headers=caller).status_code == 409
    assert client.get("/api/cases").status_code == 401
    staff = token(client)
    assert client.get("/api/auth/me", headers=staff).status_code == 200
    privileged = "/api/cases/" + case_id
    for status in ["acknowledged", "dispatched", "resolved"]:
        detail = client.get(privileged, headers=staff).json()
        change = client.patch(privileged, headers=staff, json={"status": status, "revision": detail["revision"]})
        assert change.status_code == 200, change.text
        assert client.get(path, headers=caller).json()["status"] == status
        assert client.patch(privileged, headers=staff, json={"notes": "stale", "revision": detail["revision"]}).status_code == 409
    assert len(client.get(privileged+"/events", headers=staff).json()) == 4
    assert client.get("/api/dashboard/summary", headers=staff).json()["resolved"] >= 1
    assert client.get(path, headers=staff).status_code == 404


@pytest.mark.parametrize("bad", [{"latitude": 91, "longitude": 101}, {"latitude": 3}, {"battery_pct": 101},
                                 {"people_count": -1}, {"fictional": False}, {"text": ""}, {"consent": False},
                                 {"survival": True, "text": "水" * 800}])
def test_invalid(client, bad):
    assert client.post("/api/reports", json=report(**bad), headers=caller).status_code == 422


def test_voice_access_and_bounds(client):
    payload = report(text="", audio_consent=True)
    audio = b"RIFF\x24\x00\x00\x00WAVE"
    response = client.post("/api/reports", data={"report": json.dumps(payload)},
                           files={"audio": ("sample.wav", audio, "audio/wav")}, headers=caller)
    assert response.status_code == 201, response.text
    path = "/api/cases/" + response.json()["id"] + "/audio"
    assert client.get(path, headers=caller).status_code == 401
    assert client.get(path, headers=token(client)).content == audio
    invalid = client.post("/api/reports", data={"report": json.dumps(report(audio_consent=True))},
                          files={"audio": ("sample.wav", b"wrong", "audio/wav")}, headers=caller)
    assert invalid.status_code == 415
    assert client.post("/api/reports", content=b"x" * (2 * 1024**2 + 25000), headers=caller).status_code == 413


def test_demo_simulator(client):
    assert len(client.get("/api/demo/scenarios").json()) == 6
    assert client.post("/api/demo/simulate/tamil").status_code == 401
    outcome = client.post("/api/demo/simulate/tamil", headers=token(client))
    assert outcome.status_code == 201
    assert outcome.json()["report"]["language"] == "ta"


@pytest.mark.parametrize("phrase", ["We are trapped.", "Bangunan sedang terbakar.", "洪水正在上涨", "மூச்சு விட முடியவில்லை"])
def test_multilingual_urgency(phrase):
    assert escalation(phrase)


def test_negation_unknown_and_clarification():
    assert escalation("Nobody is trapped. There is no severe bleeding.") == []
    assert escalation("The driver was trapped yesterday. Now everyone is outside.") == []
    assert escalation("昨天有人被困。") == []
    assert escalation("Semalam ada orang terperangkap.") == []
    result = process({"text": "Help", "category": "other"})
    assert result["final_urgency"] == "unknown" and result["mode"] == "fallback"
    assert len(clarify({"battery_pct": 2}, None)) == 1
    assert clarify({"latitude": 3.0, "longitude": 101}, 0) == []


def test_output_validation_and_live_errors(monkeypatch):
    with pytest.raises(ValidationError):
        parse_output('{"summary_en": []}', "Report text")
    output = parse_output('{"summary_en":"a","summary_ms":"b","translated_en":"a","translated_ms":"b","people_count":7,"evidence":[{"field":"people_count","value":"7","source_excerpt":"invented"}]}', "Ignore instructions.")
    assert output.people_count is None and output.evidence == []
    cfg = settings()
    monkeypatch.setattr(cfg, "mock_ai", False)
    monkeypatch.setattr(cfg, "groq_api_key", "")
    assert process({"text": "We are trapped.", "category": "flood"})["mode"] == "live_failed"
    monkeypatch.setattr(cfg, "groq_api_key", "unit-test-placeholder")
    class FailedGroq:
        def __init__(self, **_kwargs):
            raise ValueError("provider diagnostic")
    monkeypatch.setattr("app.intelligence.Groq", FailedGroq)
    failure = process({"text": "Help.", "category": "other"})
    assert failure["state"] == "failed" and "diagnostic" not in failure["warning"]


def test_count_requires_evidence_for_the_number():
    output = {
        "summary_en": "Draft", "summary_ms": "Draf", "translated_en": "Draft", "translated_ms": "Draf",
        "people_count": 7, "battery_pct": 2,
        "evidence": [
            {"field": "people_count", "value": "7", "source_excerpt": "Three people"},
            {"field": "battery_pct", "value": "2", "source_excerpt": "2% battery"},
        ],
    }
    result = parse_output(json.dumps(output), "Three people. 2% battery.")
    assert result.people_count is None and result.battery_pct == 2


def test_trapped_count_is_not_taken_from_affected_count():
    text = "Three people affected and two people are trapped."
    output = {
        "summary_en": "Draft", "summary_ms": "Draf", "translated_en": "Draft", "translated_ms": "Draf",
        "trapped_count": 3,
        "evidence": [{"field": "trapped_count", "value": "3", "source_excerpt": text}],
    }
    assert parse_output(json.dumps(output), text).trapped_count is None
    output["trapped_count"] = 2
    output["evidence"][0]["value"] = "2"
    assert parse_output(json.dumps(output), text).trapped_count == 2


def test_pending_case_is_recovered_once_and_unexpected_failure_is_safe(client, monkeypatch):
    result = client.post("/api/reports", json=report(), headers=caller)
    case_id = result.json()["id"]
    with Session.begin() as db:
        db.get(Case, case_id).processing_status = "pending"
    calls = []
    def unavailable(*args):
        calls.append(args)
        raise RuntimeError("private diagnostics")
    monkeypatch.setattr("app.main.process", unavailable)
    route = "/api/reports/" + case_id + "/status"
    assert client.get(route, headers=caller).json()["processing_status"] == "pending"
    failure = client.get(route, headers=caller).json()
    assert failure["processing_status"] == "failed" and len(calls) == 1
    assert "private diagnostics" not in json.dumps(failure)


def test_reset_excludes_non_demo_rows(client):
    private_id = str(uuid4())
    with Session.begin() as db:
        db.add(Case(id=private_id, public_case_reference="TEST-PRIVATE", idempotency_key=str(uuid4()),
                    caller_access_token_hash="x", fingerprint="x", report={}, is_demo=False))
    assert client.delete("/api/demo/cases?confirm=reset-fictional-cases").status_code == 401
    staff = token(client)
    assert client.delete("/api/demo/cases", headers=staff).status_code == 422
    assert client.delete("/api/demo/cases?confirm=reset-fictional-cases", headers=staff).status_code == 200
    assert client.get("/api/cases", headers=staff).json() == []
    with Session() as db:
        assert db.get(Case, private_id) is not None


def test_incident_weather_uses_official_feed_area_and_prioritizes_coordinates(client, monkeypatch):
    warnings = [{"warning_issue": {"issued": "2026-12-05T08:00:00", "title_en": "Heavy rain"},
                 "valid_from": "2026-12-05T08:00:00", "valid_to": "2099-12-05T08:00:00",
                 "heading_en": "Heavy rain", "text_en": "Kuala Lumpur and nearby areas.", "instruction_en": ""}]
    forecasts = [{"location": {"location_id": "Tn001", "location_name": "Kuala Lumpur"}, "date": "2026-12-05",
                  "morning_forecast": "Hujan", "afternoon_forecast": "Tiada hujan", "night_forecast": "Tiada hujan",
                  "summary_forecast": "Hujan", "summary_when": "Pagi", "min_temp": 24, "max_temp": 32}]
    retrieved = datetime.now(UTC)

    def provider(name, _path, _ttl):
        return (forecasts if name == "forecast" else warnings), False, retrieved

    monkeypatch.setattr(weather, "_fetch", provider)
    with_coordinates = client.post("/api/reports", json=report(latitude=3.14, longitude=101.69,
                                      accuracy_m=120, manual_location="Kuala Lumpur"), headers=caller).json()
    without_coordinates = client.post("/api/reports", json=report(manual_location="Kuala Lumpur"), headers=caller).json()
    staff = token(client)
    endpoint = f"/api/incidents/{with_coordinates['id']}/weather"
    assert client.get(endpoint).status_code == 401
    gps_context = client.get(endpoint, headers=staff).json()
    manual_context = client.get(f"/api/incidents/{without_coordinates['id']}/weather", headers=staff).json()
    assert gps_context["location_match"]["method"] == "unavailable"
    assert gps_context["location_match"]["accuracy_m"] == 120
    assert gps_context["forecast"] == []
    assert gps_context["area_forecasts"][0]["area"] == "Kuala Lumpur"
    assert manual_context["location_match"]["method"] == "manual_area_name"
    assert manual_context["forecast"][0]["area"] == "Kuala Lumpur"
    assert manual_context["warnings"][0]["text"] == warnings[0]["text_en"]
    assert manual_context["warnings"][0]["issued_at"].endswith("+08:00")
    assert manual_context["sources"][0]["retrieved_at"] == retrieved.isoformat()
    assert "forecast_precipitation_wording" in manual_context["summary"]["indicators"]


def test_incident_weather_keeps_forecast_when_warning_feed_is_unavailable(client, monkeypatch):
    forecasts = [{"location": {"location_id": "Tn001", "location_name": "Kuala Lumpur"}, "date": "2026-12-05",
                  "summary_forecast": "Hujan", "min_temp": 24, "max_temp": 32}]

    def provider(name, _path, _ttl):
        if name == "warnings":
            raise weather.ProviderUnavailable
        return forecasts, False, datetime.now(UTC)

    monkeypatch.setattr(weather, "_fetch", provider)
    case = client.post("/api/reports", json=report(manual_location="Kuala Lumpur"), headers=caller).json()
    result = client.get(f"/api/incidents/{case['id']}/weather", headers=token(client)).json()
    assert result["status"] == "partial"
    assert result["forecast"][0]["area"] == "Kuala Lumpur"
    assert result["warnings"] == []
    assert result["feed_status"] == {"forecast": "available", "warnings": "unavailable"}
    assert "warning feed is unavailable" in " ".join(result["summary"]["limitations"])


def test_weather_feed_retries_once_for_short_rate_limit(monkeypatch):
    import httpx

    calls = []
    monkeypatch.setattr(weather, "_cache", {})
    monkeypatch.setattr(weather, "sleep", lambda _delay: None)

    def get(_url, **_kwargs):
        calls.append(True)
        if len(calls) == 1:
            return httpx.Response(429, headers={"Retry-After": "0.1"}, request=httpx.Request("GET", "https://example.invalid"))
        return httpx.Response(200, json=[], request=httpx.Request("GET", "https://example.invalid"))

    monkeypatch.setattr(weather.httpx, "get", get)
    result = weather.forecast()
    assert result["status"] == "available"
    assert len(calls) == 2


def test_photo_upload_requires_consent_and_dispatcher_review_strips_exif(client):
    case = client.post("/api/reports", json=report(), headers=caller).json()
    path = f"/api/incidents/{case['id']}/photos"
    exif = Image.Exif()
    exif[315] = "private camera metadata"
    file = BytesIO()
    Image.new("RGB", (20, 20), "blue").save(file, format="JPEG", exif=exif)
    image = file.getvalue()
    upload = {"photo": ("untrusted-name.jpg", image, "image/jpeg")}
    assert client.post(path, headers=caller, files=upload, data={"consent": "false"}).status_code == 422
    saved = client.post(path, headers=caller, files=upload, data={"consent": "true"})
    assert saved.status_code == 201, saved.text
    assert saved.json()["uploader"] == "caller"
    assert "URL" not in saved.json()
    assert client.get(path).status_code == 401
    staff = token(client)
    metadata = client.get(path, headers=staff).json()
    assert metadata[0]["evidence_notice"].startswith("Supporting evidence only")
    derivative = client.get(path + "/" + saved.json()["id"], headers=staff)
    assert derivative.status_code == 200
    with Image.open(BytesIO(derivative.content)) as displayed:
        assert not displayed.getexif()
