# Presentation-day operating manual

**Before:** Clone or extract the ZIP; complete [setup](../START_HERE.md). Test both local services, account login, fictional seed, screen sharing, microphone and GPS permissions. Load the production preview online once for its offline shell. If using live Groq, verify the configured account, models, text, audio and quota. Rehearse the local backup regardless.

**During:** Follow the [timed operator guide](DEMO_OPERATOR_GUIDE.md), including the exact [Mandarin input](QUICK_START.md). Point to the original, both language drafts, structured claims, triggered rule excerpts and location uncertainty. Acknowledge and simulate dispatch. Show the status change, then the unsent and reconnected queues. Call the AI genuine only if the UI reports live Groq and the request completed.

| Failure | Recovery |
| --- | --- |
| Groq timeout, 429 or invalid output | Preserve the received case. Set MOCK_AI=true, restart and submit the exact fixture. Explain the switch. |
| Internet or map tiles unavailable | Run local SQLite with installed dependencies. Show reported coordinates and accuracy text if tiles fail. |
| GPS or microphone denied | Use the fictional training coordinate button and text. |
| Backend or migration fails | Run check.ps1, inspect .team-local logs, and run setup against your dedicated SQLite file. Do not reset somebody else's database. |
| Frontend or port conflict | Stop tracked services, free the conflicting port using its own application, rebuild via setup and locate the correct preview URL. |
| Dispatcher sign-in fails | Verify backend/.env username/password and restart. Wait out a brief rate limit after repeated failed attempts. |
| Hosted backend cold start | Warm health before screen sharing. Switch to local backup if unavailable. |

For a shortened backup, run seed-demo.ps1 and open the Mandarin case in the dashboard. Explain that this record was seeded, demonstrate a simulated transition, and show the labeled [caller capture](release-screenshots/05-bilingual-confirmation.png) if time is short. Never place a test 999 call.
