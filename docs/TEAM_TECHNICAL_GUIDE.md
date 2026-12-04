# Technical guide

```mermaid
flowchart LR
 A[Caller and consent controls] --> B[FastAPI validation]
 A --> Q[IndexedDB unsent queue]
 Q --> B
 B --> C[SQLite or PostgreSQL]
 C --> D[Mock, local rules, or configured Groq]
 D --> C
 E[Authenticated dispatcher] <--> B
 B --> F[Private caller polling]
```

| Feature | Explanation and source |
| --- | --- |
| React interface and GPS | The browser renders localized forms and asks for location on an explicit action. It keeps the returned accuracy and timestamp. See [caller](../frontend/src/caller.tsx), [recorder](../frontend/src/recorder.tsx) and [i18n](../frontend/src/i18n.ts). |
| FastAPI, database and auth | The API validates requests, saves original data before processing, stores a caller-token hash, and authenticates dispatchers with Argon2 and expiring JWT. See [API](../backend/app/main.py), [schemas](../backend/app/schemas.py) and [models](../backend/app/models.py). |
| Groq and Whisper | Live mode sends consented voice to the configured transcription model, then sends source text or transcript to the chat model for structured bilingual output. The adapter validates the return shape and matches evidence to original excerpts. Mock mode uses a labeled fixture; local rules keep unknowns. See [intelligence](../backend/app/intelligence.py). |
| Urgency and clarification | Explicit language patterns can raise advisory urgency. Questions target missing context, suppress repeated location requests when GPS exists, and can be skipped. See [intelligence](../backend/app/intelligence.py). |
| Dispatcher and maps | UI polls the protected queue and displays reported coordinates in Leaflet. Audited simulated transitions update the caller on its next poll. See [dispatcher](../frontend/src/dispatcher.tsx) and [map](../frontend/src/map.tsx). |
| Survival and retry | Text payload is byte-limited. Explicit consent allows IndexedDB storage and reconnect retries with the same idempotency key. The service worker caches the application shell. See [queue](../frontend/src/queue.ts) and [service worker](../frontend/public/sw.js). |
| Deployment | Vite serves the static frontend; FastAPI runs migrations against configured database. See [deployment](DEPLOYMENT.md), [config](../backend/app/config.py) and [security](SECURITY.md). |

Judges may ask whether an emergency service receives the report, whether GPS proves a position, or whether offline means delivered. The answer to each is no. The reviewer sees a simulated receipt, reported coordinates with uncertainty, and a clearly unsent local queue. [More judge questions](JUDGES_QA.md)
