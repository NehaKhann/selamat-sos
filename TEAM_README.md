# Team hub

## New to SELAMAT SOS? Start here

Open [START_HERE.md](START_HERE.md) and [team handover](TEAM_HANDOVER.md). The repository owner will manually send [GitHub collaborator invitations](TEAM_ACCESS.md).

## I want to run the application

Use [Windows startup](START_HERE.md), [quick start](docs/QUICK_START.md) and [repository access](TEAM_ACCESS.md).

## I want to contribute to development

Open the [developer onboarding prompt](docs/DEVELOPER_MASTER_ONBOARDING_PROMPT.md) and [contribution guide](CONTRIBUTING.md).

## I want to prepare the presentation

Download the [complete product walkthrough](https://github.com/NehaKhann/selamat-sos/releases/download/v1.0.4-hackathon/SELAMAT-SOS-Complete-Product-Walkthrough.mp4) or [short competition demo](https://github.com/NehaKhann/selamat-sos/releases/download/v1.0.4-hackathon/SELAMAT-SOS-Competition-Demo.mp4) after accepting the private repository invitation. The [recording guide](docs/VIDEO_RECORDING_GUIDE.md) links narration, chapter timestamps and subtitles.

Use the [presentation onboarding prompt](docs/PRESENTATION_MASTER_ONBOARDING_PROMPT.md), [knowledge pack](docs/SELAMAT_SOS_COMPLETE_KNOWLEDGE_PACK.md), [slide content](docs/PRESENTATION_CONTENT.md) and [screenshots](docs/screenshots/INDEX.md).

## I want to prepare project documentation

Use the [fact sheet](docs/PROJECT_FACT_SHEET.md), [architecture](ARCHITECTURE.md), [requirements audit](REQUIREMENTS_AUDIT.md) and [release report](FINAL_RELEASE_REPORT.md).

## I want to present to the judges

Rehearse with the [presenter guide](docs/PRESENTER_GUIDE.md), [pitch](docs/PITCH.md) and [judges’ Q&A](docs/JUDGES_QA.md).

## I want to operate the live demonstration

Follow the [demo operator guide](docs/DEMO_OPERATOR_GUIDE.md) and [presentation-day playbook](docs/PRESENTATION_DAY_GUIDE.md).

## I want to complete the submission

Check the [submission guide](docs/SUBMISSION_GUIDE.md) against the official handbook. Use the [ready-to-forward messages](docs/TEAM_WHATSAPP_MESSAGES.md) for team coordination.

## I need troubleshooting assistance

Use [startup troubleshooting](START_HERE.md), [technical guide](docs/TEAM_TECHNICAL_GUIDE.md) and [test results](TEST_RESULTS.md).

SELAMAT SOS helps a caller prepare an emergency message when language, location or connectivity is a barrier. It connects the caller form to a simulated dispatcher queue. The local demo includes consented GPS/audio controls, bilingual mock intelligence, urgency rules, optional clarification, SQLite storage and an offline retry queue. The planned live path uses Groq through FastAPI. React/Vite drives the frontend. Live provider and hosted execution require configuration and verification.

- **Designer** → [slide content](docs/PRESENTATION_CONTENT.md) → [screenshots](docs/screenshots/INDEX.md).
- **Presenter** → [fact sheet](docs/PROJECT_FACT_SHEET.md) → [speaking guide](docs/PRESENTER_GUIDE.md).
- **Demo operator** → [setup](START_HERE.md) → [operator guide](docs/DEMO_OPERATOR_GUIDE.md) → [quick reference](docs/QUICK_START.md).
- **Technical support** → [setup](START_HERE.md) → [technical guide](docs/TEAM_TECHNICAL_GUIDE.md) → [deployment](docs/DEPLOYMENT.md).
- **Judges' Q&A** → [technical guide](docs/TEAM_TECHNICAL_GUIDE.md) → [questions](docs/JUDGES_QA.md).
- **Submission coordinator** → [submission](docs/SUBMISSION_GUIDE.md) → [release evidence](FINAL_RELEASE_REPORT.md) → [handover](TEAM_HANDOVER.md).

Stage checklist: accept GitHub access, test the backup ZIP, start on the presenter laptop, verify [Caller](http://127.0.0.1:5173/) and [Dispatcher](http://127.0.0.1:5173/dispatch/authenticate), share the correct browser tab, and rehearse the mock fallback. Never place a test call to 999.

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
