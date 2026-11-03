#!/bin/zsh
# Installs (or reinstalls) a launchd agent that runs scripts/daily.sh every day at 07:00.
# Uninstall: launchctl bootout gui/$(id -u)/com.startup-growth-repos.daily && rm ~/Library/LaunchAgents/com.startup-growth-repos.daily.plist
set -eu
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
LABEL=com.startup-growth-repos.daily
PLIST="$HOME/Library/LaunchAgents/$LABEL.plist"
mkdir -p "$HOME/Library/LaunchAgents" "$ROOT/logs"
cat > "$PLIST" <<PL
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key><string>$LABEL</string>
  <key>ProgramArguments</key>
  <array><string>/bin/zsh</string><string>$ROOT/scripts/daily.sh</string></array>
  <key>WorkingDirectory</key><string>$ROOT</string>
  <key>StartCalendarInterval</key>
  <dict><key>Hour</key><integer>7</integer><key>Minute</key><integer>0</integer></dict>
  <key>StandardOutPath</key><string>$ROOT/logs/launchd.out.log</string>
  <key>StandardErrorPath</key><string>$ROOT/logs/launchd.err.log</string>
</dict>
</plist>
PL
launchctl bootout "gui/$(id -u)/$LABEL" 2>/dev/null || true
launchctl bootstrap "gui/$(id -u)" "$PLIST"
echo "installed $LABEL -> runs $ROOT/scripts/daily.sh daily at 07:00"
echo "run now:   launchctl kickstart -k gui/$(id -u)/$LABEL"
