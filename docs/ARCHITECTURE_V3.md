# SELAMAT SOS 3.0 — Architecture

## Existing architecture retained

```mermaid
flowchart LR
  C[React caller] -->|fictional report + consent| A[FastAPI]
  C -->|explicit consent| Q[IndexedDB queue]
  Q -->|retry while app is open| A
  A --> DB[(SQLite local / PostgreSQL configured)]
  A --> AI[Groq or explicit local mock/fallback]
  D[Authenticated demo dispatcher] -->|human review| A
  C -->|private token polling| A
  A --> W[MET weather adapter]
  W --> G[api.data.gov.my]
```

The frontend is React 19, TypeScript, Vite, Tailwind, React Router, react-i18next, Leaflet, IndexedDB and Lucide. The backend is FastAPI, Pydantic, SQLAlchemy, Alembic, JWT and Argon2. The local system uses SQLite. No architecture migration was warranted.

## Report path

The caller reviews a fictional report and explicit consent before submission. FastAPI validates bounded fields and idempotency, stores the original report and produces deterministic or provider-backed structured analysis. AI output retains mode, source evidence, unknowns and limitations. A random private token permits caller status access. The dispatcher requires JWT authorization. Status changes are recorded as simulated human actions; no emergency agency receives a request.

When offline or the server is temporarily unavailable, the caller may opt into local IndexedDB storage. The UI labels it queued and unsent. It retries while the application is open and deletes only on user action or successful acknowledgment. Background delivery is not implemented.

## WeatherGuard

`backend/app/weather.py` fetches `/weather/forecast` and `/weather/warning` from the configurable data.gov.my base URL with bounded request timeout and per-feed in-memory cache. The adapter normalizes fields supplied by MET Malaysia, timestamps retrieval, and labels stale cache. Forecast locations are area names/IDs, not coordinates; location matching therefore remains exact manual name matching only. GPS wins over text and is never reverse geocoded. Warning records are shown as feed entries without a geographic applicability claim.

`GET /api/weather/forecast` and `/api/weather/warnings` provide independently consumable feeds. `GET /api/incidents/{id}/weather` requires dispatcher auth and returns matched/available area forecasts, warnings, deterministic advisory wording, sources and limitations. If one feed fails, the other remains available and the incident response is `partial`. If both fail, status is `unavailable`. The caller WeatherGuard is collapsible so weather cannot obstruct the SOS flow; users choose a forecast area manually. It displays official wording in English or Bahasa Melayu where supplied and does not call AI for translation.

## Boundaries and failure behavior

- AI and weather providers are optional dependencies for submission; failures preserve original reports.
- Weather context does not decide triage or safety.
- No live observation, rainfall accumulation, river level, flood probability or warning geometry is configured.
- Flood Explorer is illustrative and not a surveyed or address-specific model.
- Dispatcher routes are demonstration-only and do not connect to agencies.

## Data and migrations

Existing Alembic migrations are retained (`0001_initial`, `0002_weather_photos`). The WeatherGuard changes in this increment do not alter the database schema. Existing reports and originals remain in their current schema. Hosted PostgreSQL parity is configured but was not exercised in this environment.
