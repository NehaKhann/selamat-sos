# SELAMAT SOS competition knowledge pack

## Executive summary

Team SELAMAT builds **SELAMAT SOS — AI-Powered Emergency Communication Bridge**. **Every language. Every second. Every life matters.** The primary track is Inclusive Services & Language Accessibility. Flood communication makes the project relevant to Climate Resilience & Circular Cities. A Malaysian flood experience motivates the anonymized exercise. The fictional caller reports a family of three trapped in a vehicle, rising floodwater, weak signal and 2% battery. The prototype helps multilingual residents and visitors convey facts for human review. It has six report categories and four interface languages. Its potential benefit is clearer information exchange. No real emergency outcome or speed improvement has been measured.

## Product and project report

The application accepts fictional text or consented recording, optional GPS/manual location and constraints. The EIEE links structured facts to original evidence, prepares English and Bahasa Melayu summaries when available, and retains unknowns. Four pillars are multilingual communication, structured extraction, human review and connectivity resilience. Attention levels combine deterministic triggers with advisory AI output. An authenticated human reviewer sees the original, map and queue, then may acknowledge and simulate dispatch. The caller polls for the status. Survival Mode prepares a compact report and may retain it with consent in the browser until a server receipt. No reports are sent to real services. In a real emergency in Malaysia call 999.

```mermaid
flowchart LR
  Caller[React caller and offline queue] --> API[FastAPI intake]
  API --> DB[(SQLite originals and events)]
  API --> AI[Groq or labelled mock and local rules]
  AI --> DB
  DB --> Console[Authenticated Responder Console]
  Console --> DB
  DB --> Status[Private caller status]
```

React/Vite/TypeScript/Tailwind/i18next/Leaflet run in the browser with IndexedDB and a service worker. Uvicorn serves FastAPI. Pydantic validates input, SQLAlchemy persists reports and Alembic migrates the database. JWT and Argon2 protect responder access. Groq Whisper transcribes opted-in audio before extraction. The live mode sends fictional provider requests. The labelled mock Mandarin fixture runs locally. Deterministic fallback uses local rules and supplies no translation. Preserve original recordings and transcripts during provider failures. Coordinates are supplied by the user, device or exercise fixture.

## Evidence and limitations

The release works locally on Windows and was rehearsed at a 390 × 844 mobile browser viewport with a separate desktop responder. The earlier independent setup fixed a Windows SQLAlchemy startup regression. The npm advisory was addressed by upgrading i18next. See the current [test results](../TEST_RESULTS.md) and [release report](../FINAL_RELEASE_REPORT.md) for this release’s exact pass counts, latency, live successes and failures. The free-tier path has produced real English and Bahasa Melayu output and synthesized-speech transcripts. Provider failures and HTTP 429 have also occurred. Use mock for stage reliability. Physical handsets, complete accessibility, hosted execution and independent language quality remain open. Keep unknown information visible. Do not present a model suggestion as verified or certified.

## Three-minute pitch and operating sequence

- **Minute 1**. Tell the anonymized exercise, explain the language, location and battery constraints, and introduce the four pillars.
- **Minute 2**. Show the Mandarin fixture from the simulator. Open it in caller, add fictional GPS, review, consent and submit. Show original text and English/Bahasa Melayu summaries.
- **Minute 3**. Find the same reference in the Responder Console, open its map, explain the attention level, acknowledge and simulate dispatch. Return to caller status. Mention that Survival Mode can queue consented text until it reaches the demo server.

Use [Windows startup](../START_HERE.md) and [operator steps](DEMO_OPERATOR_GUIDE.md). Use the mock flow first, try live only if verified and quota allows, and narrate from actual screenshots if the local app is unavailable. No demo call to 999.

## Judge answers and submission

Can it replace 999? No. It is a prototype for fictional reports and simulated review. Does it send offline? Queued reports remain unsent until connectivity and receipt. Is AI verified? Provider connectivity and fictional results were exercised, with documented failures. Does the model determine dispatch? The system provides a suggestion for human review. For more questions and slide copy, read [judges’ Q&A](JUDGES_QA.md) and [presentation content](PRESENTATION_CONTENT.md).

Confirm the current official handbook, rubric, deadlines and submission fields with the team. Share the private [repository](https://github.com/NehaKhann/selamat-sos) only through authorized access. There is no hosted URL. Disclose source checkpoints, coding tools, pre-event work recorded on 4 December 2026, the distinct predecessor project, synthetic fixtures, and what was completed during the event. Confirm eligibility with the organizers. Use the [submission guide](SUBMISSION_GUIDE.md), [project specification](../PROJECT_SPEC.md), [architecture](../ARCHITECTURE.md), [fact sheet](PROJECT_FACT_SHEET.md) and [pitch](PITCH.md).

## Actual screenshot references

The [private release](https://github.com/NehaKhann/selamat-sos/releases/tag/v1.0.4-hackathon) includes the complete walkthrough and the shorter competition demo. The [recording guide](VIDEO_RECORDING_GUIDE.md) links both scripts and SRT files and explains how to reproduce the footage. The presentation pack includes these text assets.

- [Mobile home](refinement-screenshots/01-caller-home-mobile.png)
- [Bilingual caller result](refinement-screenshots/05-bilingual-confirmation.png)
- [Responder view](refinement-screenshots/07-dispatch-dashboard-map-detail.png)
- [Caller status](refinement-screenshots/08-caller-simulated-status.png)
- [Survival Mode](refinement-screenshots/10-survival-mode.png)
- [Offline queue](refinement-screenshots/11-offline-queued.png)
- [All captures](screenshots/INDEX.md)
