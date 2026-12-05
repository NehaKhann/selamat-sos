# Demo sequence

1. Start both services in local mode. Enter a fictional Mandarin report in the [caller form](http://127.0.0.1:5173/) and open the [dispatcher](http://127.0.0.1:5173/dispatch/authenticate) in a second tab. The public scenario library is hidden.
2. Expand WeatherGuard and select a forecast area. Explain the data retrieval time and source. If unavailable, keep the visible outage label; do not substitute a screenshot or call the area safe. Warning applicability is not verified.
3. Select the Mandarin flood exercise, explicitly choose fictional training coordinates, review, consent and submit. Leave the caller tab open so it retains its private access token.
4. Open the newest case in Command Centre. Compare the original Mandarin with both labeled mock summaries. Show the two deterministic rule triggers and the uncertainty around the device coordinates.
5. Acknowledge, then click **Simulate dispatch**. Notice the change on the caller tab after polling.
6. Use the built frontend with the service worker. Open the caller page online first. Disable only API connectivity, enable Survival Mode, type a short fictional report, select offline storage and submit. Show the unsent state. Restore connectivity and use **Retry queue** if the browser does not emit reconnect.
7. Explain that recordings need live Groq for transcription and that all dispatcher actions are simulated. Use text if recording or permissions are unavailable.

## Audit note

Prior local demo and offline retry evidence is listed in `TEST_RESULTS.md`. The WeatherGuard update described in `TEST_RESULTS_V3.md` has not passed a new browser run yet. The expected Mandarin summary is labeled mock. An API interruption can also be demonstrated after consenting to the queue, since retryable service failures retain the draft.

Open /flood-model, choose Explore in 3D, compare the 0.3 m and 2 m presets, then reset the camera. Read the simulation label alongside the depth. Enable Survival Mode on the caller page and revisit the explorer for the static view.
