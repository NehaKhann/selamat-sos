# Start here

SELAMAT SOS is a fictional emergency communication demo. A caller submits a report and a demo dispatcher reviews it and changes its simulated status. In a real emergency in Malaysia, call 999.

## Install and clone

Use [Git for Windows](https://git-scm.com/download/win), [Node.js 24 and npm](https://nodejs.org/en/download), and [Python 3.12](https://www.python.org/downloads/) or [uv](https://docs.astral.sh/uv/getting-started/installation/). Chrome is recommended for the rehearsal. Wait for the repository owner to send the invitation manually through GitHub, then accept it using your own account.

```powershell
git clone https://github.com/NehaKhann/selamat-sos.git
cd selamat-sos
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\setup.ps1
```

If GitHub is unavailable, extract the backup ZIP into a fresh folder, then run setup from its root. The first install needs network access. The local demo can run offline after installation and build.

## Configure and start

Open `backend/.env` in your editor. Set your own `DEMO_DISPATCHER_PASSWORD` and keep `DEMO_DISPATCHER_USERNAME=dispatcher`, `MOCK_AI=true`, and the default SQLite URL. Leave the Groq key blank for the backup. The optional frontend API URL is in `frontend/.env`. Keep CORS set to the exact frontend URLs. Never send any credentials to teammates.

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\start.ps1
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\check.ps1
```

Open [Caller](http://127.0.0.1:5173/), [Dispatcher](http://127.0.0.1:5173/dispatch/authenticate) or [API docs](http://127.0.0.1:8000/docs). Verify health, sign in, submit the Mandarin fixture and confirm the same reference changes status on both screens. Use the production preview started by the script for the offline rehearsal. Follow the [operator guide](docs/DEMO_OPERATOR_GUIDE.md).

For live AI, use your own [Groq Console](https://console.groq.com/keys) key, configure GROQ_API_KEY and the approved model IDs in `backend/.env`, set MOCK_AI=false, then restart. Test one fictional text and audio request before switching the stage demo. Use the [cloud configuration guide](docs/DEPLOYMENT.md) for authorized Neon/Vercel/Render work.

## Stop or troubleshoot

Run `powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\stop.ps1`. It stops only tracked processes. If startup fails, check ignored `.team-local` logs, verify ports 8000 and 5173 are free, and rerun setup if migration or build files are missing. For recording/GPS permission denial, use text and fictional coordinates. [Team navigation](TEAM_README.md) · [Access](TEAM_ACCESS.md)

## Switch between live and mock

In the ignored backend/.env set MOCK_AI=false for live Groq with your own approved key. Restart using scripts/stop.ps1 and scripts/start.ps1 -NoBrowser, then run scripts/check.ps1. Submit a new fictional report and confirm the Live Groq label. Existing reports retain the label from their original processing. If the provider is unavailable, the original remains reviewable and the available transcript is retained. To restore the reliable Mandarin stage exercise, set MOCK_AI=true, restart and submit the fixture as a fresh report.
