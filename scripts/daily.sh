#!/bin/zsh
# Daily refresh: fetch -> looprail curation loop -> render -> commit.
# Run by launchd (see scripts/install-daily.sh) or by hand: ./scripts/daily.sh
set -u
cd "$(dirname "$0")/.."
export PATH="$HOME/.nvm/versions/node/v26.3.0/bin:$HOME/.local/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
mkdir -p logs
LOG="logs/$(date +%F).log"
{
  echo "=== $(date) fetch"
  node scripts/fetch.mjs --per-query 30 --max-per-category 8 || exit 1
  echo "=== $(date) curate (looprail)"
  looprail run --yes; rc=$?
  echo "looprail exit=$rc"
  echo "=== $(date) render"
  node scripts/validate.mjs && node scripts/render.mjs && node scripts/render-html.mjs
  if git rev-parse --git-dir >/dev/null 2>&1; then
    git add -A data README.md index.html .looprail/ledger.jsonl 2>/dev/null
    git commit -q -m "daily update $(date +%F) (looprail exit $rc)" && echo "committed" || echo "nothing to commit"
  fi
  echo "=== $(date) done"
} >> "$LOG" 2>&1
