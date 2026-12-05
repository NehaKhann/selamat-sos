# SELAMAT SOS final demonstration release

**Release decision, 4 December 2026 (Malaysia time).** Ready for a local competition demonstration in labeled mock mode. Live provider and hosted-service readiness remain unverified. This prototype is disconnected from emergency services. Real emergencies in Malaysia should be reported by calling 999.

## What was verified

| Scope | Actual verification |
| --- | --- |
| Startup and database | Both loopback services served. API health returned HTTP 200 and mock/fallback mode. Alembic applied the SQLite schema to a fresh rehearsal database and reported revision 0001 head. |
| Caller and accessibility | Chrome exercised the caller at mobile widths, all four locale selectors, Mandarin original text, submission and private case status. The prototype notice and user-initiated 999 link were present. No call was placed. |
| GPS and clarification | Chrome granted emulated geolocation and displayed coordinates with a 25 m accuracy estimate. A separate browser test denied geolocation and preserved manual entry. The known location suppressed the location question. The optional people-count question could be skipped. |
| Bilingual intelligence and urgency | The mock Mandarin fixture showed English and Bahasa Melayu summaries, retained the original message, extracted 3 people and 2% battery, and displayed the rules behind advisory red urgency. |
| Dispatcher workflow | Real local authentication, case queue, database-derived view, Leaflet with OpenStreetMap tiles, clickable marker, acknowledgement, simulated dispatch and caller updates were exercised. The Tamil simulator created a fictional record. |
| Survival and offline | Consent-based IndexedDB queue survived an offline reload. Reconnect submitted the previously unsent report and the dispatcher saw it. A separate test injected a temporary HTTP 503 and verified retry used the original idempotency key. |
| Audio and privacy | A synthetic Chrome recording was created, previewed and uploaded. The local app accurately reported transcription unavailable. Backend tests exercised authorization for private audio and denial of unauthorized status access. |
| Build and tests | Ruff passed. 20 Pytest cases, frontend lint, strict TypeScript, 4 Vitest cases, and the Vite production build passed. All 4 release Playwright tests and both additional Mandarin repeats passed. |

## AI used and rehearsal results

No external AI model was called. Effective backend configuration had no Groq key and mock mode enabled. The bilingual Mandarin exercise uses a fixed, labeled mock fixture. Other text can use local deterministic rules, which do not supply arbitrary translation. The configured candidates are `openai/gpt-oss-20b` and `whisper-large-v3-turbo`. Neither candidate's account access, latency, translation nor transcription was tested.

**Complete mock Mandarin workflow: 3/3 passed (100% of three local rehearsals). Live workflow: 0 attempted.** Each run submitted a fictional report, displayed bilingual output, completed the simulated dispatcher actions and verified offline reconnect. The two additional runs explicitly opened the map marker popup and asserted the structured fields.

| Run | Submit to receipt screen | Submit to bilingual display | Backend mock analysis | Dispatcher sign-in to case | Reconnect to dispatcher visibility |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1 | 93 ms | 127 ms | 6 ms | 442 ms | 2,568 ms |
| 2 | 77 ms | 3,599 ms | 1 ms | 454 ms | 2,646 ms |
| 3 | 75 ms | 100 ms | 1 ms | 377 ms | 2,510 ms |

The browser timings are local and include scheduling and three-second polling. They are not a hosted latency forecast. The entry JavaScript was 118.69 kB gzip and the entry CSS 3.11 kB gzip. Leaflet was emitted in a separate chunk.

## Exact startup

From the standalone repository, open two PowerShell terminals. The backend uses Python 3.12.13 and the frontend uses Node.js 24. In the backend terminal:

```powershell
cd backend
if (!(Test-Path .env)) { Copy-Item .env.example .env }
notepad .env
```

