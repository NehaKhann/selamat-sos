# Security and limitations

- Only fictional reports are accepted. Submission requires explicit consent. GPS and microphone requests follow a user action. Audio retrieval and case mutations require a valid demo dispatcher JWT.
- Caller access requires a browser-generated 256-bit possession token. The server stores a hash and accepts the token in the authorization header. URLs contain a case UUID. Dispatcher passwords are Argon2 hashed and JWTs expire. Browser session storage holds tokens until the session ends.
- Requests are bounded, input is validated, the API has no-store responses and cross-origin requests require a configured origin. In-memory rate limits are per process and are intended for local/demo use.
- AI receives untrusted report data inside JSON, with instructions to preserve uncertainty. Evidence excerpts must occur in the original text or transcript. Translation and urgency are advisory.
- Offline queueing requires additional consent and stores fictional text and its access token in IndexedDB. Entries expire after 24 hours when the queue is inspected, and the user can delete an entry. The service worker caches the shell and assets only.
- Expired fictional rows are removed at startup or via the authenticated DELETE /api/demo/expired call. Other records are excluded from the deletion query.
- Weather requests contain no report text, caller token or case identifier. Incident correlation requires dispatcher authentication. The server cache stores provider responses and retrieval times and marks expired results stale.
- Photo uploads require case-token or dispatcher authentication and explicit consent. Size and decoded format are checked; originals stay private in the database. Dispatcher-only display derivatives are re-encoded without EXIF, and `PHOTO_RETENTION_HOURS` defaults to 24. Expiry cleanup runs at backend startup; case deletion cascades to photos. This demo accepts fictional reports only.
- Weather context is advisory and does not control simulated dispatch or establish that a location is safe. For a real emergency in Malaysia, call 999.
- Caller WeatherGuard requests only public forecast and warning feeds; no report text, case ID, GPS, or caller token is sent to those provider endpoints. The manual forecast-area choice is stored in browser local storage. Official warning geography is not matched, and no location safety conclusion is made.

This demo has a single dispatcher identity and no per-case assignment authorization, token revocation service, external durable job queue or distributed rate limiter. Use a dedicated database and explicit HTTPS origins. A process stopped while analysis is pending can leave a pending row. Client-side translations and urgency rules require domain review.

## Audit refinements

Configuration validation suppresses input values. A matching replay or authorized caller read can recover a pending job; the atomic claim limits duplicate provider work. Redis or another distributed limiter, durable worker execution and native-device assessment remain outside the verified local scope.
