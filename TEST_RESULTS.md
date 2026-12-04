# Verification on 4 December 2026

| Check | Actual result |
| --- | --- |
| SQLite migration | Alembic upgrade succeeded and current reported 0001 (head). Pytest created a separate migrated temporary database. |
| Backend lint | Ruff passed for app, migrations, tests and evaluation script. |
| Backend tests | 18 Pytest checks passed. Covered case receipt and persistence, idempotency, authorization, revisions, invalid values, restricted audio, demo reset isolation, malformed AI data, redacted provider errors, urgency and clarification. Starlette emitted an httpx deprecation warning. |
| Frontend checks | ESLint, strict TypeScript, three Vitest checks, and production Vite build passed. The build emitted third-party module directive warnings. |
| Chrome workflow | Two Playwright tests passed. The desktop and mobile walkthrough covered bilingual mock output, authenticated case detail and map, status polling, a simulated dispatch, scenario injection, offline reload and reconnect, and synthetic MediaRecorder capture with denied geolocation. |
| API health | HTTP 200 with SQLite and local mock/fallback configuration. |
| Initial build assets | Entry JS 117.18 kB gzip, CSS 3.11 kB gzip, HTML 0.33 kB gzip. Map JS and CSS load separately. |
| Local browser timings | In one final run, submit interaction to the case screen took 74 ms, sign-in to the matching queue button took 326 ms, and offline reconnect to dispatcher visibility took 2,469 ms. These loopback measurements include browser scheduling. |
| Fictional benchmark | 12 records in docs/evaluation.json. One mock fixture produced bilingual output and eleven used deterministic fallback. Compact samples measured 167–274 UTF-8 bytes including required fields. Maximum measured local analysis time was 2.283 ms in that run. No model accuracy or live provider latency was measured. |
| Cloud and manual checks | No live Groq model/transcription call, Neon migration, Docker run, public deployment, real handset or assistive-technology review. Owner manual verification remains pending. |

Screenshots were captured by the final Playwright test run in docs/screenshots. The first browser runs exposed locator issues, which were fixed and rerun. The UI also now labels chosen exercise coordinates separately from device coordinates and explains which text rules raised suggested urgency.

To reproduce the browser run, use the production preview and configure SELAMAT_E2E_PASSWORD in the test terminal to match the running local demo dispatcher password. Use only a scratch fictional database as the workflow leaves demo rows. Run npm.cmd run test:e2e from frontend. The benchmark command from the backend environment is python -m scripts.evaluate with MOCK_AI=true.
