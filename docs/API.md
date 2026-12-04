# API

Interactive documentation is available at http://127.0.0.1:8000/docs. All case data is fictional. Requests and responses are JSON except audio upload/download.

| Endpoint | Access and behavior |
| --- | --- |
| GET /api/health | Public database liveness and configured AI mode |
| POST /api/reports | Caller bearer token and a UUIDv4 idempotency key. For audio, send multipart fields report (JSON text) and audio. 201 is a new receipt and 200 is a matching retry. |
| GET /api/reports/{id}/status | Same private caller bearer token |
| POST /api/auth/login | Argon2-verified username/password, returns an expiring dispatcher JWT |
| GET /api/auth/me | Dispatcher identity |
| GET /api/cases and GET /api/cases/{id} | Authenticated queue and detail |
| PATCH /api/cases/{id} | Authenticated simulated status, notes or agency change with revision |
| GET /api/cases/{id}/events and /audio | Authenticated audit timeline or recording |
| GET /api/dashboard/summary | Authenticated database-derived summary |
| GET /api/demo/scenarios | Public fictional catalog |
| POST /api/demo/simulate/{scenario} | Authenticated fixture injection |
| DELETE /api/demo/expired | Authenticated cleanup restricted to expired demo rows |
| DELETE /api/demo/cases?confirm=reset-fictional-cases | Authenticated reset of fictional rows only, with explicit confirmation |

A caller receipt can show pending analysis. Poll status to read the result. A 409 means an idempotency mismatch or stale review revision. The queue uses three-second polling.

## Audit behavior

GET /api/health checks the migrated cases table. Pending jobs can be recovered on a valid caller status read or a matching idempotent replay. The worker claims a pending row before provider execution and preserves the original report if processing fails.
