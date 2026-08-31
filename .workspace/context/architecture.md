# Example workspace architecture

This fixture contains one primary Git repository and one `coder` Agent Profile.
The CLI should give the profile read access to workspace context while giving it
one isolated worktree for mutation.

The fake agent edits only `src/message.txt`. Its process receives the objective
through `WS_PROMPT`, which makes the fixture deterministic and safe to run in
tests or a local demo.

