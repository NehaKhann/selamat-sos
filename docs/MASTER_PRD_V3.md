# SELAMAT SOS 3.0 — Master Product Requirements

**Version:** WeatherGuard & Disaster Resilience Edition  
**Product promise:** Anticipate danger. Overcome communication barriers. Coordinate with intelligence.  
**Primary challenge relevance:** Inclusive Services & Language Accessibility. Climate resilience is secondary relevance, subject to competition rules.

## Purpose

SELAMAT SOS is a prototype for helping a fictional caller communicate essential emergency information despite language, location, connectivity or battery constraints. It combines official weather awareness, multilingual voice/text intake, evidence-grounded information extraction, permission-based location, offline reporting and human-reviewed demonstration coordination. It does not replace 999 or dispatch services.

## Product modules

1. **WeatherGuard:** Official Malaysian forecast and warning feeds, source/freshness labels, manual area selection and advisory context.
2. **SOS:** Multilingual fictional voice/text emergency reporting and user-initiated 999 guidance.
3. **Survival:** Text-first, low-resource form and explicit consent before local offline storage/retry.
4. **EIEE:** Structured extraction with original message, evidence, uncertainty and unknowns preserved.
5. **Command:** Authenticated demo dashboard for human review and simulated case statuses.
6. **Flood Explorer:** Clearly illustrative flood education using existing assets; not a location forecast.

## Requirements

- Keep the current React/Vite + FastAPI monorepo and SQLite local path.
- Preserve caller text/audio, original source material, consent, private status, auth, offline queue and dispatcher review.
- Keep Bahasa Melayu, English, Mandarin and Tamil controls. New citizen-facing labels, states and errors must be localized.
- Load official forecast and warning feeds independently. Show source, retrieval time, cached/stale state, empty state and unavailable state. Area forecasts may be manually selected. Do not invent measurements.
- Weather outage must not block reporting. A missing warning is not a safety statement. No warning-area match may be claimed without verified geographic data.
- AI output is a draft for human review. Missing information remains unknown; no unsupported injuries, address, depth, diagnosis or priority may be inferred.
- Location sharing is opt-in. Preserve accuracy and timestamp when provided. Do not infer coordinates from a place name.
- Store queued reports locally only after consent; describe them as unsent until server acknowledgment.
- Keep all dispatcher actions simulated and clearly label fictional training records.
- Do not use real victim data, test emergency lines, expose credentials, call paid APIs, deploy publicly, or make remote Git changes without authorization.

## Out of scope

Real dispatch or agency integrations; flood prediction; AI-generated warning translations until reviewed and cached safely; verified coordinate-to-warning-area matching without authoritative geometry; live river/rainfall analysis without validated sources; enterprise access and billing; paid APIs; public hosting.

## Acceptance and evidence

The acceptance checklist is maintained in [IMPLEMENTATION_PLAN_V3.md](IMPLEMENTATION_PLAN_V3.md). Source presence, provider mocks, browser evidence and hosted verification must be reported separately. Current tree checks are recorded in [TEST_RESULTS_V3.md](../TEST_RESULTS_V3.md); no pass is claimed for a check that could not run.
