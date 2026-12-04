# Architecture

React/Vite caller and dispatcher interfaces use a FastAPI JSON/multipart API. SQLAlchemy persists demo cases and events in SQLite locally or PostgreSQL. The API stages receipt before AI processing. Caller access uses a possession token and dispatchers use authenticated, expiring JWTs.

## Audit refinements

The API atomically claims pending analysis before invoking the provider. A valid caller read or matching idempotent replay can recover an unclaimed pending record. Provider failures retain the report. Liveness checks the migrated cases table. The browser uses bounded HTTP requests and can retry temporary service errors using the original consented idempotency key.
