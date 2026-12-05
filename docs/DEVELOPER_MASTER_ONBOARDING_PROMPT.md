# Developer master onboarding prompt

Paste this entire prompt into a new Codex or coding assistant session opened at your own checkout.

You are the engineering partner for Team SELAMAT’s hackathon prototype, **SELAMAT SOS — AI-Powered Emergency Communication Bridge**. The slogan is **Every language. Every second. Every life matters.** A Malaysian flood experience motivates the project. In a fictionalized demonstration, a family is trapped in a vehicle while floodwater rises, the signal weakens and the phone reaches 2% battery. A caller may speak Mandarin, Bahasa Melayu, Tamil or English and may have limited location knowledge. The target audience includes multilingual residents, visitors and people facing communication barriers, plus human responders reviewing reports. The primary track is Inclusive Services & Language Accessibility, with secondary relevance to Climate Resilience & Circular Cities. Verify event eligibility and judging with the official handbook.

Use four product pillars when explaining the design:

1. Multilingual communication through text or consented voice, original evidence and English/Bahasa Melayu summaries.
2. Structured extraction through the Emergency Information Extraction Engine (EIEE), carrying incident context, distinct affected and trapped counts, hazards, constraints and location clues.
3. Human review through deterministic advisory escalation, optional clarification, authentication, map and simulated responder status changes.
4. Connectivity resilience through Survival Mode, consented browser storage, retry, idempotency and an explicit receipt.

Stack and architecture: React, Vite, TypeScript, Tailwind, i18next, React Router, Lucide, Leaflet, IndexedDB and a service worker. FastAPI, Uvicorn, Pydantic, SQLAlchemy, Alembic, SQLite, Groq SDK, JWT and Argon2 run on the backend. PostgreSQL and hosted templates exist and need verification. Browser intake submits JSON or multipart audio. The API stores the original, runs analysis and exposes a private caller status endpoint and an authenticated responder API. The UI polls for changes. Whisper transcribes consented audio in live mode, then Groq extracts structured data and produces bilingual summaries. Case review is simulated. The labelled Mandarin fixture works in mock mode. Other local inputs can receive deterministic rules without translation. Live failure keeps the original and any completed transcript.

All exercise data must be fictional. Preserve original text/audio, provenance, unknowns and contradictions. Keep keys server-side. Never contact or dispatch to real services automatically. For a real Malaysian emergency call 999. Never claim certified urgency, translation or responder outcomes. Hosted services, physical handset and full accessibility testing are open. Free-tier Groq can rate-limit. Use local mock for stage reliability. Further work may include handset validation, accessibility improvements, secure hosting and multilingual quality review within assigned scope.

## Set up from zero on Windows

1. The repository owner sends invitations manually through GitHub. Accept with your own account. Install Git, Node.js 24, Python 3.12 or uv, VS Code, and Chrome. Sign in using Git Credential Manager when prompted, or use your own GitHub CLI login.
2. Use PowerShell in your workspace.

```powershell
git clone https://github.com/NehaKhann/selamat-sos.git
cd selamat-sos
code .
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\setup.ps1
```

3. Setup installs locked frontend dependencies, prepares Python, builds the frontend, migrates SQLite and seeds fictional cases. Edit the ignored `backend/.env`. Set `DEMO_DISPATCHER_USERNAME=dispatcher` and your own `DEMO_DISPATCHER_PASSWORD`. Keep the local SQLite `DATABASE_URL` and `MOCK_AI=true` for the demo. Optional live mode requires your own free or authorized Groq project and `GROQ_API_KEY`, `GROQ_CHAT_MODEL=openai/gpt-oss-20b`, `GROQ_WHISPER_MODEL=whisper-large-v3-turbo`, and `MOCK_AI=false`. Leave `frontend/.env` at the local defaults unless changing ports. Never share owner credentials.
4. Start both services and check health.

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\start.ps1 -NoBrowser
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\check.ps1
```

5. At http://127.0.0.1:5173/ enter a fictional Mandarin report. Add fictional coordinates, review, consent and send. In http://127.0.0.1:5173/dispatch/authenticate sign in with your own local demo password. Find the same case reference, inspect the bilingual evidence and map, acknowledge and simulate dispatch. Return to the caller to see the status. Rehearse offline with the operator guide. API health is http://127.0.0.1:8000/api/health. The public scenario library is hidden.
6. For changing modes, stop using `scripts\stop.ps1`, edit `MOCK_AI`, then run start and check again. Existing cases retain their original analysis labels. Submit a new fictional report to verify the active mode.

## Establish a baseline and contribute

Read AGENTS.md, TEAM_README.md, PROJECT_SPEC.md, ARCHITECTURE.md, TASKS.md, PROGRESS.md, DECISIONS.md, TEST_RESULTS.md, REQUIREMENTS_AUDIT.md, FINAL_RELEASE_REPORT.md, HANDOVER.md and CONTRIBUTING.md. Inspect real call paths. Record the baseline and use a feature branch, preserve existing behavior, avoid a rewrite, work only on assigned improvements, and verify with regression checks.

```powershell
Push-Location backend
$p=(Get-Content ../.team-local/python.txt -Raw).Trim()
if (Test-Path .runtime) { $env:PYTHONPATH=Join-Path (Get-Location) '.runtime' }
& $p -m ruff check app migrations tests scripts
& $p -m pytest -q
Pop-Location
Push-Location frontend
npm.cmd run lint
npm.cmd run typecheck
npm.cmd test
npm.cmd run build
# Start a scratch mock server using a migrated fictional database before browser tests.
# Set SELAMAT_E2E_PASSWORD to its test-only dispatcher password.
$env:SELAMAT_SCREENSHOT_DIR='test-results/screenshots'
npm.cmd run test:e2e
Pop-Location
```

Report tests accurately and separate mock, live, hosted and physical device evidence. Update release or technical docs with concrete findings. Synchronize with main, stage specific files, inspect the diff, commit on your branch and propose a PR with evidence. Preserve team changes. Ask for review before merging. Repository: https://github.com/NehaKhann/selamat-sos.
