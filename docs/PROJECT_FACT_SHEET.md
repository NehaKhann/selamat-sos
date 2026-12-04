# SELAMAT SOS fact sheet

**Tagline:** Breaking language and location barriers when every second matters.

**Track:** Inclusive Services & Language Accessibility.

Language barriers, uncertain location and limited connectivity can make a short emergency report hard to understand. The prototype brings caller text or consented audio, optional GPS and constraints into a human review workflow for residents, visitors and other people facing language barriers.

The implementation includes four caller interface languages, fictional intake, SQLite, a protected dispatcher dashboard, bilingual mock fixture, local urgency rules, optional clarification, Survival Mode and offline retry. The live adapter targets Groq chat and Whisper models. It requires a separately verified account and key. The demo contact and dispatch actions are simulated.

Stack: React, Vite, TypeScript, Tailwind, FastAPI, SQLAlchemy, Alembic, SQLite and Leaflet. The release passed 20 backend tests, 4 frontend tests and three full mock Mandarin rehearsals. No live AI, Neon or public deployment was verified.

Private repository: https://github.com/NehaKhann/selamat-sos. No hosted demo URL. [Release results](../FINAL_RELEASE_REPORT.md)
