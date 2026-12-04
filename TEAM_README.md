# Team hub

SELAMAT SOS helps a caller prepare an emergency message when language, location or connectivity is a barrier. It connects the caller form to a simulated dispatcher queue. The local demo includes consented GPS/audio controls, bilingual mock intelligence, urgency rules, optional clarification, SQLite storage and an offline retry queue. The planned live path uses Groq through FastAPI. React/Vite drives the frontend. Live provider and hosted execution require configuration and verification.

- **Designer** → [slide content](docs/PRESENTATION_CONTENT.md) → [screenshots](docs/screenshots/INDEX.md).
- **Presenter** → [fact sheet](docs/PROJECT_FACT_SHEET.md) → [speaking guide](docs/PRESENTER_GUIDE.md).
- **Demo operator** → [setup](START_HERE.md) → [operator guide](docs/DEMO_OPERATOR_GUIDE.md) → [quick reference](docs/QUICK_START.md).
- **Technical support** → [setup](START_HERE.md) → [technical guide](docs/TEAM_TECHNICAL_GUIDE.md) → [deployment](docs/DEPLOYMENT.md).
- **Judges' Q&A** → [technical guide](docs/TEAM_TECHNICAL_GUIDE.md) → [questions](docs/JUDGES_QA.md).
- **Submission coordinator** → [submission](docs/SUBMISSION_GUIDE.md) → [release evidence](FINAL_RELEASE_REPORT.md) → [handover](TEAM_HANDOVER.md).

Stage checklist: accept GitHub access, test the backup ZIP, start on the presenter laptop, verify [Caller](http://127.0.0.1:5173/) and [Dispatcher](http://127.0.0.1:5173/dispatch/login), share the correct browser tab, and rehearse the mock fallback. Never place a test call to 999.

## Release and engineering records

- [Team handover](TEAM_HANDOVER.md)
- [Engineering handover](HANDOVER.md)
- [Requirements audit](REQUIREMENTS_AUDIT.md)
- [Final release report](FINAL_RELEASE_REPORT.md)
- [Test results](TEST_RESULTS.md)

## Final product positioning

**SELAMAT SOS — AI-Powered Emergency Communication Bridge**

**Every language. Every second. Every life matters.**
Breaking language and location barriers when every second matters.

Traditional translation translates what someone says. SELAMAT SOS extracts what a responder needs to know.

The Emergency Information Extraction Engine (EIEE) turns unstructured multilingual voice or text into structured, location-aware English and Bahasa Melayu information for human review. The primary track is **Inclusive Services & Language Accessibility**, with secondary relevance to **Climate Resilience & Circular Cities**. The anonymized Malaysian flood experience motivates the project, and the intake covers floods, fires, road accidents, medical emergencies, crime and other emergencies.

Attention flags support human interpretation and never trigger real dispatch. The mock exercise is explicitly labeled and live Groq requires verified credentials. Prototype — not connected to real emergency services. In a real emergency, call 999.
