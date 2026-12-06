# SELAMAT SOS requirements audit

Audited against the unchanged PROJECT_SPEC.md and the actual backend, frontend, tests and deployment files. Section numbers refer to the master specification. Related bullets share a row when they have the same implementation and evidence. Verification applies only to the stated environment. Reproduced defects are described below and the matrix reflects their post-fix state.

| § | Requirement | Classification | Evidence and limits |
| --- | --- | --- | --- |
| 1 | Autonomous local implementation and independent QA | Implemented and verified | Original checkpoint plus fresh scratch runs and this audit. |
| 2 | Malaysia hackathon use case, judging mapping, no promised awards | Implemented and verified | README, About and PITCH. Eligibility and judging are externally determined. |
| 3 | Brand, emergency bridge positioning and Malaysia audience | Implemented and verified | Caller layout, About and README. |
| 4 | Anonymized problem and fictional app data | Implemented and verified | Scenario catalog and pitch; no personal identifying details in fixtures. |
| 5 | Caller report → API → SQLite → dispatcher → caller status | Implemented and verified | Browser submit, review and simulated status transition. |
| 5 | Voice, bilingual results and native sharing | Partially implemented | Mock bilingual and synthetic audio verified; external ASR and native handoff remain. |
| 6 | Visible prototype notice, user-initiated 999 link, simulated receipt and dispatch | Implemented and verified | Shared notice, status UI and Chrome. No real call was placed. |
| 6 | Uncertain location, unknown fields and advisory urgency | Implemented and verified | Explicit source labels, nullable report fields and human review text. |
| 6 | Guarantee no unsupported statements or medical diagnoses in live prose | Partially implemented | Provider instructions, data checks and advisory labels exist. Live prose was not audited. |
| 7 | React, Vite, strict TS, Tailwind, Router, i18next, Lucide, Leaflet, IndexedDB and PWA | Implemented and verified | Manifest, package/lock and browser/build checks. |
| 7 | FastAPI, Uvicorn, Pydantic, SQLAlchemy, Alembic, Groq SDK, JWT and Argon2 | Implemented and verified | Dependencies and actual local API path. |
| 7 | Vitest, Testing Library and Playwright | Partially implemented | Vitest/Playwright run; no Testing Library component suite. |
| 7 | SQLite development and three-second polling | Implemented and verified | Scratch migration plus browser workflow. Optional SSE absent. |
| 7 | Neon PostgreSQL and Vercel/Render execution | Blocked by external dependencies | Code and configuration available; credentials/authorization absent. |
| 8 | Persistent docs, autonomous checks, fixes and local checkpoints | Implemented and verified | Actual repository and test records. |
| 9 | Separate monorepo with frontend, backend and docs | Implemented and verified | Structure inspected, simplified feature placement. |
| 10 | Placeholder env examples, startup validation, backend-only secrets | Implemented and verified | Settings, Git checks, local auth; redacted settings errors. |
| 11 | Original mark, favicon, PWA icon, responsive visual design, accessible contrast | Partially implemented | SVG/manifest and browser assets. No formal WCAG contrast certification or dedicated icon variants. |
| 12 | Caller, protected dispatcher/login, private case, About and Demo routes | Implemented and verified | Router and browser flows; backend separately authorizes data. |
| 13 | Caller categories, text, consent, review and real receipt | Implemented and verified | React form, API and E2E. User can edit before sending. |
| 13 | Optional manual context, GPS control, low-signal switch and recording control | Implemented and verified | Chrome controls and API validation; real sensors separately classified. |
| 13 | Review every context item and complete confirmation actions | Partially implemented | Location, text/audio indicator, count, constraints, case ref, bilingual fixture and share present. Native OS actions not run. |
| 14 | Four locale catalogs, locale switching, key parity and English fallback | Implemented and verified | Vitest catalogs and Chrome switching. |
| 14 | Fully translated caller controls, statuses, errors and assistance | Partially implemented | Added queue, private screen and share copy. Some guidance, provider output and navigation remain English. |
| 15 | Explicit microphone action/consent, start/stop/timer, preview, removal, format and size | Implemented and verified | Synthetic Chrome recording, review waits for completion, API upload tests. |
| 15 | Hold-to-record gesture | Missing | Start/stop exists; optional hold interaction absent. |
| 15 | Physical mic, denied microphone, cross-browser codecs | Implemented but unverified | Error fallback and type detection implemented; synthetic Chromium only. |
| 16 | Opt-in GPS, accuracy, timestamps, manual fallback and external map links | Partially implemented | Denied GPS and fixture point exercised. Real device measurement and native map app untested. |
| 16 | Reuse of previously consented stale GPS | Missing | No persisted stale location cache. |
| 17 | Manual people, injury, child/elderly, mobility, battery, network and manual location | Implemented and verified | Caller form, Pydantic bounds and null/zero tests. |
| 17 | Automatic battery/network sensor input | Missing | Manual fields, browser online/offline and explicit Survival Mode exist. Device info APIs absent. |
| 18 | Explicit mock/fallback/live modes and safe failure labels | Implemented and verified | Known fixture clearly mock. Failure path stays failed. |
| 18 | Provider timeout, bounded structured retry and rate limits | Partially implemented | Configured timeout, malformed-output retry and 429 handling; actual provider behavior unverified. |
| 18 | Durable analysis on interruption | Partially implemented | Pending recoverable by authenticated read/replay; atomic claim and stale startup marking. No external worker. |
| 19 | Private 2 MiB media, input format checks and authenticated retrieval | Implemented and verified | Upload/principal tests and real Chromium-generated recording. |
| 19 | Whisper original-language transcript and live analysis | Blocked by external dependencies | SDK path exists; credentials unavailable. |
| 20 | Pydantic parsing, excerpt validation and matching numerical evidence | Implemented and verified | Backend tests reject invalid/unsupported fields. |
| 20 | Actual provider extraction and bilingual prose quality | Blocked by external dependencies | No live key or qualified translation review. |
| 21 | Bilingual translation and summary with original preserved | Partially implemented | Mandarin mock fixture passes. Free-form live output unverified. |
| 21 | Optional text-to-speech | Missing | No synthesis control. |
| 22 | Hybrid escalation, evidence, negation/history, preserve unknown | Implemented and verified | Four-language patterns, regression cases and Chrome explanation. |
| 22 | Broad multilingual/temporal rule coverage and human utility | Partially implemented | Limited phrase rules; no clinical or production validation. |
| 23 | Optional questions, skip, no repeat exact address with GPS, cap constrained cases | Implemented and verified | Rules and tests; no dangerous instructions. |
| 23 | Localized prompts and answer workflow | Partially implemented | Displays and skips suggestions; no follow-up answer submission and prompts remain English. |
| 24 | Survival text-first, media excluded and UTF-8 cap | Implemented and verified | API limit, frontend byte count and browser offline flow. |
| 24 | Activation suggestions from device conditions | Partially implemented | Offline/manual weak network and battery trigger; device-specific data saving absent. |
| 25 | Offline static shell, consented IndexedDB, expiry/deletion and honest queue | Implemented and verified | Browser reload offline, open-app reconnect, explicit retry. |
| 25 | Server failures retry and true duplicate prevention | Implemented and verified | HTTP 503 regression with real retry and API idempotency tests. |
| 25 | Background sending while app is closed | Missing | Explicitly unsupported, consistent with prototype notice. |
| 26 | Copy, native share and SMS composer containing supplied facts | Partially implemented | UI and message code exist. Native app handoff remains unverified; manual copy available. |
| 27 | Dispatcher env credentials, Argon2, JWT checks, expiry and API authorization | Implemented and verified | Auth tests, protected audio and browser. |
| 27 | Logout and rate limiting | Partially implemented | Tab logout and process-local limiter; no distributed store or JWT revocation. |
| 28 | Dashboard metrics, refresh, queue, filters, reported map and details | Implemented and verified | SQLAlchemy summary and actual dispatcher browser flow with Leaflet. |
| 28 | Simulated review, acknowledgement, agency/notes, dispatch, resolution and events | Implemented and verified | API phase and revision tests, Chrome status synchronization. |
| 28 | Live model/transcript display from a provider session | Blocked by external dependencies | Rendered for returned fields; provider blocked. |
| 29 | Polling, error state, refresh, last updated and bounded requests | Implemented and verified | Chrome and API client code; refresh cancels old requests. |
| 29 | Reduced polling in Survival Mode and optional alerts/SSE | Partially implemented | Fixed cadence remains. No new-case audio or SSE. |
| 30 | Cases, case events, users, schema migration and demo scoping | Implemented and verified | SQLite upgrade and persistence. Structured reports/analysis use JSON fields. |
| 30 | Production PostgreSQL parity | Blocked by external dependencies | No Neon credential. |
| 31 | Core endpoints, authorization, input bounds, conflicts, summaries and scenarios | Implemented and verified | Actual API tests. Optional stream absent. |
| 31 | Explicit response schemas for all API endpoints | Partially implemented | Pydantic validation for inputs; several routes compute schema-less JSON responses. |
| 32 | Six scenarios, authenticated injection and scoped demo reset | Implemented and verified | Tested simulator and reset keeps non-demo canary. |
| 33 | End-to-end Mandarin exercise, mock bilingual draft, map and offline flow | Implemented and verified | Actual browser; explicit mock mode and fixture coordinates. |
| 33 | Live provider Mandarin result | Blocked by external dependencies | Groq key unavailable. |
| 34 | Secret exclusion, token gate, upload limits, no-store and retention controls | Implemented and verified | Reviewed sources, checked Git and API tests. |
| 34 | Prompt-injection resistance and production controls | Partially implemented | Untrusted prompt inputs separated and validated; no proof against all model injections. |
| 35 | Responsive accessible layout, labels, focus and announcements | Partially implemented | 390/375 px caller, 1440 px dashboard. Real handset, screen reader and full WCAG assessment pending. |
| 36 | Initial bundle goal and measured local latency | Implemented and verified | Vite gzip output and Chromium timings. |
| 36 | Provider, remote load and handset performance | Blocked by external dependencies | External services and devices unavailable. |
| 37 | Fresh automated API, Vitest and browser regression suites | Implemented and verified | See latest TEST_RESULTS.md for counts and commands. |
| 37 | Coverage of every proposed automated case | Partially implemented | Regression coverage added. Testing Library and live tests not run. |
| 38 | 12 fictional examples, measured results and JSON export | Implemented and verified | Evaluation runner and results include mode, bytes and timing. |
| 38 | Live AI evaluation and qualified language accuracy | Blocked by external dependencies | No authorized live key or review panel. |
| 39 | Step-by-step owner cases and sign-off | Partially implemented | Guide covers local flow; auxiliary branches grouped and owner verification remains pending. |
| 40 | README, API, deployment, security, demo, pitch and handover | Implemented and verified | Owner docs reviewed and audit links added. |
| 41 | Vercel SPA route, Render migration/health, HTTPS and CORS config | Implemented but unverified | Static config inspected and corrected; deployment requires authorization. |
| 42 | Native Windows execution | Implemented and verified | Actual managed Python, SQLite, Vite and Chrome tests. |
| 42 | Docker/Compose config | Implemented but unverified | Inspected; no Docker runtime test. |
| 43 | Phases 00–06 local build and documentation | Implemented and verified | Local implementation and current audit evidence. |
| 44 | Priority sequencing and optional features | Partially implemented | Core local mock workflow meets priority; live and optional items separately marked. |
| 45 | Essential local mock/fallback acceptance | Implemented and verified | Actual caller-to-dispatcher and caller status verified. |
| 45 | Full specification acceptance | Partially implemented | Live provider, hosted persistence, localization and optional items remain. |
| 46 | Actual screenshots across required demo states | Implemented and verified | 15 prior browser artifacts plus ignored current audit captures. |
| 47 | Local quality gate, migration, browser workflow, Git exclusion and safety labels | Implemented and verified | Observed checks in TEST_RESULTS.md. |
| 48 | Handover documents actual results, limitations and configuration | Implemented and verified | HANDOVER.md and companion docs. |
| 49 | Local-only authorized use; no deployment, charge or real response contact | Implemented and verified | No real records, calls or billing actions in this run. |
| 50 | Inspect, fix, test and complete the local evidence | Implemented and verified | Source changes and fresh regression runs. |

