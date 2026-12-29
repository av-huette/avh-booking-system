#!/usr/bin/env bash
# PostToolUse hook: after an edit of a Go file in backend/, format it with gofmt and run go vet on its package.
# Problems go back to the agent (exit code 2); other files, or a missing jq or go, are skipped silently.
set -u

command -v jq >/dev/null && command -v gofmt >/dev/null && command -v go >/dev/null || exit 0

file=$(jq -r '.tool_input.file_path // empty')
[[ "$file" == "${CLAUDE_PROJECT_DIR:-$PWD}/backend/"*.go && -f "$file" ]] || exit 0

if ! out=$(gofmt -w "$file" 2>&1); then
  printf 'gofmt failed on %s:\n%s\n' "$file" "$out" >&2
  exit 2
fi

if ! out=$(cd "$(dirname "$file")" && go vet -tags integration . 2>&1); then
  printf 'go vet reports problems in the package of %s:\n%s\n' "$file" "$out" >&2
  exit 2
fi
