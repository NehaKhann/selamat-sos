# Repository audit — SELAMAT SOS 3.0

**Audit date:** 5 December 2026 (project/client timezone)  
**Checkout:** `main`, commit `6893110` (`Add slider`), initially clean and tracking `origin/main`.  
**Scope:** local source and existing evidence; no hosted system or live provider was exercised during this audit.

## Current product state

This is an existing React/Vite and FastAPI monorepo, not a blank starter. It contains caller reporting, fictional scenarios, private status access, consented audio/location controls, local Survival Mode queue, structured EIEE output, authenticated demo dispatcher review, simulated status transitions, maps, a flood education view, deployment files and broad handover documentation. SQLite and mock/fallback AI are the reproducible local path. Dispatcher data and actions are explicitly demonstration-only.

The WeatherGuard integration candidate is present in `backend/app/weather.py`, `backend/app/main.py`, `frontend/src/api.ts` and the dispatcher incident detail in `frontend/src/dispatcher.tsx`. It reads MET Malaysia feeds through data.gov.my, exposes retrieval/source metadata, filters expired warnings, and avoids coordinate-based matching because the forecast feed lacks coordinates. The caller did not have a WeatherGuard area summary at the start of this audit. A caller-side, collapsible summary with manual area selection and four-language interface labels has now been added. Forecast and warning requests remain independent. Incident detail now retains whichever feed succeeds when the other fails.

## Feature status

| Capability | Classification | Evidence and limits |
| --- | --- | --- |
| Caller text reporting, fictional scenarios, consent and review | Implemented; prior local browser evidence recorded | Existing source and `REQUIREMENTS_AUDIT.md`; this audit could not rerun browser tests because npm dependencies could not be fetched. |
| Multilingual caller interface (English, Bahasa Melayu, Mandarin, Tamil) | Implemented; partially verified | Four locale catalogs exist. New WeatherGuard interface labels were added in all four catalogs; key parity/build was not executable here. |
| AI extraction, original evidence, unknown fields and fallback labels | Implemented; prior API tests recorded | Existing backend schemas/rules and prior audit; live provider quality is separate and not asserted here. |
| Voice capture and transcript path | Partially implemented | Browser recording path exists; physical microphone behavior and current live transcription were not exercised in this audit. |
| Survival Mode and consented offline queue | Implemented; prior browser/API evidence recorded | Existing source and prior audit. No background send while the app is closed. |
| Authentication and simulated dispatcher review | Implemented; prior local browser/API evidence recorded | Existing protected routes and server-side authorization. No government or emergency-service integration. |
| Official forecast and warning adapters | Implemented; provider-mock behavior recorded previously | Endpoint schema/license checked against official documentation. No live HTTP response was obtained in this audit. |
| Caller WeatherGuard manual-area display | Implemented; not exercised | New collapsible UI; saved area choice; live/cached/unavailable labels; SOS form remains independent. Requires frontend build/browser run. |
| Incident weather context | Implemented; partial outage handling improved | Exact manual area name only. GPS coordinates take precedence and remain unmatched. Warning geography is not established by the feed. New one-feed-outage behavior needs tests rerun. |
| Flood Explorer / Hi3D | Partially implemented | Educational static imagery/model controls exist. No surveyed scale, real-time hydrology, or address-specific prediction. |
| Nearby facilities | Partially implemented | Existing source/data are described in `REQUIREMENTS_AUDIT.md`; availability, staffing and safe routes are not claimed. |
| Hosted PostgreSQL, live Groq, public deployment | Blocked / unverified | Credentials, approval and reachable services are absent; no paid calls or deployment made. |

The detailed historical requirement-by-requirement audit remains in [REQUIREMENTS_AUDIT.md](../REQUIREMENTS_AUDIT.md). Its source coverage and previously recorded exercises are not evidence that the current modified tree passed a fresh run.

## Keep / Improve / Add / Replace / Defer

| Decision | Scope |
| --- | --- |
| Keep | Monorepo, FastAPI, React/Vite, SQLAlchemy/Alembic, SQLite local setup, Groq adapter, explicit mock/fallback, caller flow, original report evidence, consent, offline queue, private status, authenticated demo review and flood education assets. |
| Improve | Provider outage isolation; stale/freshness wording; four-language controls; validation of weather UI and geospatial limitations; focused regression evidence. |
| Add | Compact caller WeatherGuard with manual forecast-area selection; explicit incident `partial` state when one official feed is unavailable; regression case for this behavior. |
| Replace | No architecture or provider replacement is justified by the inspected repository. |
| Defer | AI-translated weather warnings, coordinate-to-warning-area matching, hydrological/flood prediction, real dispatch, government integrations, enterprise tenancy, paid services and public deployment. |

## Baseline and changes

Initial `git status` was clean on `main`; work is now isolated on `feature/selamat-sos-v3-weatherguard`. The first branch-creation attempt was denied by workspace permissions, then the requested local-only branch was created successfully with elevated local Git access. Dependency installation was attempted without changing dependency manifests: `npm ci` failed because DNS could not resolve `registry.npmjs.org`; backend dependency installation failed because DNS could not resolve `pypi.org`. See [TEST_RESULTS_V3.md](../TEST_RESULTS_V3.md).

No secrets, real incident records, emergency telephone calls, paid provider calls, remote Git changes or deployments were used.
