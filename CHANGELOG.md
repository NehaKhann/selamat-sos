# Changelog

## 3.0 WeatherGuard integration increment — 5 December 2026

- Added a collapsible WeatherGuard summary to the caller page with manual forecast-area selection.
- Added localized WeatherGuard controls and states in English, Bahasa Melayu, Mandarin and Tamil.
- Display official English or Bahasa Melayu warning wording where available; explicitly label warning applicability as unverified and do not generate Mandarin/Tamil translations.
- Kept successful incident forecast context when the warning feed fails, and vice versa; represent the partial state and limitations.
- Added one bounded retry for short upstream 429/5xx rate-limit hints.
- Added a backend regression test for an unavailable warning feed with available forecast data.
- Added v3 audit, PRD, architecture, implementation plan, integration, testing and release records.
- Verification is pending: npm/PyPI DNS failures prevented dependency installation and post-change test execution. See `TEST_RESULTS_V3.md`.

## 3.1 immersive visualization
Added an opt-in procedural neighbourhood with adjustable water depth, camera and resolution controls, forecast illustrations, context-loss fallback and a local recording amplitude indicator.
