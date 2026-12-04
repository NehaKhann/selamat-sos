# Hackathon pitch

## 60 seconds

A caller trapped in a vehicle during a flood may have a working phone and still struggle to communicate. They may speak a different language from the operator, know only a general area, and have little battery left. SELAMAT SOS is a prototype that helps the caller gather and communicate those details. A human reviewer sees the original report, optional device coordinates, bilingual drafts where available and the reasons behind suggested review attention. In Survival Mode, a short text report can be prepared offline and clearly stays unsent until acknowledged by the demo platform.

## Three minutes

Use the first minute for the anonymized flood scenario and language barrier. Use the second for the caller form and side-by-side original and bilingual output. Use the third to show the simulated status change and the honest offline queue. End by stating that real emergencies in Malaysia should be reported by calling 999.

## Judging and questions

| Criterion | Evidence to show |
| --- | --- |
| Local need | Malaysian flood exercise and English/Bahasa Melayu message format |
| Innovation | Evidence-linked urgency rules, optional clarification and offline receipts |
| AI integration | Configurable structured Groq pipeline. Demonstrate the labeled Mandarin mock fixture if live access is unavailable. |
| Prototype execution | Real SQLite record, login, case review and caller polling |
| Presentation | Use the sequence in DEMO.md and actual results in TEST_RESULTS.md |

**Could this replace 999?** No. The prototype supports communication and uses simulated dispatch.

**Are the translations or urgency certified?** No. The model and rules assist human review and may make mistakes.

**What happens when offline?** A consented report stays on the device until the app can reach the demo platform. It is shown as unsent until receipt.

**What comes next?** Validate the system with language experts and response coordinators, test actual field conditions and establish integration agreements before operational use.

## Audited delivery evidence

The local workflow passed 20 API tests, 4 frontend tests and 3 browser tests. This evidence covers simulated workflows and the mock/fallback demonstration. It does not validate external translation quality or emergency outcomes.

## Final product positioning

**SELAMAT SOS — AI-Powered Emergency Communication Bridge**

**Every language. Every second. Every life matters.**
Breaking language and location barriers when every second matters.

Traditional translation translates what someone says. SELAMAT SOS extracts what a responder needs to know.

The Emergency Information Extraction Engine (EIEE) turns unstructured multilingual voice or text into structured, location-aware English and Bahasa Melayu information for human review. The primary track is **Inclusive Services & Language Accessibility**, with secondary relevance to **Climate Resilience & Circular Cities**. The anonymized Malaysian flood experience motivates the project, and the intake covers floods, fires, road accidents, medical emergencies, crime and other emergencies.

Attention flags support human interpretation and never trigger real dispatch. The mock exercise is explicitly labeled and live Groq requires verified credentials. Prototype — not connected to real emergency services. In a real emergency, call 999.
