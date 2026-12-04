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

## Independent audit on 4 December 2026

| Check | Observed result |
| --- | --- |
| Initial baseline | 18 backend tests passed before changes. The original Git tree was clean. |
| Python lint and tests | Ruff passed, and 20 Pytest tests passed on migrated SQLite. Added evidence and interrupted analysis regressions. Starlette's httpx deprecation warning remains. |
| Frontend lint, types, tests and build | ESLint and strict TypeScript passed. 4 Vitest tests passed. Vite production build passed. Initial JS/CSS measured 118.59/3.11 kB gzip. Third-party module directive warnings remain. |
| Playwright | 3 tests passed on installed Chrome. Verified mock Mandarin reporting and bilingual result, simulated dispatch polling, offline reload and reconnect, synthetic audio and denied GPS, and an injected HTTP 503 followed by real API receipt with the same idempotency key. |
| Local browser timing | In this run, submit-to-case was 114 ms, sign-in-to-matching-case 505 ms and reconnect-to-dispatcher visibility 2,580 ms. |
| Migration, health and restart | Applied Alembic to a fresh scratch database. Stopped and restarted Uvicorn. A fresh dispatcher sign-in retrieved the same case with its simulated dispatch status preserved. |
| Hosted and provider checks | No key or cloud database credentials configured. No live Groq, Neon or hosting request was performed. Vercel JSON parsed locally. |
| Source and secrets | Original specification preserved. No tracked .env or SQLite database. git diff --check passed. |

Commands used Python modules ruff, pytest, alembic and uvicorn with the managed Windows interpreter, plus npm.cmd run lint, typecheck, test, build and test:e2e. The production preview and backend were bound to loopback. Audit screenshots went to ignored Playwright output. Owner manual sign-off is still pending.

## 5 December 2026 refinement verification

- Backend Ruff passed and Pytest passed 22 tests. The scratch SQLite database migrated with Alembic.
- Frontend ESLint and TypeScript checks passed. Vitest passed 4 tests. The Vite production build succeeded with dependency directive warnings from Lucide.
- Playwright passed 4 of 4 scenarios in 16.4 seconds using the local fictional environment. Coverage included the Mandarin caller journey, bilingual EIEE output, authenticated console, simulated status, map, offline reconnect, retry, recording controls with a synthetic sample, location denial, emulated GPS and adaptive clarification.
- The measured browser journey took 47 ms from caller action to receipt, 70 ms to bilingual display, 297 ms from responder sign-in to case visibility and 2,558 ms from reconnect to case visibility. Mock backend analysis recorded 0 ms at millisecond resolution. These are single local observations.
- The evaluation ran 12 fictional cases. Groq was unconfigured, so live AI and voice transcription remain unverified. The Mandarin demonstration used the labelled mock fixture.
- See the [screenshot index](docs/screenshots/INDEX.md) for 15 browser captures from this run.

## Final independent handover gate

On 5 December 2026, the private remote was cloned into a separate directory with fresh environment files, dependencies and SQLite data. The first clean setup resolved SQLAlchemy 2.1.10, whose native extension was blocked by the Windows application-control policy. Pinning SQLAlchemy 2.1.9 restored setup on that host. Setup migrated SQLite, seeded six fictional cases and built the frontend. Both loopback services started with a newly chosen test password and no copied owner credentials, database or Groq key.

Ruff, ESLint, TypeScript and the production build passed. Pytest passed 22 tests and Vitest passed 4. The full Chrome suite passed 4 of 4 in 17.5 seconds. It exercised the fictional Mandarin caller-to-responder scenario, bilingual structured evidence, map marker, simulated status, Survival Mode and reconnect, plus synthetic voice recording, GPS denial and emulated coordinates, clarification and retry. The first clean-checkout Mandarin journey displayed the receipt in 47 ms, bilingual output in 97 ms and the queued case in the console 2,510 ms after reconnect. All 15 mandatory team links were checked against existing Markdown files.

The clone authenticated using the verified repository account. The local demo needs each operator's own dispatcher password and runs without provider credentials. A teammate account still needs an accepted collaborator invitation and a rehearsal on the presentation laptop. Live Groq text and transcription, hosted services and physical handset behavior remain unverified. The clean npm install reported one moderate advisory.

Three clean-checkout Mandarin mock rehearsals passed (3/3). Receipt times were 47, 68 and 136 ms. Bilingual display times were 97, 94 and 150 ms. Reconnect-to-console times were 2,510, 2,620 and 2,546 ms.
