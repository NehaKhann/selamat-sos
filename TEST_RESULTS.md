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

## Dependency advisory follow-up

Upgraded i18next to 26.3.4 for GHSA-6jcc-5g8w-32mx. npm audit reported zero vulnerabilities. ESLint, TypeScript, four Vitest tests, the production build and all four Chrome scenarios passed. The regular loopback services were restored with SQLite healthy and mock mode enabled.

## Live Groq free-tier verification

The configured key successfully ran fictional text extraction with openai/gpt-oss-20b and synthesized speech transcription with whisper-large-v3-turbo. A direct Mandarin run completed in 3,558 ms. It returned English and Bahasa Melayu summaries, three affected and trapped people, 2% battery and an urgent human-review flag. The direct English audio run completed in 4,839 ms including transcription and bilingual summaries. Its structured count and battery fields were omitted by evidence validation.

Two additional Mandarin cases completed through the caller and authenticated responder API in 2,701 ms and 3,453 ms. Both returned the expected counts and battery. Simulated acknowledgement and dispatch were visible on the caller status endpoint. A separate API attempt returned the generic live failure, with no confirmed cause. In the diagnostic audio API trial, transcription succeeded and the subsequent chat request returned HTTP 429. The caller and responder could still retrieve the case and update its simulated status. The live checks used isolated fictional data. Browser rehearsal coverage remains in labelled mock mode, which remains the stage fallback.

## Zero-context handover release gate

- The earlier voice run reached Groq but lost structured values when evidence did not satisfy verbatim source checks. The provider prompt now explicitly grounds numeric claims in transcript wording. A conservative transcript rule can attach a verbatim, unambiguous count or battery statement independently. A trapped count does not establish the total affected. Missing or ambiguous data stays unknown.
- Rate-limited requests retry once per provider call only when Groq advertises a numeric delay of at most two seconds. Longer or absent delays return a message and retain the source report and any successful transcript. Mock, local fallback, live results and live failure have separate UI labels.
- Ruff and 26 backend tests passed. ESLint, TypeScript, four Vitest tests, production build and npm audit passed. The final Chrome browser suite passed all four scenarios in 17.3 seconds. The mock Mandarin receipt took 45 ms, bilingual display 81 ms and reconnect visibility 2,566 ms. Chrome mobile emulation at 320, 390 and 768 pixels had no viewport overflow and showed the microphone action. Physical handset testing remains pending.
- The post-fix live API rehearsal returned voice transcription, bilingual summaries, three trapped people and 2% battery in 3,274 ms. Total affected remained unknown. The Mandarin report returned bilingual summaries, three affected and 2% battery in 2,308 ms. The trapped count was omitted in that provider result. Both cases retained their original report and reflected responder acknowledgment and simulated dispatch through the caller status API. Earlier provider failures, including HTTP 429, remain recorded above.
- Live was exercised on an isolated process using the environment override. The normal loopback pair was restored in labelled mock mode with SQLite healthy. There is no hosted deployment. Use the stage mock or screenshots if the provider is unavailable.
- The weather source schema and endpoint behavior remain unverified against live API responses. Browser verification was not run: npm installation hit registry `ECONNRESET` errors and exited with “Exit handler never called,” leaving frontend build tools incomplete.
- Postman CLI status reported a signed-out session. `postman init --json` was blocked because the CLI could not read the managed Private Cloud manifest. The contract is documented in `docs/API.md`; no Postman collection or workspace run was produced.

## 6 December 2026 translation contract repair

- Added Malay, Chinese and Tamil translations for the dark/light theme controls, restoring key parity with English across all four catalogs (186 keys each).
- Made saved-language reads and writes tolerate unavailable browser storage; unsupported stored locale values now fall back to English.
- Removed Vitest's native TypeScript config-loader flag so the suite can load `vite.config.ts` on Node 20 as well as newer Node releases.
- ESLint and TypeScript passed. Vitest passed 4 tests. The production build succeeded; Vite reported ignored dependency `use client` directives and large-chunk advisories.
- Backend Pytest passed 30 tests on its temporary SQLite database (2 dependency deprecation warnings). No browser E2E run was performed for this catalog-only change.

## 6 December 2026 WeatherGuard layout and dark theme

- Styled the current `.weather-guard` details, forecast and warning markup to match the app's card layout, restored a visible disclosure indicator, and added anchor scroll spacing for `/#weather-guard`.
- Added explicit dark colors for selected and unselected language pills and for the WeatherGuard card content.
- ESLint, TypeScript, production build and `git diff --check` passed. The Vite build retained its dependency directive and large-chunk warnings. No browser E2E run was performed.

## 6 December 2026 responder guide and caller voice updates

- Replaced the public `/dispatch/login` screen with an educational flood-safety page containing summarized Ready.gov guidance, Malaysia-specific 999 direction and three procedural 3D illustrations. Dispatcher authentication remains at `/dispatch/authenticate` and the protected console remains at `/dispatch`.
- Hid the public `/demo` page and navigation entry; old `/demo` links redirect to the caller. Updated the existing browser workflow and operator docs to use fictional text in the caller form.
- Added a lightweight 3D 999 badge to the home page. The Hi3D shared asset could not be downloaded because its page reported downloads are unavailable in the current browser mode, so the in-app badge is an original illustrative model rather than that source file.
- Live transcript captions use browser `SpeechRecognition` when available, after the caller checks consent; unsupported browsers keep recording available and show an explanation. The caller can copy the transcript into the editable report. No external transcription API was added, and live microphone behavior was not browser-tested.
- Malaysia weather warnings remain sourced from the existing official feed. During an outage the UI now links to MET Malaysia's official warning page; no independent secondary warning API was verified, so no forecast is presented as an alert.
- Frontend ESLint, strict TypeScript, Vitest (4 tests) and production build passed. `git diff --check` passed. Vite reported ignored third-party `use client` directives and a 1,329.60 kB uncompressed main chunk. No Playwright run was performed for this UI change.

## 6 December 2026 demo video page

- Copied the provided 31,690,667-byte MP4 into `frontend/public/selamat-sos-demo.mp4`; the Downloads original remains in place.
- Restored `/demo` as a video walkthrough page and placed the Demo navigation link between Get help and Weather forecast. The page labels video provenance and AI content as unverified, explains that reports are fictional and dispatcher actions simulated, and directs real emergencies to a user-initiated 999 call.
- Frontend ESLint passed. `npm run build` passed and emitted `frontend/dist/selamat-sos-demo.mp4` at 31,690,667 bytes. Vite reported ignored third-party `use client` directives and the existing large-chunk advisory. Vitest and browser E2E were not run for this change.
