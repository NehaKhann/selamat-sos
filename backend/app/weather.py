"""Provider adapters and normalized Malaysian weather context."""

from datetime import UTC, datetime
from threading import Lock
from time import monotonic, sleep
from zoneinfo import ZoneInfo

import httpx

from .config import settings

config = settings()
API = config.weather_api_base_url.rstrip("/")
SOURCE = "MET Malaysia via data.gov.my"
LICENSE = "CC BY 4.0"
MALAYSIA_TZ = ZoneInfo("Asia/Kuala_Lumpur")
TIMEOUT = httpx.Timeout(config.weather_timeout_seconds, connect=min(2.0, config.weather_timeout_seconds))
_cache: dict[str, tuple[float, object, datetime]] = {}
_cache_lock = Lock()


class ProviderUnavailable(Exception):
    pass


def _fetch(name: str, path: str, ttl: int):
    now_mono = monotonic()
    with _cache_lock:
        cached = _cache.get(name)
        if cached and cached[0] > now_mono:
            return cached[1], False, cached[2]
    try:
        for attempt in range(2):
            response = httpx.get(API + path, timeout=TIMEOUT, follow_redirects=False)
            if response.status_code == 429 or response.status_code >= 500:
                retry_after = response.headers.get("Retry-After", "0.2")
                try:
                    delay = float(retry_after)
                except ValueError:
                    delay = 2.0
                if attempt == 0 and 0 <= delay <= 1:
                    sleep(delay)
                    continue
            response.raise_for_status()
            data = response.json()
            break
        if not isinstance(data, list) or not all(isinstance(row, dict) for row in data):
            raise ValueError("Unexpected feed response")
    except (httpx.HTTPError, ValueError):
        with _cache_lock:
            cached = _cache.get(name)
        if cached:
            return cached[1], True, cached[2]
        raise ProviderUnavailable from None
    fetched = datetime.now(UTC)
    with _cache_lock:
        _cache[name] = (now_mono + ttl, data, fetched)
    return data, False, fetched


def _timestamp(value):
    if not isinstance(value, str) or not value:
        return None
    try:
        parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
    except ValueError:
        return None
    return parsed.replace(tzinfo=MALAYSIA_TZ) if parsed.tzinfo is None else parsed


def _source(dataset, fetched, stale):
    return {"name": SOURCE, "dataset": dataset, "license": LICENSE,
            "attribution": "Weather data provided by MET Malaysia; accessed through Malaysia's Official Open API.",
            "retrieved_at": fetched.isoformat(), "stale": stale}


def current():
    return {"status": "unavailable", "message": "Current observation data is not provided by the configured official feed.",
            "observations": [], "sources": [], "limitations": ["No verified live observation endpoint is configured."]}


def forecast():
    rows, stale, fetched = _fetch("forecast", "/weather/forecast/", config.weather_forecast_cache_seconds)
    items = []
    for row in rows:
        location = row.get("location") or {}
        if not isinstance(location, dict):
            location = {}
        items.append({"area": location.get("location_name"), "area_id": location.get("location_id"),
                      "date": row.get("date"), "morning": row.get("morning_forecast"),
                      "afternoon": row.get("afternoon_forecast"), "night": row.get("night_forecast"),
                      "summary": row.get("summary_forecast"), "summary_when": row.get("summary_when"),
                      "min_temp_c": row.get("min_temp"), "max_temp_c": row.get("max_temp"),
                      "source": SOURCE})
    return {"status": "stale" if stale else "available", "items": items,
            "sources": [_source("weather/forecast", fetched, stale)],
            "limitations": ["Forecasts are daily and area-based; the feed has no observation timestamp.",
                            "Forecast coverage depends on locations returned by MET Malaysia."]}


def warnings():
    rows, stale, fetched = _fetch("warnings", "/weather/warning/", config.weather_warning_cache_seconds)
    now = datetime.now(UTC)
    items = []
    for row in rows:
        issue = row.get("warning_issue") or {}
        if not isinstance(issue, dict):
            issue = {}
        valid_from = _timestamp(row.get("valid_from"))
        valid_to = _timestamp(row.get("valid_to"))
        if (valid_from and valid_from > now) or (valid_to and valid_to < now):
            continue
        items.append({"type": issue.get("title_en") or row.get("heading_en") or "Weather warning",
                      "issued_at": _timestamp(issue.get("issued")), "valid_from": valid_from,
                      "valid_to": valid_to, "heading": row.get("heading_en"), "text": row.get("text_en"),
                      "instruction": row.get("instruction_en"), "heading_bm": row.get("heading_bm"),
                      "text_bm": row.get("text_bm"), "source": SOURCE})
    return {"status": "stale" if stale else "available", "items": items,
            "empty_message": "No active warning found in the available feed." if not items and not stale else None,
            "sources": [_source("weather/warning", fetched, stale)],
            "limitations": ["Affected areas and official wording are shown as provided by the feed."]}