## Weather Intelligence increment — 5 December 2026

| Requirement | Evidence class | Result and limit |
| --- | --- | --- |
| MET forecast and warnings source | Official documentation coverage | Implemented the documented data.gov.my MET-backed forecast and warning endpoints. Docs confirm daily forecasts, warning updates as needed, named area coverage, and CC BY 4.0. Live endpoint response behavior was not exercised. |
| Current observations and recent rainfall/river context | Source coverage | Unavailable in this increment. Current documented feed endpoints do not provide these observations; the historic 42-station dashboard contains data through 31 Dec 2022 and is not treated as current. |
| Incident matching | Provider-mock exercise | Local test confirms coordinates take precedence and remain unmatched when provider forecasts lack coordinates; manual area matching requires an exact returned area name. No geocoding or real spatial match was verified. |
| Deterministic weather summary and stale/outage states | Provider-mock exercise | Local API test covers normalized warning/forecast data, Malaysian timezone conversion, summary indicators, and source retrieval timestamp. Live outage and stale-cache behavior were not exercised against MET/data.gov.my. |
| Private consent-based photo handling | Local API exercise | Pytest verifies caller case-token upload with explicit consent, dispatcher-only review, metadata and EXIF-stripped display derivative. Migration 0002 succeeded on scratch SQLite. Browser upload behavior was not exercised. |
| Browser and hosted workflow | Not exercised | npm registry connection resets prevented frontend dependency installation and browser tests. No hosted deployment or real feed request was performed. See TEST_RESULTS.md for exact command outcomes. |

