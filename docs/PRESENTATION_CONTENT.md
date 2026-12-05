# Slide-by-slide content

Use slides 1–8 for the three-minute core pitch and keep the rest for questions. The visual links are actual browser captures. Match claims to the [release report](../FINAL_RELEASE_REPORT.md).

| Slide | Content and recommended visual | Speaker notes |
| --- | --- | --- |
| 1. Title | SELAMAT SOS, AI-powered emergency communication bridge [Browser capture](release-screenshots/01-caller-home-mobile.png) | Introduce the local competition prototype. |
| 2. The problem | In a fictionalized Malaysian flood, a caller cannot confidently explain location over a weak connection. [Browser capture](release-screenshots/02-emergency-text.png) | Describe the communication barrier without identifying anyone. |
| 3. Malaysia and intended users | Multilingual residents and visitors need clear context when connectivity and battery are limited. [Browser capture](release-screenshots/01-caller-home-mobile.png) | No adoption or outcome claims. |
| 4. One report, two views | Caller submits original information, dispatcher reviews it and updates simulated status. [Browser capture](release-screenshots/07-dispatch-dashboard-map-detail.png) | Read the shared case reference aloud. |
| 5. AI and human review | Configured Groq pathway, structured output, bilingual draft, grounded advisory urgency. [Browser capture](release-screenshots/14-urgency-explanation.png) | Say the on-stage Mandarin fixture is mock unless the current case shows actual live output. |
| 6. Survival Mode | Compact text, consented local queue, server acknowledgement after reconnect. [Browser capture](release-screenshots/11-offline-queued.png) | Unsent means unsent. |
| 7. Demo | Mandarin fixture, map, acknowledge, simulate dispatch, reconnect. [Browser capture](release-screenshots/08-caller-simulated-status.png) | Hand off to the operator. |
| 8. Evidence and close | Three mock runs passed. Prototype supports communication and human review. [Browser capture](release-screenshots/05-bilingual-confirmation.png) | Real emergencies in Malaysia call 999. |
| 9. Appendix · Architecture | React to FastAPI to SQLite; Groq optional; three-second polling. [Browser capture](release-screenshots/07-dispatch-dashboard-map-detail.png) | Refer to the technical guide diagram and API. |
| 10. Appendix · Adaptive clarification | Known GPS suppresses location question; low battery limits optional questions. [Browser capture](release-screenshots/04-fictional-location.png) | Explain unknowns and Skip. |
| 11. Appendix · Performance | Receipt 75–93 ms and reconnect-to-dispatcher visibility 2,510–2,646 ms in three local runs. [Browser capture](release-screenshots/10-survival-mode.png) | Local timings only; see the release report. |
| 12. Appendix · Impact and roadmap | Potential for clearer communication. Next steps are language review, handset testing, live validation and stakeholder engagement. [Browser capture](release-screenshots/03-voice-controls.png) | No official integration or impact evaluation. |

## Final product positioning

**SELAMAT SOS — AI-Powered Emergency Communication Bridge**

**Every language. Every second. Every life matters.**
Breaking language and location barriers when every second matters.

Traditional translation translates what someone says. SELAMAT SOS extracts what a responder needs to know.

The Emergency Information Extraction Engine (EIEE) turns unstructured multilingual voice or text into structured, location-aware English and Bahasa Melayu information for human review. The primary track is **Inclusive Services & Language Accessibility**, with secondary relevance to **Climate Resilience & Circular Cities**. The anonymized Malaysian flood experience motivates the project, and the intake covers floods, fires, road accidents, medical emergencies, crime and other emergencies.

Attention flags support human interpretation and never trigger real dispatch. The mock exercise is explicitly labeled and live Groq requires verified credentials. Prototype — not connected to real emergency services. In a real emergency, call 999.

In the core deck, call the flagship engine EIEE. Show the simple caller screen, the original Mandarin text, separate affected and trapped counts, the bilingual summaries and the human-review attention flag. Use flood as the founding story and mention the other categories.
## Video assets

Use the [competition demo](https://github.com/NehaKhann/selamat-sos/releases/download/v1.0.4-hackathon/SELAMAT-SOS-Competition-Demo.mp4) in the presentation or download it as the backup for the live stage demo. Use the [complete product walkthrough](https://github.com/NehaKhann/selamat-sos/releases/download/v1.0.4-hackathon/SELAMAT-SOS-Complete-Product-Walkthrough.mp4) to prepare the team. The flagship Mandarin flow is labelled mock. Chapter times, narration and subtitles are available from the [recording guide](VIDEO_RECORDING_GUIDE.md).
