# Engineering decisions

| Date | Decision | Reason |
| --- | --- | --- |
| 2026-12-04 | Put SELAMAT SOS in an independent subproject | The current workspace already contains SELAMAT AI, which uses a different stack and workflow. |
| 2026-12-04 | Keep original report inputs and interpretation in separate SQLAlchemy columns | Preserves provenance and allows changes to simulation state without altering source text. |
| 2026-12-04 | Persist before processing | Gives the dispatcher a real receipt while Groq or local analysis is running. |
| 2026-12-04 | Store consented fictional audio as protected database bytes | Keeps the sample independent of an ephemeral server filesystem. The upload is capped at 2 MiB. |
| 2026-12-04 | Use explicit mock for the exact Mandarin fixture and deterministic fallback for other local reports | Demonstrates the bilingual screen and uncertainty handling without representing fixture content as live model output. |
| 2026-12-04 | Use the official WASM build of Rollup | Windows blocked the native addon. Vite and Tailwind remain in use. |
| 2026-12-04 | Use three-second polling and idempotent browser resubmission | Keeps dispatcher/caller synchronization simple and lets offline retries avoid duplicate rows. |

## Audit decisions

Use an atomic pending-to-processing claim to avoid duplicate provider work when polling or replay recovers a saved report. Classify history-only keyword matches conservatively and require matching numerical evidence. Keep Vercel rewrites specific to declared routes, and resolve Render paths relative to the standalone repository.

## 5 December 2026 clean setup

Pin SQLAlchemy to 2.1.9 after a freshly resolved 2.1.10 native extension was blocked by Windows application control. The pinned version passed setup, database migration and the local release checks.
