# Complete product walkthrough narration and chapters

Duration 6:15. English narration uses Microsoft speech synthesis. The subtitle cues are synchronized to that narration. The Mandarin flagship sequence is labelled mock. Real application footage uses fictional data and browser emulation.

| Start | Chapter |
| --- | --- |
| 00:00:00 | Emergency communication, made clearer |
| 00:00:21 | Multilingual caller interface |
| 00:00:41 | Opt-in SOS microphone |
| 00:01:03 | Optional location and accuracy |
| 00:01:26 | Fictional Mandarin flood |
| 00:01:49 | Review before submission |
| 00:02:11 | Bilingual summaries and structured evidence |
| 00:02:34 | Authenticated Responder Console |
| 00:02:54 | Original message and traceability |
| 00:03:14 | Interactive case location |
| 00:03:36 | Simulated responder actions |
| 00:03:54 | Caller sees the simulated status |
| 00:04:09 | Optional adaptive clarification |
| 00:04:27 | Survival Mode |
| 00:04:47 | Queue while offline |
| 00:05:07 | Reconnect and get a receipt |
| 00:05:27 | Live Groq · fictional audio |
| 00:05:51 | Team SELAMAT |

## 00:00:00 — Emergency communication, made clearer

Picture a family trapped in a vehicle during a Malaysian flood. They know what is happening, but the phone is nearly flat and the person reviewing the report may speak another language.

That anonymized flood experience inspired SELAMAT SOS, an AI-powered emergency communication bridge.

## 00:00:21 — Multilingual caller interface

On the caller screen, choose English, Bahasa Melayu, Mandarin or Tamil. The language controls are visible near the top.

The caller can prepare a message in a language they are comfortable using. The prototype keeps the original wording for the person reviewing it.

## 00:00:41 — Opt-in SOS microphone

The red SOS microphone starts a recording after permission is granted. The timer and stop button show when the microphone is active.

Review or remove the audio before submitting. Storing the recording requires consent. Typing is also available if speaking is impractical.

## 00:01:03 — Optional location and accuracy

The caller can enter a general location or opt in to sharing device coordinates. Here Chrome supplies an emulated exercise position with an accuracy estimate of plus or minus twenty-five metres.

The accuracy describes the position estimate. The caller can remove the coordinates or use the manual field.

## 00:01:26 — Fictional Mandarin flood

The simulator opens a fictional Mandarin report. Three family members are trapped in a vehicle. The floodwater is rising, the phone shows two percent battery and the signal is weak.

The intake also accepts reports about fires, road accidents, medical incidents, crime and other emergencies.

## 00:01:49 — Review before submission

For this exercise we select the clearly identified fictional coordinates, then review the original message before submitting.

The caller confirms the fictional exercise and explicitly sends the report. The server issues a case reference. Keep that reference in view when switching to the responder side.

## 00:02:11 — Bilingual summaries and structured evidence

The Emergency Information Extraction Engine produces an English summary and a Bahasa Melayu summary when available.

This screen uses the labelled mock fixture. Separate structured fields carry information a reviewer can scan quickly, including the trapped count, rising water, weak signal and remaining battery.

## 00:02:34 — Authenticated Responder Console

An authorized demo responder signs in and selects the same reference from the incoming queue.

The card suggests urgent human review. Local indicators such as entrapment or rising water may raise the attention flag. A person reviews the facts and decides what to do.

## 00:02:54 — Original message and traceability

Open Evidence excerpts to see the original words underneath an extracted value. The original Mandarin report remains available in the case.

Fields can be unknown. The interface distinguishes information supplied by the caller from information extracted by the system.

## 00:03:14 — Interactive case location

Open the map marker to check the case reference and location. The marker in this walkthrough uses fictional training coordinates.

If location is unavailable, the responder can read any manual location the caller supplied. Coordinates require a caller, device or exercise source.

## 00:03:36 — Simulated responder actions

The responder acknowledges the report, then uses the separate Simulate dispatch control.

These actions update the demo case only. They do not place a call, allocate a vehicle or contact an emergency service.

## 00:03:54 — Caller sees the simulated status

Back on the caller screen, the same case now shows the simulated dispatch status.

The browser checks for updates automatically so the caller can see the responder's actions on the original reference.

## 00:04:09 — Optional adaptive clarification

Here a different fictional report has a location but no people count. The app asks how many people are affected, if known.

The caller can skip the question. Clarification helps a human reviewer understand what is still uncertain.

## 00:04:27 — Survival Mode

Survival Mode keeps a report short and text based. Use it when the phone has little battery or the connection is unreliable.

The caller can consent to storing the draft on this device for retry. The interface separates that consent from sending the report.

## 00:04:47 — Queue while offline

We disconnect the browser and send the exercise report. It stays visibly queued on this device and unsent, even after reloading.

A queued message is not an acknowledgement from the server. Once the connection returns, the open app can retry it.

## 00:05:07 — Reconnect and get a receipt

On reconnect the queued report reaches the demo server and gets a reference, which also appears in the responder queue.

The retry reuses the same submission identifier. The server uses that identifier to avoid recording duplicate cases for the same submission.

## 00:05:27 — Live Groq · fictional audio

For this separate check the microphone receives a synthesized fictional recording. The Original-language transcript panel displays what the live Whisper model transcribed.

Live Groq also returned bilingual summaries. Free-tier provider requests can be rate limited, so we recommend the labelled mock fixture for the stage demonstration.

## 00:05:51 — Team SELAMAT

SELAMAT SOS is a local prototype with human oversight. Physical handset testing, accessibility review, multilingual quality review and hosted operation remain future work.

Prototype — not connected to real emergency services. In a real emergency, call 999.
