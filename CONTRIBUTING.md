# Contribute to SELAMAT SOS

Open the private [repository](https://github.com/NehaKhann/selamat-sos) after accepting the collaborator invitation on your own account. Follow [access instructions](TEAM_ACCESS.md) and [Windows setup](START_HERE.md). Choose an issue or agree ownership with the team before editing shared areas.

```powershell
git clone https://github.com/NehaKhann/selamat-sos.git
cd selamat-sos
git switch main
git pull --ff-only origin main
git switch -c feature/short-task-name
```

Make one focused change and run the checks in [the developer prompt](docs/DEVELOPER_MASTER_ONBOARDING_PROMPT.md). Review `git status`, `git diff` and the staged diff. Stage only your intended paths. Keep personal credentials, environment files, SQLite, voice and logs out of Git.

```powershell
git fetch origin
git merge origin/main
git add -- path/to/changed-file
git diff --cached
git commit -m "Describe the verified change"
git push -u origin feature/short-task-name
```

Open a pull request into `main` on GitHub. Describe the change, test results, screenshots where relevant and outstanding limitations. Ask a teammate to review before merging. Resolve conflicts on your branch with the other author, then rerun affected checks. Never force-push shared branches or copy your local database to a teammate. The repository owner sends invitations manually through GitHub using repository Settings, Collaborators, Add people, then chooses the confirmed account and grants Write where shown.
