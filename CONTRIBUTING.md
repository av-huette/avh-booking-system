# Contributing to AVHBS

Thanks for helping with the AVH Booking System.
This guide describes how changes get from an idea to the main branch.
It applies to everyone, whether you write the code yourself or with a coding agent.

## Before you start

- Report bugs and ask questions in [GitHub Issues](https://github.com/av-huette/avh-booking-system/issues), as described in "Issues" below.
- For the development setup, see the quick start in the [README](README.md).
- Documentation, code comments, commit messages and pull requests are written in English.

## Issues

- Open an issue with one of the templates: **Bug** (something behaves differently than it is meant to), **Feature** (new behavior, or a change to how something is meant to work) or **Task** (work that changes no behavior, such as refactoring, cleanup or tooling).
  The template sets the issue type; the type, not a label, says what kind of work an issue is.
- Write in English, and use the terms from the [glossary](docs/glossary.md).
  German terms are fine where they are the official name, e.g. a DATEV `Buchungsstapel`, with a short English explanation.
- A bug's title describes the symptom ("Editing a product group always edits ID 0"); a feature's or task's title is in imperative mood, like a commit title.
  Titles need no prefix such as "Bug:", because the type and the labels say that.
- Labels say where an issue belongs, its state and its origin:

| Label | Use for |
|---|---|
| `backend`, `frontend`, `docs`, `infra` | The area the work touches; `infra` is CI, Docker and deployment. A message change gets both `backend` and `frontend`. |
| `database` | A schema change or a migration, which can't be undone. |
| `security` | A security weakness, once it is safe to discuss in public. |
| `on hold` | Work that waits for something; a comment says what. |
| `question` | A question, not a request for work. |
| `from feedback` | Imported from the in-app feedback form. |
| `duplicate` | Closed as a duplicate of another issue. |
| `dependencies` | Set by Dependabot. |

- Whoever opens an issue gives it its labels and a milestone; an issue opened by someone else is triaged by a code owner.
  The milestone is the release the issue is meant for (e.g. `3.0.0`, the first production release of version 3), or `3.x` for version 3 when no release is decided yet; an issue without a milestone hasn't been triaged.
- Every open issue is on the [project board](https://github.com/orgs/av-huette/projects/2), in one of these columns:

| Status | Meaning | Set |
|---|---|---|
| Backlog | Reported, not yet clear enough to start | automatically, when an issue is opened or reopened |
| Ready | Clear enough to start: a bug can be reproduced, a feature or task has acceptance criteria | by hand, after triage |
| In Progress | Someone is working on it | by hand, by whoever starts it |
| In Review | A pull request names the issue | automatically |
| Done | Completed | automatically, when the issue is closed; moving the card to Done also closes the issue |

- Whoever starts an issue assigns themselves and moves it to In Progress.
- A goal that needs several pull requests gets one sub-issue per pull request, one level deep.
- A pull request names its issue with `Closes #123`.
  Until version 3 is merged into `master`, GitHub doesn't close issues for pull requests into `v3/main`, so whoever merges moves the issue's card to Done, which closes it.
- An issue that won't be done is closed as "not planned", with a one-line reason; a duplicate is closed as "duplicate", with a link to the original.

## Branches

- Start from `v3/main`, the development branch of version 3.
- Name the branch `v3/<area>/<topic>` for work on one side (e.g. `v3/backend/monetary-values`), or `v3/<topic>` when it spans backend and frontend.
- For work on an issue, the topic may start with its number, e.g. `v3/backend/165-no-rows-error`.
- Topics are lowercase kebab-case, a short noun phrase, without suffixes such as `_2` or `-bkp`.
- The `v3/` prefix applies while version 3 is in development; it changes once version 3 is merged into `master`.

## Commits

- Keep commits small and focused: one independent change per commit, and every commit builds.
- Write a title of under 50 characters in imperative mood ("Add code owners", not "Added code owners"), followed by a description of one or two sentences that says what changed and why.
  Like the Markdown files, the description has one sentence per line and is not wrapped otherwise.
- The commit message records what changed; lasting knowledge belongs in the documentation (see [`docs/README.md`](docs/README.md)).
- Dependabot's pull requests keep their generated titles, even when they break these rules.

## Checks

Before opening a pull request, run the checks of every area you changed and say in the pull request which ran and which you had to skip.
`make check` at the repository root runs the checks of both areas; `make test-integration` runs the database tests (needs Docker).
Details are in the `AGENTS.md` of each area:

- Backend: [`backend/AGENTS.md`](backend/AGENTS.md), section "Checks".
- Frontend: [`frontend/AGENTS.md`](frontend/AGENTS.md), section "Checks".

On every pull request to `v3/main`, GitHub Actions runs the same checks (`make check-backend`, `make test-integration`, `make check-frontend`), plus `go mod tidy -diff`, `govulncheck`, a Docker image build, a lint of the workflows and the Dependabot configuration, CodeQL and a dependency review (`.github/workflows/`).
Jobs for areas a pull request doesn't touch are skipped.
A failing check blocks the merge, except CodeQL, whose findings show on the pull request and in the Security tab.

Dependabot proposes weekly dependency updates as pull requests to `v3/main` (`.github/dependabot.yml`); they go through the same checks and review.
A weekly vulnerability scan runs `govulncheck` and `npm audit` on `v3/main` and reports in the Actions tab, so newly published vulnerabilities show without a pull request.

## Pull requests

- One logical change per pull request, usually a few commits.
- Before opening it, review the whole branch: are the commits consistent, are the conventions followed, and is documentation that mentions the change still correct?
  In Claude Code, the skill `review-branch` runs this review.
- The description gives a short summary and a test plan: how a reviewer can check that the change works.
  For a point-of-sale system that usually means walking through booking, payment and order views, not only tests.
  The pull request template (`.github/pull_request_template.md`) gives the structure and a checklist of the areas a change can affect.
- Every pull request is reviewed by one of the code owners (see [`.github/CODEOWNERS`](.github/CODEOWNERS)).

## AI-assisted contributions

Coding agents are welcome.
They follow the [`AGENTS.md`](AGENTS.md) files, which also forbid them to commit or push.

- A human reviews every AI-generated change, commits it, and is responsible for it like for any other change.
- Crediting the agent with a `Co-Authored-By` trailer in the commit message is optional.

## Code conventions and documentation

- The conventions for the code, the commands and where new code goes are in [`backend/AGENTS.md`](backend/AGENTS.md) and [`frontend/AGENTS.md`](frontend/AGENTS.md).
  Despite the name, they are written for developers and agents alike.
- Where each kind of information belongs (README, documentation, decision records, comments) is in [`docs/README.md`](docs/README.md).
- Markdown files are written with one sentence per line and no other line breaks inside a paragraph.
  A change then touches only the sentences it changes, which keeps diffs readable.
- A decision that shapes how the code is written and is hard to reverse gets an architecture decision record, see [`docs/adr/README.md`](docs/adr/README.md).

## License

AVHBS is licensed under the [GNU Affero General Public License v3.0 or later](LICENSE).
By contributing, you agree that your contributions are licensed under the same terms.
