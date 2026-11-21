#!/bin/zsh
# Daily refresh: fetch -> looprail curation loop -> render -> commit.
# Run by launchd (see scripts/install-daily.sh) or by hand: ./scripts/daily.sh
#
# Safety: data is only committed when it validates. If a run leaves the data
# unparseable or inconsistent, the data files are restored from the last good
# commit so the next day's run starts clean instead of crashing.
set -u
cd "$(dirname "$0")/.."
export PATH="$HOME/.nvm/versions/node/v26.3.0/bin:$HOME/.local/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
mkdir -p logs
LOG="logs/$(date +%F).log"
{
  echo "=== $(date) preflight"
  if ! node scripts/validate.mjs; then
    echo "data invalid before run; restoring data/ from last commit"
    git checkout HEAD -- data/repos.yaml data/rejected.yaml data/candidates.yaml
    node scripts/validate.mjs || { echo "committed data is invalid too; aborting"; exit 1; }
  fi
  echo "=== $(date) fetch"
  node scripts/fetch.mjs --per-query 30 --max-per-category 3 || exit 1
  echo "=== $(date) curate (looprail)"
  looprail run --yes; rc=$?
  echo "looprail exit=$rc"
  echo "=== $(date) render"
  if node scripts/validate.mjs && node scripts/render.mjs && node scripts/render-html.mjs; then
    git add -A data README.md index.html .looprail/ledger.jsonl 2>/dev/null
    git commit -q -m "daily update $(date +%F) (looprail exit $rc)" && echo "committed" || echo "nothing to commit"
  else
    echo "data invalid after run; saving the bad files to logs/ and restoring from last commit"
    cp data/repos.yaml "logs/bad-repos-$(date +%F).yaml" 2>/dev/null
    git checkout HEAD -- data/repos.yaml data/rejected.yaml data/candidates.yaml
  fi
  echo "=== $(date) done"
} >> "$LOG" 2>&1
