# SELAMAT SOS

**Joining the team?** Open [TEAM_README.md](TEAM_README.md) for role-based reading or [START_HERE.md](START_HERE.md) to install and run the demo.

SELAMAT SOS helps a fictional caller communicate critical information when language, location, connectivity or battery is a constraint. The separate demo dispatcher can review reports and simulate status changes. For a real emergency in Malaysia, call 999.

## Start locally on Windows

Use Python 3.12 and Node.js 24. From this directory, use two PowerShell windows. In the first run:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
Copy-Item .env.example .env
notepad .env
```

Set your own `DEMO_DISPATCHER_PASSWORD` and keep `MOCK_AI=true` for a credential-free demonstration. Leave `DATABASE_URL` at its SQLite default. Then run:

```powershell
.\.venv\Scripts\python.exe -m alembic upgrade head
.\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --no-access-log
```

If Windows permits the managed interpreter but blocks its .venv launcher, use the following commands from the backend directory after setting up .env:

```powershell
$env:UV_CACHE_DIR = Join-Path $env:TEMP 'selamat-uv-cache'
$env:UV_PYTHON_INSTALL_DIR = Join-Path $env:TEMP 'selamat-uv-python'
uv python install 3.12
$pythonPath = (Get-ChildItem -LiteralPath $env:UV_PYTHON_INSTALL_DIR -Recurse -Filter python.exe -File | Select-Object -First 1).FullName
uv pip install --target .runtime --python $pythonPath -r requirements.txt
$env:PYTHONPATH = Join-Path (Get-Location) '.runtime'
& $pythonPath -m alembic upgrade head
& $pythonPath -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --no-access-log
```

In the second window:

```powershell
cd frontend
npm.cmd ci
npm.cmd run dev
```

Open [Caller](http://127.0.0.1:5173/), [Responder flood-safety guide](http://127.0.0.1:5173/dispatch/login), [Dispatcher login](http://127.0.0.1:5173/dispatch/authenticate), [About](http://127.0.0.1:5173/about) or [API health](http://127.0.0.1:8000/api/health). The scenario page is hidden; use fictional text in the caller form for rehearsals. The caller status URL appears after the app receives a server acknowledgement. To test the service worker, build the frontend and run `npm.cmd exec -- vite preview --host 127.0.0.1 --port 5173` instead of Vite development mode.

```mermaid
flowchart LR
    C[Caller] --> A[FastAPI validation]
    C --> Q[Consented offline queue]
    Q --> A
    A --> S[SQLite or PostgreSQL]
    S --> I[Groq or explicit local analysis]
    I --> S
    D[Authenticated demo dispatcher] <--> A
    C <-->|private case polling| A
```

The frontend uses React, TypeScript, Vite, Tailwind, react-i18next, and Leaflet. The backend uses FastAPI, Pydantic, SQLAlchemy, Alembic, Argon2, and JWT. `frontend/`, `backend/` and `docs/` contain the respective code and records. The existing SELAMAT-AI project is a separate predecessor.

Run `python -m ruff check app migrations tests scripts` and `python -m pytest -q` in the backend environment. Run `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd run test` and `npm.cmd run build` in frontend. If using Docker, create backend/.env first, then run `docker compose up --build` from the monorepo. Docker configuration is provided for review.

See [configuration and deployment](docs/DEPLOYMENT.md), [manual test guide](docs/TESTING.md), [demo](docs/DEMO.md), [security](docs/SECURITY.md), and [handover](HANDOVER.md). Development began on 4 December 2026, before the stated event dates. Record this work in the event disclosure.

## Independent QA audit

The core local flow passed on a fresh SQLite database. See [requirements audit](REQUIREMENTS_AUDIT.md) for feature status and [test results](TEST_RESULTS.md) for the latest checks. Consent-based offline retry covers transient network and server failures. The Mandarin sample remains an explicitly labeled mock.

## Final product positioning

**SELAMAT SOS — AI-Powered Emergency Communication Bridge**

**Every language. Every second. Every life matters.**
Breaking language and location barriers when every second matters.

Traditional translation translates what someone says. SELAMAT SOS extracts what a responder needs to know.

The Emergency Information Extraction Engine (EIEE) turns unstructured multilingual voice or text into structured, location-aware English and Bahasa Melayu information for human review. The primary track is **Inclusive Services & Language Accessibility**, with secondary relevance to **Climate Resilience & Circular Cities**. The anonymized Malaysian flood experience motivates the project, and the intake covers floods, fires, road accidents, medical emergencies, crime and other emergencies.

Attention flags support human interpretation and never trigger real dispatch. The mock exercise is explicitly labeled and live Groq requires verified credentials. Prototype — not connected to real emergency services. In a real emergency, call 999.
