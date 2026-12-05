# Test results — SELAMAT SOS 3.0

**Run date:** 5 December 2026  
**Checkout:** `feature/selamat-sos-v3-weatherguard`, based on `main` at `6893110`, plus uncommitted WeatherGuard work.  
**Database safety:** No browser test ran. The backend test suite uses a temporary SQLite fixture in `backend/tests/test_api.py`; the requested browser suite was not started because Playwright dependencies could not be installed.

## Current run

| Check | Result | Detail |
| --- | --- | --- |
| Initial Git status | Passed | Initially clean `main`, tracking `origin/main`. |
| Feature branch creation | Passed | After the sandbox denied the initial attempt, the requested local branch was created successfully with elevated access. No remote mutation occurred. |
| `npm ci --ignore-scripts --no-audit --no-fund` | Blocked | npm could not resolve `registry.npmjs.org` (`ENOTFOUND`). No dependency manifest was edited. |
| Backend dependency install via `uv pip install` | Blocked | Pinned Python 3.12 was available; PyPI DNS lookup for `pypi.org` failed. An ignored backend `.venv` was created but dependencies are not installed. |
| `git diff --check` | Passed | No whitespace errors in the working diff. |
| Locale JSON and parity | Passed | Four catalogs parsed; all contain the same 176 keys. |
| Python syntax compilation | Passed | `backend/app/weather.py` and `backend/tests/test_api.py` compile with local Python 3.15; this does not replace project Python/dependency tests. |
| Backend Ruff / Pytest / Alembic | Not run | Required packages unavailable. |
| Frontend ESLint / TypeScript / Vitest / Vite build | Not run | npm install failed; `eslint` was unavailable at initial baseline. |
| Playwright browser suite | Not run | Browser dependencies unavailable. No browser evidence or audit captures were produced. |
| Live MET/data.gov.my request | Not run | DNS/network unavailable. Official documentation was reviewed separately; that is not live endpoint verification. |
| Live AI, hosted DB, Docker, deployment | Not run | No credentials or authorization used. |

## Existing evidence (not rerun here)

`TEST_RESULTS.md` and `REQUIREMENTS_AUDIT.md` contain prior local mock/API/browser results, including fresh SQLite and Playwright runs. They are historical evidence for the tree and environment described there, not current execution of this modified tree. Existing audit records say live weather outage handling and live feed behavior were not exercised. No historical pass is promoted to a current pass in this report.

## Changes requiring verification

- Frontend `WeatherGuard` manual area control, localization key parity, retrieval/stale labels, warning applicability note and outage resilience.
- Backend incident context retains forecast data after warning failure and returns `partial` with a limitation.
- Backend weather adapter retries a 429/5xx once only for a short numeric `Retry-After`.
- Ruff, API suite, four locale catalogs, browser SOS flow, and production build after installing project dependencies.

## Safe rerun

Install dependencies using the project setup guide. Run backend tests with the test module's temporary SQLite DB. For Playwright, point the backend at a fresh scratch SQLite file, ensure browser setup is complete, and redirect screenshots/traces to ignored `frontend/test-results/`. Do not point browser tests at owner/demo data. Record results and update `RELEASE_REPORT_V3.md` only from the actual run.
