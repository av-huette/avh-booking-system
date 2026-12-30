# 0007. Frontend linting and formatting

- Status: Accepted
- Date: 2026-12-30

## Context

The frontend had no linter and no formatter.
Indentation was split about evenly between 2 and 4 spaces, style came up in reviews, and nothing caught common mistakes before a review.
The backend already runs `gofmt`, `go vet` and `golangci-lint` in its checks.
A large part of the frontend code is in Vue templates, so a linter has to understand them.

## Decision

- ESLint checks the frontend code, with the Vue "essential" and the TypeScript "recommended" rules.
- Prettier formats it: 2 spaces, single quotes, semicolons, a line width of 100.
  Markdown files are not formatted, because they keep one sentence per line.
- Both run in `make lint-frontend`, which is part of `make check-frontend` and so runs in CI.
- `no-explicit-any` is a warning, not an error, until the WebSocket messages are typed.
- `no-unsafe-declaration-merging` is off, because domain types are an interface and a class of the same name.
- The code was reformatted once in a commit of its own, which is listed in `.git-blame-ignore-revs`.

## Considered options

- **ESLint and Prettier:** the established tools for Vue, both check Vue templates.
  Chosen.
- **Oxlint:** much faster, but doesn't check Vue templates, where a good part of the problems were.
  Not chosen.
- **Biome (linter and formatter in one):** its Vue support is still experimental.
  Not chosen.

## Consequences

- Style no longer needs to be discussed in reviews; `npm run format` fixes it.
- Branches that were open during the reformat get conflicts; they are resolved by formatting the branch's side with `npm run format`.
- The pull request with the reformat commit is merged with a merge commit, not squashed or rebased, so the commit listed in `.git-blame-ignore-revs` keeps its hash.
- Prettier is pinned to an exact version, because a new version can change the formatting and fail the check.
- Once the uses of `any` are replaced, `no-explicit-any` becomes an error.
