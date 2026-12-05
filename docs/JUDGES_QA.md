# Judges' questions

### 1. What problem is this?

Emergency callers may struggle to express location and circumstances across language or connectivity barriers.

### 2. Why Malaysia?

The prototype targets a multilingual Malaysian emergency scenario and directs real emergencies to 999.

### 3. Who benefits?

Potential users include residents, visitors, international students and people with communication difficulties.

### 4. What is the differentiator?

One flow keeps the caller's original report, reported location, bilingual draft, advisory reasoning and honest queue status together. WeatherGuard adds official area forecasts and warnings with provenance; applicability to the caller's location is not inferred.

### 5. What did you implement?

Caller, dispatcher, report persistence, simulation, optional GPS and recording, advice, offline retry, and MET-backed WeatherGuard source integration. Current v3 build/browser verification is pending.

### 6. Is the demo AI real?

The default stage example is a labeled mock. A configured live adapter exists and needs verified credentials.

### 7. Why Groq?

The selected provider can serve compatible chat and transcription APIs. The project configures models independently.

### 8. What does Whisper do?

The configured live transcription endpoint produces original-language text from a consented recording.

### 9. Which LLM?

The default chat candidate is openai/gpt-oss-20b. No live call was verified in the final rehearsal.

### 10. What languages?

Core caller UI has English, Bahasa Melayu, Mandarin and Tamil. Ancillary copy and native-speaker validation are incomplete.

### 11. How are translations handled?

The live chat adapter requests English and Bahasa Melayu summaries and translations. The exact Mandarin mock is fixed.

### 12. What is structured output?

Fields such as urgency, evidence and count are parsed and validated with Pydantic.

### 13. How do you detect hallucinations?

We check evidence excerpts and supporting numbers, preserve unknown fields and request human review. Free-form prose can still err.

### 14. What is hybrid urgency?

Rules can raise a suggestion based on text indicators. They cannot lower it.

### 15. Is urgency medical triage?

No. It is advisory and requires human review.

### 16. What is adaptive clarification?

It prioritizes missing details. A known location suppresses a location prompt, and constrained reports get at most one optional question.

### 17. How accurate is GPS?

The app displays the device estimate and does not claim exactness. Exercise coordinates are explicitly fictional.

### 18. What if GPS fails?

Manual entry and retry remain available.

### 19. What if recording fails?

Use text. Mock mode stores consented sample audio but does not transcribe it.

### 20. What is Survival Mode?

A text-first workflow with a UTF-8 payload under 1 KB for accepted reports.

### 21. What happens offline?

After explicit consent, a report is stored in IndexedDB as unsent. The open app retries once connected.

### 22. How do you avoid duplicates?

Retries reuse the same idempotency identifier, and SQLite or PostgreSQL enforces uniqueness.

### 23. Can it send while closed?

No guarantee. Reopen the app and retry if needed.

### 24. How do you protect caller cases?

The caller holds a generated possession token, and the server stores its hash.

### 25. How do dispatchers log in?

Argon2 verifies the configured password and the API checks an expiring JWT.

### 26. Where is audio stored?

Only consented fictional audio, capped at 2 MiB, is stored privately as database bytes.

### 27. What database?

SQLite was verified. The PostgreSQL path and Neon configuration were prepared but not exercised.

### 28. How do statuses update?

Authorized mutations write case events. Caller and dashboard poll periodically.

### 29. How would you scale?

Use a shared database, durable job worker, stronger account design and distributed rate limiting. Those are future work.

### 30. What if AI fails?

The original is persisted and the failure is shown. The operator may switch explicitly to mock for presentation.

### 31. What tests passed?

Prior results are documented in `TEST_RESULTS.md`; the current v3 changes have not yet been tested. npm and PyPI installs were blocked by DNS in the latest check. See `TEST_RESULTS_V3.md` and do not claim a current pass.

### 32. What about speed?

The three local rehearsals showed 75–93 ms to receipt. This is not hosted performance.

### 33. How do you compare with existing apps?

No comparative study was conducted. We can describe the implemented workflow and evidence.

### 34. Are you connected to 999?

No. The 999 link only opens the user's phone interface; the app never dispatches real services.

### 35. What about sustainability?

Explore stakeholder partnerships and hosting costs after validation. No business traction is claimed.

### 36. What comes next?

Verify live provider and hosting, conduct language and field reviews, and validate accessibility and operational safety.

### 37. What is the biggest limitation today?

The release evidence is local and mock-based. Translation, transcription and hosted persistence need separate verification.

## Final product positioning

**SELAMAT SOS — AI-Powered Emergency Communication Bridge**

**Every language. Every second. Every life matters.**
Breaking language and location barriers when every second matters.

Traditional translation translates what someone says. SELAMAT SOS extracts what a responder needs to know.

The Emergency Information Extraction Engine (EIEE) turns unstructured multilingual voice or text into structured, location-aware English and Bahasa Melayu information for human review. The primary track is **Inclusive Services & Language Accessibility**, with secondary relevance to **Climate Resilience & Circular Cities**. The anonymized Malaysian flood experience motivates the project, and the intake covers floods, fires, road accidents, medical emergencies, crime and other emergencies.

Attention flags support human interpretation and never trigger real dispatch. The mock exercise is explicitly labeled and live Groq requires verified credentials. Prototype — not connected to real emergency services. In a real emergency, call 999.

**Does red mean certified triage?** No. It means urgent human review based on advisory input. Evidence and reasons are shown. Standard review does not establish safety.
