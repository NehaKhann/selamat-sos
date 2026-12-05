# Team handover

**Private GitHub repository:** https://github.com/NehaKhann/selamat-sos. The owner confirmed the GitHub account `NehaKhann`. The repository owner sends collaborator invitations manually through GitHub. Teammates accept on their own accounts. [Access instructions](TEAM_ACCESS.md)

## Start, rehearse and stop

Clone the repository or extract `SELAMAT-SOS-HACKATHON-RELEASE.zip`. See [Start here](START_HERE.md) for Windows prerequisites and exact commands for setup, startup, check, seeding and shutdown. Set your own dispatcher password in `backend/.env`. Local SQLite and `MOCK_AI=true` are the competition backup. The [caller](http://127.0.0.1:5173/), [dispatcher login](http://127.0.0.1:5173/dispatch/authenticate), [health](http://127.0.0.1:8000/api/health) and [Swagger documentation](http://127.0.0.1:8000/docs) are loopback URLs available after startup.

Run the [Mandarin and offline demo](docs/DEMO_OPERATOR_GUIDE.md). If live Groq is configured and verified by the team, use only fictional text and audio. The mock fixture is labeled and can be rehearsed without internet after installing dependencies. Read the [failure playbook](docs/PRESENTATION_DAY_GUIDE.md) and use the [role-based navigation](TEAM_README.md).

## Evidence and limits

The [release report](FINAL_RELEASE_REPORT.md) records SQLite, frontend/backend checks, browser acceptance, the three mock rehearsals and measured timings. Hosted Groq text/audio, Neon, cloud deployment and Docker execution remain separate verification tasks. Native handset sharing and full accessibility remain unverified. No charges or public deployment were authorized.

The executable handover checkpoint is `52e44a7a5c4fdc14303b73346c7156b10d763b4e`. A fresh local Git clone installed both dependency sets, migrated a new SQLite database, seeded six fictional cases, started both services through the scripts, and passed the complete Chrome caller-to-dispatcher rehearsal. The stop script closed only its two tracked processes. Another local run passed 21 backend tests, 4 frontend tests and all 4 Chrome cases. The clean install reported a moderate [i18next advisory](https://github.com/advisories/GHSA-6jcc-5g8w-32mx). It remains pinned for this release, and the production security status is unverified.

The release tag is `v1.0.4-hackathon`. Use `git rev-parse v1.0.4-hackathon^{commit}` to resolve the tagged commit including this handover record. The local backup is `SELAMAT-SOS-HACKATHON-RELEASE.zip` in the project root. It is generated from tracked source and excluded from Git. See the repository Actions tab for remote CI runs. Windows automation was exercised. POSIX startup scripts and Docker execution are deferred.

## Presentation checklist

- [ ] Each teammate accepts the private invitation and tests access.
- [ ] Demo operator rehearses on the actual presentation laptop using personal demo credentials.
- [ ] Confirm rollback to SQLite mock mode and locate the backup ZIP.
- [ ] Keep credentials local. Test the verified offline workflow and screen sharing.
- [ ] Present only verified claims. For a real emergency in Malaysia, call 999.

## Final product positioning

**SELAMAT SOS — AI-Powered Emergency Communication Bridge**

**Every language. Every second. Every life matters.**
Breaking language and location barriers when every second matters.

Traditional translation translates what someone says. SELAMAT SOS extracts what a responder needs to know.

The Emergency Information Extraction Engine (EIEE) turns unstructured multilingual voice or text into structured, location-aware English and Bahasa Melayu information for human review. The primary track is **Inclusive Services & Language Accessibility**, with secondary relevance to **Climate Resilience & Circular Cities**. The anonymized Malaysian flood experience motivates the project, and the intake covers floods, fires, road accidents, medical emergencies, crime and other emergencies.

Attention flags support human interpretation and never trigger real dispatch. The mock exercise is explicitly labeled and live Groq requires verified credentials. Prototype — not connected to real emergency services. In a real emergency, call 999.

## Final independent checklist

The separate remote checkout passed clean installation and the full local Chrome suite after pinning SQLAlchemy. Follow [Start here](START_HERE.md) with your own demo password and see the [final report](FINAL_RELEASE_REPORT.md). Accept the private repository invitation on your own GitHub account or extract the backup onto your own machine.

## Zero-context packages

Download the presentation pack or source backup from the [private release](https://github.com/NehaKhann/selamat-sos/releases/tag/v1.0.4-hackathon). Both are also generated in the owner's local project root. These archives do not include credentials. Read the [role prompts and handover hub](TEAM_README.md).