## JPS Selangor project context — 5 December 2026

| Requirement | Evidence class | Result and limit |
| --- | --- | --- |
| Flood mitigation project status context on About | Live official-source query | Public JPS Selangor Operations Dashboard item and its public `PROJEK_JPS_2024` feature layer were queried directly. Counts returned: 32 `Dalam pelaksanaan`, 30 `Pra pelaksanaan`. The dashboard header says `Dikemaskini pada 10/11/2026`; the About page labels the count as a 5 Dec retrieval snapshot and warns it may be out of date. No automated refresh or browser display test was performed. This is project context, not a warning or safety assessment. |
| Flood scene, illustrative height control, logo, and favicon | Local frontend build, lint, and HTTP smoke check | `/flood-model` uses the user-provided Hi3D PNG and exported Selamat SOS logo assets. Its slider only changes a labeled visual indicator across JPS stage names; it is not a 3D model interaction, sensor reading, or live alert. JPS thresholds are station-specific and linked to Public InfoBanjir. Build and lint pass; the development server returned HTTP 200 for the route and each image asset. Visual browser rendering and live station data were not exercised. |

## Repaired during audit

- Recover pending work from authenticated caller polling or an idempotent replay. Claim the job atomically before invoking analysis and redact unexpected failures. Health now queries a migrated table.
- Queue retryable API responses after explicit consent. Use bounded HTTP requests, resume queue processing on an online visit, and prevent deletion during an active local retry.
- Reject unsupported model numbers and avoid upgrading solely on historical emergency keywords. Rules remain conservative when context is ambiguous.
- Prevent microphone capture from being interrupted by the review step. Make the coordinate copy button a non-submit form control. Translate more of the queue, confirmation and sharing UI.
- Hide settings inputs in validation errors. Make hosted SPA rewrites explicit and pin the audited Python version for Render.

