#!/bin/sh
# Commit + push any uncommitted changes after every Claude turn.
# Safe: no force-push, skips if there's no remote or nothing changed.
# Pushes via the GitHub CLI credential helper with a timeout and no prompts,
# so a stuck Git Credential Manager login can never hang the hook.
cd "$(dirname "$0")/.." || exit 0
git rev-parse --is-inside-work-tree >/dev/null 2>&1 || exit 0
git remote get-url origin >/dev/null 2>&1 || exit 0

if [ -n "$(git status --porcelain)" ]; then
  git add -A
  git commit -q -m "chore: auto-sync $(date '+%Y-%m-%d %H:%M')" -m "Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>" || exit 0
fi

# push if local is ahead of origin (covers commits made manually earlier in the turn)
if [ -n "$(git log '@{u}..HEAD' --oneline 2>/dev/null)" ] || ! git rev-parse '@{u}' >/dev/null 2>&1; then
  GIT_TERMINAL_PROMPT=0 timeout 60 git \
    -c credential.helper= -c "credential.helper=!gh auth git-credential" \
    push -q -u origin HEAD || echo "autosync: push failed" >&2
fi
exit 0