Set your own `DEMO_DISPATCHER_PASSWORD`, keep `MOCK_AI=true`, and use a fictional-only file such as `DATABASE_URL=sqlite:///./competition-demo.db`. With standard Python available, run:

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m alembic upgrade head
.\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --no-access-log
```

Use the verified managed-interpreter alternative in [README](README.md) if Windows blocks the virtual-environment launcher. In the frontend terminal:

```powershell
cd frontend
npm.cmd ci
npm.cmd run build
npm.cmd exec -- vite preview --host 127.0.0.1 --port 5173 --strictPort --configLoader native
```

Use the production preview for offline behavior. Check [API health](http://127.0.0.1:8000/api/health). Open the caller page online once to install the offline shell.

## Exact on-stage demo and fallback

1. Open the [demo library](http://127.0.0.1:5173/demo) and the [dispatcher sign-in](http://127.0.0.1:5173/dispatch/login) in separate tabs. Sign in with your configured dispatcher credentials.
2. Choose the Mandarin flood exercise, choose fictional training coordinates, review the report, confirm consent, and submit. Keep the caller tab open and note its case reference.
3. Select that reference in the dispatcher queue. Compare the original Mandarin with the English and Bahasa Melayu drafts. Point out the **Mock · fictional exercise** badge, unverified details and the rules behind suggested urgency. Open the map marker.
4. Acknowledge the case and click **Simulate dispatch**. Return to the caller tab and wait for its simulated status update.
5. From the caller home, enable Survival Mode, type a short fictional second report and consent to offline storage. Enable browser offline mode, then submit. Show **Queued on this device — not sent**. Reconnect and wait for the receipt, or click **Retry queue**. Show the newly received case in the dispatcher.
6. If live mode was separately configured and fails at rehearsal, restore `MOCK_AI=true`, restart the backend and use the exact Mandarin fixture again. If voice is unavailable, use its text. If external tiles fail, show the coordinate text, map marker when available, and release screenshot.

## Deployment, human configuration and risks

The Vercel configuration contains the SPA route rewrites and conservative response headers. The Render blueprint points at the standalone backend root, pins Python, runs the migration, and uses database-aware health. Host configuration is prepared for review. [Deployment steps](docs/DEPLOYMENT.md)

- An authorized operator must configure the exact HTTPS CORS origin, dispatcher credentials and signing secret, and a TLS Neon URL for hosting. PostgreSQL parity and hosting behavior were not exercised.
- Configure Groq only after confirming permitted plan and usage. Verify actual model access with a fictional text and audio smoke test before changing the stage script. No charges or deployment were authorized or initiated.
- Use loopback, a dedicated fictional database, and a fresh browser session. Offline sending requires the running app or a manual retry. Opening SMS does not send a message. Real handset GPS, microphone permissions, native sharing, full localization and assistive-technology behavior remain unverified.
- Bilingual mock output is a demonstration fixture. Rules and AI recommendations require human review and do not constitute validated triage.

## Screenshots and submission checklist

[Release screenshots](docs/release-screenshots) includes 16 captured PNGs. Key evidence includes the [caller home](docs/release-screenshots/01-caller-home-mobile.png), [bilingual receipt](docs/release-screenshots/05-bilingual-confirmation.png), [dispatcher](docs/release-screenshots/07-dispatch-dashboard-map-detail.png), [interactive map popup](docs/release-screenshots/16-interactive-map-popup.png), and [unsent queue](docs/release-screenshots/11-offline-queued.png).

- [x] Rehearse the complete fictional Mandarin workflow three times and retain measured results.
- [x] Capture real browser screenshots and retain test evidence.
- [x] Prepare the labeled local fallback, handover, and hosted configuration.
- [ ] Owner configures a private demo password and completes the walkthrough on the competition laptop.
- [ ] If authorized, verify live Groq and hosted services separately before presenting them as available.
- [ ] Attach selected screenshots, [pitch](docs/PITCH.md) and release report to the submission. Disclose the 4 December development work and mock evaluation scope.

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

## Live Groq free-tier verification

The configured key successfully ran fictional text extraction with openai/gpt-oss-20b and synthesized speech transcription with whisper-large-v3-turbo. A direct Mandarin run completed in 3,558 ms. It returned English and Bahasa Melayu summaries, three affected and trapped people, 2% battery and an urgent human-review flag. The direct English audio run completed in 4,839 ms including transcription and bilingual summaries. Its structured count and battery fields were omitted by evidence validation.

Two additional Mandarin cases completed through the caller and authenticated responder API in 2,701 ms and 3,453 ms. Both returned the expected counts and battery. Simulated acknowledgement and dispatch were visible on the caller status endpoint. A separate API attempt returned the generic live failure, with no confirmed cause. In the diagnostic audio API trial, transcription succeeded and the subsequent chat request returned HTTP 429. The caller and responder could still retrieve the case and update its simulated status. The live checks used isolated fictional data. Browser rehearsal coverage remains in labelled mock mode, which remains the stage fallback.

## Zero-context handover release gate

- The earlier voice run reached Groq but lost structured values when evidence did not satisfy verbatim source checks. The provider prompt now explicitly grounds numeric claims in transcript wording. A conservative transcript rule can attach a verbatim, unambiguous count or battery statement independently. A trapped count does not establish the total affected. Missing or ambiguous data stays unknown.
- Rate-limited requests retry once per provider call only when Groq advertises a numeric delay of at most two seconds. Longer or absent delays return a message and retain the source report and any successful transcript. Mock, local fallback, live results and live failure have separate UI labels.
- Ruff and 26 backend tests passed. ESLint, TypeScript, four Vitest tests, production build and npm audit passed. The final Chrome browser suite passed all four scenarios in 17.3 seconds. The mock Mandarin receipt took 45 ms, bilingual display 81 ms and reconnect visibility 2,566 ms. Chrome mobile emulation at 320, 390 and 768 pixels had no viewport overflow and showed the microphone action. Physical handset testing remains pending.
- The post-fix live API rehearsal returned voice transcription, bilingual summaries, three trapped people and 2% battery in 3,274 ms. Total affected remained unknown. The Mandarin report returned bilingual summaries, three affected and 2% battery in 2,308 ms. The trapped count was omitted in that provider result. Both cases retained their original report and reflected responder acknowledgment and simulated dispatch through the caller status API. Earlier provider failures, including HTTP 429, remain recorded above.
- Live was exercised on an isolated process using the environment override. The normal loopback pair was restored in labelled mock mode with SQLite healthy. There is no hosted deployment. Use the stage mock or screenshots if the provider is unavailable.
