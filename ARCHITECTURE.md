# Architecture

React/Vite caller and dispatcher interfaces use a FastAPI JSON/multipart API. SQLAlchemy persists demo cases and events in SQLite locally or PostgreSQL. The API stages receipt before AI processing. Caller access uses a possession token and dispatchers use authenticated, expiring JWTs.

## Audit refinements

The API atomically claims pending analysis before invoking the provider. A valid caller read or matching idempotent replay can recover an unclaimed pending record. Provider failures retain the report. Liveness checks the migrated cases table. The browser uses bounded HTTP requests and can retry temporary service errors using the original consented idempotency key.

## Final product positioning

**SELAMAT SOS — AI-Powered Emergency Communication Bridge**

**Every language. Every second. Every life matters.**
Breaking language and location barriers when every second matters.

Traditional translation translates what someone says. SELAMAT SOS extracts what a responder needs to know.

The Emergency Information Extraction Engine (EIEE) turns unstructured multilingual voice or text into structured, location-aware English and Bahasa Melayu information for human review. The primary track is **Inclusive Services & Language Accessibility**, with secondary relevance to **Climate Resilience & Circular Cities**. The anonymized Malaysian flood experience motivates the project, and the intake covers floods, fires, road accidents, medical emergencies, crime and other emergencies.

Attention flags support human interpretation and never trigger real dispatch. The mock exercise is explicitly labeled and live Groq requires verified credentials. Prototype — not connected to real emergency services. In a real emergency, call 999.

EIEE reuses backend/app/intelligence.py and its Pydantic schema. Optional extraction fields are stored in the existing JSON, with no migration. Original reports and caller-supplied GPS remain separate. The API keeps the legacy urgency fields for compatibility and the console renders them as advisory attention labels.
