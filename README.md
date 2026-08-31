# Agentic Workspace CLI dogfood fixture

This directory is a tiny, self-contained workspace for exercising the
reference CLI. It has one source file, one command-backed fake agent, and a
workspace manifest that is already wired to the `coder` profile.

The fixture must have an initial commit before the CLI can create a base
snapshot and a per-Run worktree. From this directory, run:

```sh
cd /home/cmwen/dev/agent-workspace/example-workspace
git branch -M main
git config user.name "Workspace Example"
git config user.email "workspace-example@example.invalid"
git add .
git commit -m "Create example workspace fixture"
git status --short
```

The final `git status --short` should print nothing. The CLI is one directory
up in `reference-implmentation`; no package install is needed for the fixture:

```sh
node ../reference-implmentation/bin/ws.js status
node ../reference-implmentation/bin/ws.js repo list
```

Run the fake agent without integrating its Candidate automatically:

```sh
node ../reference-implmentation/bin/ws.js run coder "Add a greeting for the dogfood run" --no-integrate
node ../reference-implmentation/bin/ws.js runs
node ../reference-implmentation/bin/ws.js status
```

The Run output identifies its Candidate and isolated worktree. Inspect that
worktree (or use `ws inspect <run-id>`) to see the change while the canonical
`src/message.txt` remains unchanged. Integrate the Candidate through the CLI
when ready:

```sh
node ../reference-implmentation/bin/ws.js integrate <candidate-id>
```

For the shortest end-to-end path, let the CLI integrate after the fake agent
finishes:

```sh
node ../reference-implmentation/bin/ws.js run coder "Append a second greeting"
git log --oneline --decorate -3
```

The profile command is an argv array (`node`, `fake-agent.mjs`), and the fake
agent reads `WS_PROMPT`/`WS_WORKTREE`. There is no shell interpolation or
network dependency involved.