## Remaining assurance gaps

No configured Groq key or Neon credentials were available. No actual emergency service was contacted. Hosted configuration, microphone permissions on other browsers, native share/SMS and accessibility with physical assistive technology remain unverified. A stopped process can still interrupt an acquired job. The stale startup marker is a bounded mitigation and no durable worker or distributed lease exists.

## Final independent handover gate

On 5 December 2026, the private remote was cloned into a separate directory with fresh environment files, dependencies and SQLite data. The first clean setup resolved SQLAlchemy 2.1.10, whose native extension was blocked by the Windows application-control policy. Pinning SQLAlchemy 2.1.9 restored setup on that host. Setup migrated SQLite, seeded six fictional cases and built the frontend. Both loopback services started with a newly chosen test password and no copied owner credentials, database or Groq key.

Ruff, ESLint, TypeScript and the production build passed. Pytest passed 22 tests and Vitest passed 4. The full Chrome suite passed 4 of 4 in 17.5 seconds. It exercised the fictional Mandarin caller-to-responder scenario, bilingual structured evidence, map marker, simulated status, Survival Mode and reconnect, plus synthetic voice recording, GPS denial and emulated coordinates, clarification and retry. The first clean-checkout Mandarin journey displayed the receipt in 47 ms, bilingual output in 97 ms and the queued case in the console 2,510 ms after reconnect. All 15 mandatory team links were checked against existing Markdown files.

