# Presenter guide

**30 seconds.** SELAMAT SOS helps a fictional caller communicate during an emergency when language, location or battery is a barrier. The caller submits what they know and a demo dispatcher reviews original information, optional map location and advisory analysis. The exercise shows a simulated status update.

**60 seconds.** Imagine being trapped in a vehicle during a flood. You know the general area, your battery is low, and you cannot easily explain your situation. SELAMAT SOS collects the original message and device-reported location with an accuracy estimate. The configured AI pathway can produce bilingual drafts and structured information for human review. A deterministic rule explains why urgency was raised. When disconnected, the consented Survival Mode queue stays labeled unsent until the demo platform acknowledges it.

## Three-minute script and slide notes

- **0:00–0:30, slides 1–3.** Introduce the Malaysia prototype and the fictional flood situation. Explain why communication gaps matter to residents and visitors.
- **0:30–1:00, slide 4.** Trace caller, report, dispatcher, simulated review, caller update. Explain that GPS is an estimate.
- **1:00–1:35, slide 5.** Show original text and bilingual drafts. Groq is the service, Whisper is speech-to-text, and structured output means named, validated fields. Say that local mock output is a fixture and that rules can raise an advisory suggestion.
- **1:35–2:00, slide 6.** Explain optional questions and the compact, unsent queue. No real dispatch or automatic contact occurs.
- **2:00–2:45, slide 7.** Hand off using “Please open the caller and dispatcher views now.” Highlight the case reference and the caller's status after the simulated action.
- **2:45–3:00, slide 8.** Close with “The prototype helps people communicate what they know while keeping uncertainty visible for a human reviewer. For a real emergency in Malaysia, call 999.”

Do not claim clinical triage validation, guaranteed rescue, verified live Groq, guaranteed GPS, message delivery while offline, native-language accuracy or public deployment. [Slide visuals](PRESENTATION_CONTENT.md) · [Feature explanations](TEAM_TECHNICAL_GUIDE.md)

## Final product positioning

**SELAMAT SOS — AI-Powered Emergency Communication Bridge**

**Every language. Every second. Every life matters.**
Breaking language and location barriers when every second matters.

Traditional translation translates what someone says. SELAMAT SOS extracts what a responder needs to know.

The Emergency Information Extraction Engine (EIEE) turns unstructured multilingual voice or text into structured, location-aware English and Bahasa Melayu information for human review. The primary track is **Inclusive Services & Language Accessibility**, with secondary relevance to **Climate Resilience & Circular Cities**. The anonymized Malaysian flood experience motivates the project, and the intake covers floods, fires, road accidents, medical emergencies, crime and other emergencies.

Attention flags support human interpretation and never trigger real dispatch. The mock exercise is explicitly labeled and live Groq requires verified credentials. Prototype — not connected to real emergency services. In a real emergency, call 999.

Suggested transition: “The engine extracts structured information a human can review. The red flag tells the responder what to read sooner and shows why.” The microphone button neither calls nor submits.
