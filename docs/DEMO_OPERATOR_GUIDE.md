# Demo operator guide

Follow [START_HERE](../START_HERE.md) and confirm [health](http://127.0.0.1:8000/api/health). Sign in at [Dispatcher](http://127.0.0.1:5173/dispatch/authenticate) with the backend's configured demo username and password. Use a dedicated fictional database.

| Time | Clicks | Expected evidence |
| --- | --- | --- |
| 0:00–0:20 | On caller home, expand WeatherGuard and choose a forecast area. | Official source and retrieval time when reachable; stale/unavailable state otherwise. Warning area applicability is explicitly unverified. |
| 0:20–0:45 | At the [caller form](http://127.0.0.1:5173/), enter a fictional Mandarin report, switch caller language when useful, select fictional coordinates, then Review report. | Mandarin original and explicitly fictional map point. |
| 0:45–1:10 | Check fictional consent, click Send to demo platform, note reference. | Receipt and mock bilingual summaries. |
| 1:10–1:45 | In Dispatcher select matching reference, show intelligence, rule excerpts and map. Click Acknowledge report, then Simulate dispatch. | Rules identify entrapment and rising water. Caller updates on polling. |
| 1:45–2:35 | At caller home choose Survival Mode, type “Fictional exercise. Two people waiting near the hall.” Review, consent to queued storage, toggle the browser target offline and send. | Queued locally and unsent. |
| 2:35–3:00 | Restore connectivity, click Retry queue if needed, and find new case. | Acknowledged by the demo platform. |

The main input is in [quick reference](QUICK_START.md). The v3 WeatherGuard change has not completed a new browser rehearsal; see `TEST_RESULTS_V3.md`. Use live Groq only if the team tested its account, both models and its quota. In a supported live rehearsal, try fictional audio before the stage workflow and show the preserved transcript; switch to text if mic access fails. The exact Mandarin fixture reliably shows labeled mock English and Bahasa Melayu summaries, three occupants, a 2% battery, and red advisory urgency. Mock mode does not transcribe recordings.

Screens: [caller](release-screenshots/01-caller-home-mobile.png), [bilingual receipt](release-screenshots/05-bilingual-confirmation.png), [dispatcher](release-screenshots/07-dispatch-dashboard-map-detail.png), [offline queue](release-screenshots/11-offline-queued.png). See the [operating manual](PRESENTATION_DAY_GUIDE.md) for recovery steps.

## Final product positioning

**SELAMAT SOS — AI-Powered Emergency Communication Bridge**

**Every language. Every second. Every life matters.**
Breaking language and location barriers when every second matters.

Traditional translation translates what someone says. SELAMAT SOS extracts what a responder needs to know.

The Emergency Information Extraction Engine (EIEE) turns unstructured multilingual voice or text into structured, location-aware English and Bahasa Melayu information for human review. The primary track is **Inclusive Services & Language Accessibility**, with secondary relevance to **Climate Resilience & Circular Cities**. The anonymized Malaysian flood experience motivates the project, and the intake covers floods, fires, road accidents, medical emergencies, crime and other emergencies.

Attention flags support human interpretation and never trigger real dispatch. The mock exercise is explicitly labeled and live Groq requires verified credentials. Prototype — not connected to real emergency services. In a real emergency, call 999.

The central red SOS button opens the microphone workflow only. Stop the recording, consent to audio storage if you include it, and then review and submit separately. Expand additional details to find emergency categories. The existing /dispatch route opens the Responder Console.
