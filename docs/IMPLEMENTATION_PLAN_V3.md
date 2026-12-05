# SELAMAT SOS 3.0 — Implementation and release checklist

## Priorities

| Priority | Work | State |
| --- | --- | --- |
| P0 | Audit current repository and keep existing monorepo/features | Done; see [audit](REPOSITORY_AUDIT_V3.md). |
| P0 | Baseline local checks and a scratch SQLite migration | Blocked: Python dependencies unavailable; recorded in [TEST_RESULTS_V3.md](../TEST_RESULTS_V3.md). |
| P0 | Official forecast/warning adapter, provenance, stale/unavailable states | Existing implementation present; official schema/license docs checked; live endpoint not exercised. |
| P0 | Caller compact WeatherGuard and manual area selection | Implemented in source; awaiting frontend check/browser evidence. |
| P0 | Weather failure isolation so SOS and partial incident context survive | Implemented in source with regression test; awaiting backend checks. |
| P0 | Preserve fictional SOS, EIEE, auth, offline retry, human review and simulated actions | Existing source retained; prior QA recorded in `REQUIREMENTS_AUDIT.md`; not rerun in this checkout. |
| P0 | Four-language WeatherGuard interface | Four locale entries added; locale parity/build pending. Official feed text itself remains source English/Malay. |
| P0 | Demo, API/security/testing/deployment docs and accurate release status | Existing docs reviewed; v3 records added/updated. |
| P0 | Regression, production build and browser run on scratch DB with ignored captures | Blocked by dependency DNS failure; do not claim release acceptance. |
| P1 | Reviewed Mandarin/Tamil warning translation, matching geography, map filters, accessibility review | Deferred pending source and qualified review. |
| P2/P3 | Hydrology, prediction, agencies, enterprise, public hosting | Deferred/out of scope. |

## Release acceptance

- [ ] `ruff check` and backend `pytest` pass on project Python environment.
- [ ] Alembic migrates a scratch SQLite database.
- [ ] ESLint, TypeScript, Vitest and production frontend build pass.
- [ ] Playwright uses a scratch database; captures go to ignored `test-results/` only.
- [ ] Browser flow confirms SOS still works if both weather feeds fail; manual forecast selection and source/freshness labels work in four locales.
- [ ] Backend regression confirms forecast remains in incident context when warning feed fails, and vice versa.
- [ ] Human review, original report, unknowns, consented queue, unsent state and simulated actions remain correct.
- [ ] Live provider, browser, and hosted evidence are reported separately.
- [ ] A reviewer checks the diff on an authorized feature branch before merge.

## Current constraints

This work is isolated on `feature/selamat-sos-v3-weatherguard`. Network DNS prevented both npm and PyPI dependency installation. No commit, push, deployment or paid call was made. Install dependencies, execute the checklist, fix discovered issues and update the release report from actual results.
