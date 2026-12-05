# Stage quick reference

- Private repository: https://github.com/NehaKhann/selamat-sos.
- From repository root, run `powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\setup.ps1`.
- In `backend/.env` set your own dispatcher password and `MOCK_AI=true`. SQLite is the backup.
- Run `powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\start.ps1`. Enter a fictional report at the [caller form](http://127.0.0.1:5173/) and open [dispatcher login](http://127.0.0.1:5173/dispatch/authenticate).
- Mandarin input: 救命！我们一家三口被困在车里，洪水正在上涨。我的手机只剩下百分之二的电，信号很弱。
- Review and submit → show matching case → acknowledge → simulate dispatch → show caller update. Switch to Survival Mode and demonstrate queued, unsent, then reconnected delivery.
- Live mode requires your own key, verified model access and `MOCK_AI=false`. On errors return to mock, restart, use the fictional scenario, then show coordinates if tiles fail.
- Stop with `powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\stop.ps1`.
