# API

Interactive documentation is available at http://127.0.0.1:8000/docs. All case data is fictional. Requests and responses are JSON except audio upload/download.

| Endpoint | Access and behavior |
| --- | --- |
| GET /api/health | Public database liveness and configured AI mode |
| POST /api/reports | Caller bearer token and a UUIDv4 idempotency key. For audio, send multipart fields report (JSON text) and audio. 201 is a new receipt and 200 is a matching retry. |
| GET /api/reports/{id}/status | Same private caller bearer token |
| POST /api/auth/login | Argon2-verified username/password, returns an expiring dispatcher JWT |
| GET /api/auth/me | Dispatcher identity |
| GET /api/cases and GET /api/cases/{id} | Authenticated queue and detail |
| PATCH /api/cases/{id} | Authenticated simulated status, notes or agency change with revision |
| GET /api/cases/{id}/events and /audio | Authenticated audit timeline or recording |
| GET /api/dashboard/summary | Authenticated database-derived summary |
| GET /api/demo/scenarios | Public fictional catalog |
| POST /api/demo/simulate/{scenario} | Authenticated fixture injection |
| DELETE /api/demo/expired | Authenticated cleanup restricted to expired demo rows |
| DELETE /api/demo/cases?confirm=reset-fictional-cases | Authenticated reset of fictional rows only, with explicit confirmation |
| GET /api/weather/current | Public; observations unavailable until a verified live source is configured |
| GET /api/weather/forecast | Public MET Malaysia area forecasts via data.gov.my, with retrieval and stale metadata |
| GET /api/weather/warnings | Public active MET Malaysia warnings, with official text and validity times |
| GET /api/incidents/{id}/weather | Dispatcher JWT required; exact manual-name match only, weather facts, source metadata, limitations and deterministic summary; `partial` when one feed is unavailable |
| POST /api/weather/evaluate | Validates paired coordinates and 1–168 hour window; unavailable until rainfall/river data is validated |
| POST /api/incidents/{id}/photos | Caller case token or dispatcher JWT; multipart `photo` and explicit `consent=true` |
| GET /api/incidents/{id}/photos | Dispatcher JWT required; private photo metadata |
| GET /api/incidents/{id}/photos/{photo_id} | Dispatcher JWT required; EXIF-stripped private display derivative |

A caller receipt can show pending analysis. Poll status to read the result. A 409 means an idempotency mismatch or stale review revision. The queue uses three-second polling.

## Malaysian weather sources

The live adapter uses `GET https://api.data.gov.my/weather/forecast` and `/weather/warning`. The official [weather API documentation](https://developer.data.gov.my/realtime-api/weather) identifies MET Malaysia as the source, lists daily updates for the 7-day forecast and updates-as-needed for warnings, and licenses feeds CC BY 4.0. Forecast records have location names and IDs for state, district, town, division, or recreation-centre coverage. Incident correlation only matches a manual location when it exactly equals a returned area name; coordinates are never reverse geocoded. Forecast issue time is not exposed by the documented response, so the API reports forecast date and provider retrieval time.

MET Malaysia attribution is shown in the caller WeatherGuard and dispatcher UI/API. Callers select an area manually; GPS is not used for forecast matching. Endpoints, timeout, and cache durations are configurable with `WEATHER_API_BASE_URL`, `WEATHER_TIMEOUT_SECONDS`, `WEATHER_FORECAST_CACHE_SECONDS`, and `WEATHER_WARNING_CACHE_SECONDS`. Defaults are 5 seconds, 15 minutes, and 2 minutes. When an upstream feed fails, an expired cached response can be returned with `status: stale`, its original retrieval time, and `stale: true`. Without a cached response, the endpoint reports unavailable. Incident context retains the other feed and reports `partial` if one is unavailable. Feed outages do not affect report submission.

Undated warning timestamps in the feed are interpreted as Malaysia Time (UTC+08:00); timestamps with an explicit offset retain that offset. Retrieval timestamps are UTC. The UI renders dates in Malaysia Time.

No live-observation API or supported rainfall/river-level dataset has been validated for this increment. `GET /api/weather/current` and `POST /api/weather/evaluate` return unavailable. The data.gov.my changelog mentions `/flood-warning`, but current endpoint schema, update frequency, coverage, and reuse terms were not established from live endpoint documentation, so SELAMAT SOS does not call it. The [Weather and Climate dashboard](https://data.gov.my/dashboard/weather-and-climate) describes ten years of observations from 42 manned MET stations, was last updated 30 Jun 2023, and shows data through 31 Dec 2022. Its current machine-readable endpoint and reuse terms are not verified here, so those observations are not integrated or shown as current weather. Historical flood analysis remains unavailable.

No-warning responses say “No active warning found in the available feed,” which is not a safety assessment. Missing locations return an empty forecast and an explicit match explanation. Cached feeds are labeled stale in both caller and dispatcher weather displays. The caller's weather section is collapsible and does not sit in the report submission flow.

Example provider outage correlation: `{"status":"unavailable","location_match":{"method":"unavailable","area":null},"summary":{"text":"Weather data temporarily unavailable."}}`.

Photo uploads require explicit consent. Original bytes and uploader/time metadata are stored in the private database. Dispatcher-only display responses are re-encoded with orientation applied and EXIF metadata removed; originals remain unchanged. `MAX_PHOTO_SIZE_MB` defaults to 5 and `PHOTO_RETENTION_HOURS` defaults to 24 (maximum 168). Expired photos are removed at backend startup; deleting a case cascades to its photos. Images are unverified supporting evidence, not measurements.

## Audit behavior

GET /api/health checks the migrated cases table. Pending jobs can be recovered on a valid caller status read or a matching idempotent replay. The worker claims a pending row before provider execution and preserves the original report if processing fails.