The clone authenticated using the verified repository account. The local demo needs each operator's own dispatcher password and runs without provider credentials. A teammate account still needs an accepted collaborator invitation and a rehearsal on the presentation laptop. Live Groq text and transcription, hosted services and physical handset behavior remain unverified. The clean npm install reported one moderate advisory.

## 5 December 2026 addendum: nearby Bomba stations

The caller UI now offers an optional nearby-station lookup when coordinates are present. It requests only the published station list from PLANMalaysia SCHARMS layer 1, filters to `Jenis=BBP` (fire and rescue stations, excluding volunteer PBS groups), and calculates the five nearest straight-line distances in the browser. The caller's coordinates are not included in the station-data request. Each result shows its available year/category, links to an external map using the station coordinates only, and carries a straight-line/availability disclaimer. The official Bomba location page and the coordinate layer are linked in the UI. Source-layer fields and geometry type were checked online; runtime fetch/CORS, returned records, browser behavior, and station-data freshness have not been exercised in this checkout. `git diff --check` and locale JSON parsing passed. ESLint and production-build commands were attempted but could not start because frontend dependencies (`eslint` and `tsc`) are not installed in this workspace. No test suite was run.

## 5 December 2026 addendum: presentation station figure

The caller screen now shows a locally rendered schematic figure without requiring coordinates or a network request. All station markers and the incident point are explicitly labeled fictional; the figure has no geographic meaning and is presentation-only. Labels are translated in English, Malay, Chinese, and Tamil. `git diff --check` and parsing all four locale JSON files passed. `npm run build` was attempted but Vite could not access a parent directory while loading `vite.config.ts` under the sandbox; compilation is therefore unverified. No browser test was run.

## 5 December 2026 addendum: caller voice transcript

The caller status screen now displays the server-generated transcript beneath the original report when the submitted report includes audio consent. It shows a processing message while analysis is pending and a clear unavailable message if processing completes without a transcript. The transcript is labeled as automatic and should be checked for errors; locale labels were added in all four languages. `npm run typecheck`, `git diff --check`, and parsing all four locale JSON files passed. Browser behavior and live provider transcription were not exercised.

Follow-up clarified that mock AI mode does not transcribe audio. The UI now keeps both `pending` and `processing` states visible, explains under the saved recording that the transcript appears on the case status page after submission, and notes that live transcription must be configured. The unavailable state explains the mock/live configuration limitation. Typecheck, whitespace validation, and locale parsing were rerun and passed.