def for_incident(case):
    report = case.report
    match = {"method": "unavailable", "accuracy_m": report.get("accuracy_m"), "area": None,
             "explanation": "No sufficiently precise supported weather area could be matched."}
    try:
        forecasts = forecast()
    except ProviderUnavailable:
        forecasts = {"status": "unavailable", "items": [], "sources": []}
    try:
        warnings_data = warnings()
    except ProviderUnavailable:
        warnings_data = {"status": "unavailable", "items": [], "sources": []}
    area_text = (report.get("manual_location") or "").casefold().strip()
    candidates = forecasts["items"]
    area_parts = {part.strip() for part in area_text.split(",")}
    matched = next((item for item in candidates if report.get("latitude") is None and area_text and item["area"] and
                    item["area"].casefold() in area_parts), None)
    if matched:
        match = {"method": "manual_area_name", "accuracy_m": report.get("accuracy_m"), "area": matched["area"],
                 "explanation": "Manual location text matched the official forecast area name; no geocoding was used."}
    elif report.get("latitude") is not None:
        match["explanation"] = "Coordinates were recorded, but the official forecast feed provides no coordinates for a defensible spatial match; manual text was not used because coordinates take precedence."
    elif area_text:
        match["method"] = "manual_text_unmatched"
        match["explanation"] = "Manual location retained for dispatcher context; it did not match an official forecast area name."
    selected_forecast = [matched] if matched else []
    relevant_warnings = warnings_data["items"]
    summary_bits = []
    indicators = []
    if relevant_warnings:
        summary_bits.append(f"{len(relevant_warnings)} active official warning(s) are present in the available feed.")
        indicators.append("active_warning")
    elif warnings_data["status"] != "unavailable":
        summary_bits.append("No active warning found in the cached feed; verify current alerts." if warnings_data["status"] == "stale"
                            else "No active warning found in the available feed.")
    rainy = [item for item in selected_forecast if any("hujan" in (item.get(period) or "").casefold() or "ribut" in (item.get(period) or "").casefold()
             for period in ("morning", "afternoon", "night", "summary"))]
    if rainy:
        summary_bits.append("Rain or thunderstorm wording appears in the area forecast.")
        indicators.append("forecast_precipitation_wording")
    if not selected_forecast:
        summary_bits.append("No forecast area match was available for this incident location.")
    limitations = ["This deterministic summary is advisory context for dispatcher review.",
                   "Active warning feed items are displayed for dispatcher area review; the warning feed does not provide structured coordinates for incident matching.",
                   "No verified live observation, rainfall accumulation, or river-level dataset is configured."]
    if forecasts["status"] == "unavailable":
        limitations.append("The official forecast feed is unavailable; no forecast was used.")
    if warnings_data["status"] == "unavailable":
        limitations.append("The official warning feed is unavailable; no warning conclusion was drawn.")
    if forecasts["status"] == "stale" or warnings_data["status"] == "stale":
        limitations.append("One or more provider responses are cached and marked stale.")
    return {"incident_id": case.id, "location_match": match, "observations": [], "forecast": selected_forecast,
            "area_forecasts": candidates,
            "warnings": relevant_warnings, "summary": {"text": " ".join(summary_bits), "indicators": indicators,
            "limitations": limitations}, "sources": forecasts["sources"] + warnings_data["sources"],
            "feed_status": {"forecast": forecasts["status"], "warnings": warnings_data["status"]},
            "status": "unavailable" if forecasts["status"] == warnings_data["status"] == "unavailable"
            else "partial" if "unavailable" in (forecasts["status"], warnings_data["status"])
            else "stale" if "stale" in (forecasts["status"], warnings_data["status"]) else "available",
            "real_emergency": "For a real emergency in Malaysia, call 999."}
