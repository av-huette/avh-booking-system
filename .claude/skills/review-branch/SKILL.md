---
name: review-branch
description: "Review the whole branch before it is pushed or a pull request is opened: every commit on its own, the checks, the conventions, and documentation that mentions the change. Use when the developer asks to review the branch or the commits before a push or PR. Reports findings only; never commits, rebases or pushes."
---

# review-branch

Carries out the branch review of `CONTRIBUTING.md`, "Pull requests".
The rules live in `CONTRIBUTING.md` ("Commits", "Pull requests") and in the `AGENTS.md` files; this skill holds the procedure.
It looks for consistency, convention and documentation problems; for bugs in the logic, suggest `/code-review` as well.

Argument: the base branch; default `v3/main`.
Read-only: never commit, amend, rebase, push, or change files of the branch.
Temporary worktrees are created outside the repository and removed at the end, also after a failure.

## Steps

1. **Scope.**
   - `git fetch origin`, then the commits `git log --format='%h %s' origin/<base>..HEAD` and the files `git diff --stat origin/<base>...HEAD`.
   - Uncommitted changes (`git status --short`): report them; the review covers the commits only.
   - Behind the base (`git merge-base --is-ancestor origin/<base> HEAD` fails): report it, since the checks then run on an outdated base.
2. **Every commit on its own** (`CONTRIBUTING.md`, "Commits").
   For each commit that changes `backend/`, oldest first: `git worktree add --detach <tmp> <hash>`, `make check-backend` in `<tmp>`, `git worktree remove --force <tmp>`.
   The frontend is checked only in step 3.
3. **The whole branch** at `HEAD`, in the working tree: `make check`; `make test-integration` if the branch changes `backend/internal/models`, `backend/internal/repo` or `backend/db/migrations` and Docker is available, else report it as skipped.
   Never run the integration tests against any other database.
4. **Conventions.**
   - The commits and their messages (`git log --format='%h%n%B' origin/<base>..HEAD`) against `CONTRIBUTING.md`, "Commits".
   - The diff against the root `AGENTS.md` and the `AGENTS.md` of every area it touches.
5. **Documentation that mentions the change.**
   Collect what the branch changes or removes: commands, `make` targets, file paths, function and type names, environment variables, message types, table names.
   Search for the old forms at `HEAD`: `git grep -n` over `*.md`, the `AGENTS.md` files, `docs/`, `backend/db/MIGRATIONS.md`, and code comments.
   Every hit that is no longer true is a finding.
6. **Report.**
   - Findings, most important first, each with the commit it belongs to (`<hash> <title>`), file and line, what is wrong, and the fix.
   - For each finding a suggested fixup, not run: `git commit --fixup=<hash>`, and at the end `GIT_SEQUENCE_EDITOR=: git rebase -i --autosquash origin/<base>`.
   - The checks that ran (per commit and on the branch) and the ones that were skipped, with the reason.
   - No findings: say so, and list what was checked.
