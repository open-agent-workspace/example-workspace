# Policies

- The canonical checkout must remain clean before an agent Run starts.
- Agent changes are isolated in a Git worktree and are never written directly
  to the human checkout.
- Inspect a Candidate before integrating it when demonstrating the lifecycle.
- Runtime state is local and disposable; source, context, and decisions remain
  reviewable Git files.

