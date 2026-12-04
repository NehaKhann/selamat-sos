# Team handover

**Private GitHub repository:** https://github.com/NehaKhann/selamat-sos. The owner confirmed the GitHub account `NehaKhann`. Teammates accept a collaborator invitation on their own account. [Access instructions](TEAM_ACCESS.md)

## Start, rehearse and stop

Clone the repository or extract `SELAMAT-SOS-HACKATHON-RELEASE.zip`. See [Start here](START_HERE.md) for Windows prerequisites and exact commands for setup, startup, check, seeding and shutdown. Set your own dispatcher password in `backend/.env`. Local SQLite and `MOCK_AI=true` are the competition backup. The [caller](http://127.0.0.1:5173/), [dispatcher login](http://127.0.0.1:5173/dispatch/login), [health](http://127.0.0.1:8000/api/health) and [Swagger documentation](http://127.0.0.1:8000/docs) are loopback URLs available after startup.

Run the [Mandarin and offline demo](docs/DEMO_OPERATOR_GUIDE.md). If live Groq is configured and verified by the team, use only fictional text and audio. The mock fixture is labeled and can be rehearsed without internet after installing dependencies. Read the [failure playbook](docs/PRESENTATION_DAY_GUIDE.md) and use the [role-based navigation](TEAM_README.md).

## Evidence and limits

The [release report](FINAL_RELEASE_REPORT.md) records SQLite, frontend/backend checks, browser acceptance, the three mock rehearsals and measured timings. Hosted Groq text/audio, Neon, cloud deployment and Docker execution remain separate verification tasks. Native handset sharing and full accessibility remain unverified. No charges or public deployment were authorized.

## Presentation checklist

- [ ] Each teammate accepts the private invitation and tests access.
- [ ] Demo operator rehearses on the actual presentation laptop using personal demo credentials.
- [ ] Confirm rollback to SQLite mock mode and locate the backup ZIP.
- [ ] Keep credentials local. Test the verified offline workflow and screen sharing.
- [ ] Present only verified claims. For a real emergency in Malaysia, call 999.
