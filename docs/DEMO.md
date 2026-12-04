# Demo sequence

1. Start both services in local mode. Open the [Mandarin scenario library](http://127.0.0.1:5173/demo) and the [dispatcher](http://127.0.0.1:5173/dispatch/login) in a second tab.
2. Select the Mandarin flood exercise, explicitly choose fictional training coordinates, review, consent and submit. Leave the caller tab open so it retains its private access token.
3. Open the newest case in Command Centre. Compare the original Mandarin with both labeled mock summaries. Show the two deterministic rule triggers and the uncertainty around the device coordinates.
4. Acknowledge, then click **Simulate dispatch**. Notice the change on the caller tab after polling.
5. Use the built frontend with the service worker. Open the caller page online first. Disable only API connectivity, enable Survival Mode, type a short fictional report, select offline storage and submit. Show the unsent state. Restore connectivity and use **Retry queue** if the browser does not emit reconnect.
6. Explain that recordings need live Groq for transcription and that all dispatcher actions are simulated. Use text if recording or permissions are unavailable.

## Audit note

The local demo and offline retry were rerun in Chrome. The expected Mandarin summary is labeled mock. An API interruption can also be demonstrated after consenting to the queue, since retryable service failures retain the draft.