Caller request changed to immediate pre-submission transcription. The recording form now requires its existing audio-processing consent before recording and, where the browser supports Web Speech Recognition, displays interim/final recognized words directly below the recording controls. Unsupported browsers can still record and submit and show a translated availability note. The post-submission server transcript remains available as before. Browser recognition/provider behavior is not exercised in this checkout; the browser's speech service handling varies by browser and configuration.

The presentation figure was restyled as a clean coverage schematic with sector labels, restrained map styling, numbered fictional stations, a distinct fictional incident marker, a legend, and prominent demo-only/not-to-scale labels. `npm run typecheck` and `git diff --check` passed; visual browser review was not run.

The user supplied the Weblium shoe repair template as a visual reference. The schematic now uses its warm white, sand-gold, wood-brown, and charcoal palette while retaining fictional station labels and the schematic map structure. Typecheck and whitespace validation passed; no browser screenshot was captured.

User clarified the supplied Weblium reference applies to the whole application. Replaced the global dark theme with a cohesive warm-white, sand-gold, wood-brown, and charcoal interface across navigation, caller and responder panels, forms, cards, buttons, notices, and status indicators; kept emergency call actions strongly red. `npm run typecheck` and `git diff --check` passed. No browser visual review was run.

## 5 December 2026 addendum: house flood-depth scenario

Added the user's Blender house image to `/flood-model`, cropped to remove most application chrome, with an interactive illustrative water overlay, adjustable scenario depth, and adjustable 0.30 m default demo trigger. This screenshot has no verified scale or surveyed elevation, so the numeric depth and trigger are explicitly not estimates of this property, a JPS threshold, sensor readings, or a safety limit. Added direct links to the JPS Selangor mitigation-project dashboard and JPS Public InfoBanjir station readings; project progress remains distinct from live river-level warnings. Source review confirmed JPS reports station-specific threshold values, not a universal house-level trigger. `npm run typecheck` and `npm run lint` passed. `npm run build` reached Vite but failed when its esbuild subprocess was denied (`spawn EPERM`); no browser rendering or live dashboard/API behavior was exercised.

## 5 December 2026 addendum: About page style recovery

Restored a page-specific About hero and responsive JPS project status cards, preserving the existing counts and freshness caveat. Resolved the committed mobile CSS conflict markers by combining both intended logo/navigation rules. `npm run typecheck`, `npm run lint`, conflict-marker search, and `git diff --check` passed; no browser visual test was run.

## Hosted WeatherGuard diagnosis — 6 December 2026

The production bundle referenced the loopback FastAPI URL. The official forecast and warning endpoints returned live JSON at the trailing-slash URLs. The forecast endpoint advertised cross-origin access. The local production build uses these official feeds for public WeatherGuard when there is no configured backend. The FastAPI adapter now uses the canonical paths too.

Local Chrome exercised live forecasts, a result from the official warnings feed, and a map link after geolocation was granted with emulated coordinates. Build and ESLint passed. Pytest passed 30 tests. The production deployment still needs this fix. Device permission on the affected handset and hosted reporting remain unverified.

Production follow-up. The approved frontend hotfix was deployed from the 3.1 release plus the WeatherGuard and GPS changes. Chrome at a mobile viewport displayed an Alor Gajah forecast and two official warning entries. Emulated GPS produced a map link, and simulated permission denial displayed recovery guidance while permitting manual entry. No report was submitted. Deployment dpl_8NAWSbDydcJXaSnvyLwzzJM9Ktq5.

Backend follow-up. Ruff and all 30 Pytest tests passed. A fresh SQLite database migrated successfully and the loopback FastAPI health endpoint returned OK in mock mode. Live provider requests through that backend returned 3,080 forecast rows and two active warnings. Hosted persistence and end-to-end production reporting remain unverified.
