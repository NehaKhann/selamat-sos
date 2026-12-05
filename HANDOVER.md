  # SELAMAT SOS handover

## Final competition rehearsal

The local mock demo passed all three Mandarin rehearsals on 4 December 2026. See [FINAL_RELEASE_REPORT.md](FINAL_RELEASE_REPORT.md) for exact startup, stage sequence, timings, screenshots, and the owner checklist. Live Groq, Neon, and public hosting remain unverified. The release screenshot set is under `docs/release-screenshots`.

SELAMAT SOS is a fictional emergency communication exercise for Malaysia. Caller and dispatcher features run locally with SQLite. See [README.md](README.md) for architecture, native Windows commands and all routes. See [DEMO.md](docs/DEMO.md) for the exact sequence to demonstrate.

## Ready locally

1. Start the FastAPI backend after configuring a private demo password and applying migration 0001.
2. Start Vite. Open the caller at http://127.0.0.1:5173/ and enter fictional text for the rehearsal. The public scenario library is hidden.
3. Explicitly select fictional coordinates, review and submit.
4. Open http://127.0.0.1:5173/dispatch/authenticate and sign in with the configured account. Open the report and compare the original text, location and labeled bilingual mock output.
5. Acknowledge and simulate dispatch. Check the caller status, then demonstrate the Survival Mode queue in production preview.

SQLite, the mock Mandarin fixture, and the local deterministic rules were exercised. The caller locale files cover English, Bahasa Melayu, Mandarin and Tamil. The browser walkthrough tested the language switch, the Mandarin case and Tamil simulator fixture. This is not a native-speaker translation assessment.

## Pending and deferred

- Actual Groq calls and cloud database persistence require credentials. The configured candidates are `openai/gpt-oss-20b` and `whisper-large-v3-turbo`. No live model was used. See [DEPLOYMENT.md](docs/DEPLOYMENT.md).
- Local audio capture and protected retrieval were exercised, while live transcription remains unverified.
- Deploy files are ready for owner review. Public deployment, PostgreSQL execution, Docker execution, mobile handset permission behavior, native SMS/share delivery, and assistive-technology testing remain unverified.
- Refinements include fully localizing ancillary content, durable background processing, distributed authorization and rate limits, load testing and review by qualified translators and emergency-domain specialists.

See [TEST_RESULTS.md](TEST_RESULTS.md), [evaluation.json](docs/evaluation.json), [screenshots](docs/screenshots), [security](docs/SECURITY.md), [manual testing](docs/TESTING.md) and [pitch](docs/PITCH.md). Owner tests await confirmation. Development began on 4 December 2026, before the stated event. Preserve that date and keep the prior project's work separate in any event disclosure.

## Independent audit status

The essential mock/fallback MVP passed from a fresh database, including caller status polling, offline reconnect and restart persistence. Read [the requirement matrix](REQUIREMENTS_AUDIT.md) before presenting external capabilities. Live Groq, Neon, hosted deployment and owner manual verification still require their own evidence.

## Final product positioning

**SELAMAT SOS — AI-Powered Emergency Communication Bridge**

**Every language. Every second. Every life matters.**
Breaking language and location barriers when every second matters.

Traditional translation translates what someone says. SELAMAT SOS extracts what a responder needs to know.

The Emergency Information Extraction Engine (EIEE) turns unstructured multilingual voice or text into structured, location-aware English and Bahasa Melayu information for human review. The primary track is **Inclusive Services & Language Accessibility**, with secondary relevance to **Climate Resilience & Circular Cities**. The anonymized Malaysian flood experience motivates the project, and the intake covers floods, fires, road accidents, medical emergencies, crime and other emergencies.

Attention flags support human interpretation and never trigger real dispatch. The mock exercise is explicitly labeled and live Groq requires verified credentials. Prototype — not connected to real emergency services. In a real emergency, call 999.

## 5 December 2026 refinement

Use [START_HERE.md](START_HERE.md) to run the local demo. The [release report](FINAL_RELEASE_REPORT.md) records the final verification and the [screenshot index](docs/screenshots/INDEX.md) links the revised caller and responder journeys.

## Final independent checklist

The separate remote checkout passed clean installation and the full local Chrome suite after pinning SQLAlchemy. Follow [Start here](START_HERE.md) with your own demo password and see the [final report](FINAL_RELEASE_REPORT.md). Accept the private repository invitation on your own GitHub account or extract the backup onto your own machine.

## Zero-context team handover

Start with [team navigation](TEAM_README.md) and [current test results](TEST_RESULTS.md). The two standalone prompts and WhatsApp drafts are linked from the hub.
