# SELAMAT SOS fact sheet

**Tagline:** Breaking language and location barriers when every second matters.

**Track:** Inclusive Services & Language Accessibility.

Language barriers, uncertain location and limited connectivity can make a short emergency report hard to understand. The prototype brings caller text or consented audio, optional GPS and constraints into a human review workflow for residents, visitors and other people facing language barriers.

The implementation includes four caller interface languages, fictional intake, SQLite, a protected dispatcher dashboard, bilingual mock fixture, local urgency rules, optional clarification, Survival Mode, offline retry and an official-feed WeatherGuard UI. Weather warnings are not geographically matched. The live AI adapter targets Groq chat and Whisper models. It requires a separately verified account and key. The demo contact and dispatch actions are simulated.

Stack: React, Vite, TypeScript, Tailwind, FastAPI, SQLAlchemy, Alembic, SQLite and Leaflet. Earlier test runs are recorded in `TEST_RESULTS.md`; v3 WeatherGuard changes were not tested in the latest environment because npm/PyPI DNS resolution failed. Live weather endpoint behavior and hosted services remain unverified.

Private repository: https://github.com/NehaKhann/selamat-sos. No hosted demo URL. [Current v3 release status](../RELEASE_REPORT_V3.md)

## Final product positioning

**SELAMAT SOS — AI-Powered Emergency Communication Bridge**

**Every language. Every second. Every life matters.**
Breaking language and location barriers when every second matters.

Traditional translation translates what someone says. SELAMAT SOS extracts what a responder needs to know.

The Emergency Information Extraction Engine (EIEE) turns unstructured multilingual voice or text into structured, location-aware English and Bahasa Melayu information for human review. The primary track is **Inclusive Services & Language Accessibility**, with secondary relevance to **Climate Resilience & Circular Cities**. The anonymized Malaysian flood experience motivates the project, and the intake covers floods, fires, road accidents, medical emergencies, crime and other emergencies.

Attention flags support human interpretation and never trigger real dispatch. The mock exercise is explicitly labeled and live Groq requires verified credentials. Prototype — not connected to real emergency services. In a real emergency, call 999.
