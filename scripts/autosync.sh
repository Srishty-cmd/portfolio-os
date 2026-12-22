#!/bin/sh
# Commit + push any uncommitted changes. Safe: no force-push, skips if no remote/changes.
cd "$(dirname "$0")/.." || exit 0
git rev-parse --is-inside-work-tree >/dev/null 2>&1 || exit 0
git remote get-url origin >/dev/null 2>&1 || exit 0
[ -z "$(git status --porcelain)" ] && exit 0
git add -A
git commit -q -m "chore: auto-sync $(date '+%Y-%m-%d %H:%M')" -m "Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>" || exit 0
git push -q origin HEAD || echo "autosync: push failed" >&2
exit 0
