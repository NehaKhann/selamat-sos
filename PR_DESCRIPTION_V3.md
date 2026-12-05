# PR draft: Add caller WeatherGuard and resilient feed context

## Summary

Add a localized, collapsible WeatherGuard section to the fictional caller page. Let users choose an official forecast area, inspect MET Malaysia forecast/warning content with source and retrieval information, and see explicit stale, unavailable, empty, and unverified-applicability states. Keep weather outside report submission so feed failures cannot block SOS reporting. Isolate forecast and warning availability in responder incident context, and retry only brief upstream rate limits once.

## Features preserved

React/Vite + FastAPI monorepo, Groq and mock/fallback adapter, original report evidence, fictional scenario library, authentication, consented GPS/audio, Survival Mode and offline queue, private status, dispatcher review, simulated case actions, mapping and illustrative Flood Explorer assets.

## Changes

- Caller WeatherGuard panel, manual area selector and four-language interface labels.
- Official English/Malay feed wording with language/source labels; no unreviewed Mandarin/Tamil weather translation.
- Explicit issue/validity dates, source attribution, retrieval timestamps and limitations.
- Separate incident-feed failures and a bounded retry for short `Retry-After` values.
- Provider-mock regression tests and updated v3 audit, architecture, integration, demo, testing and release documentation.

## Screenshots

No screenshots were captured for this change. Browser dependencies could not be installed; add screenshots from a verified run under ignored `frontend/test-results/` before merging if required.

## Tests

`git diff --check`, Python syntax compilation, JSON parsing and 176-key parity across all four locale catalogs passed. Backend and frontend dependency installation failed because package registry DNS could not resolve, so Ruff, Pytest, Alembic, ESLint, TypeScript, Vitest, Vite build and Playwright did not run. See `TEST_RESULTS_V3.md`.

## Security and privacy

No new secret or report data is sent to weather provider endpoints. Caller forecast area preference is stored in local storage. Incident context remains dispatcher-authenticated. All records and actions stay fictional/simulated; no deployment, emergency call, live paid API request or remote Git operation occurred.

## Known limitations

Live weather endpoint behavior and the modified UI are unverified in this environment. Official warnings have no verified incident-area geometry. No rain accumulation, radar, river gauge, risk score, flood prediction or Mandarin/Tamil warning translation is provided. External, hosted and handset behavior remains outside this evidence.

## Migration and dependencies

No database migration and no new package dependency.

## Rollback

Revert this PR commit after review. There is no schema/data rollback. Preserve unrelated branch work and keep the prior release documentation/history. Caller can continue submitting reports without the WeatherGuard panel.

## Merge gate

Run the checklist in `docs/IMPLEMENTATION_PLAN_V3.md` on `feature/selamat-sos-v3-weatherguard`, using a scratch SQLite database and ignored browser captures. Do not merge on the basis of source review or prior release evidence alone.
