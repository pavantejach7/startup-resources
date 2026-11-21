#!/bin/zsh
# Installs (or reinstalls) a launchd agent that runs scripts/weekly.sh every Saturday at 10:00.
# Uninstall: launchctl bootout gui/$(id -u)/com.startup-growth-repos.weekly && rm ~/Library/LaunchAgents/com.startup-growth-repos.weekly.plist
set -eu
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
LABEL=com.startup-growth-repos.weekly
PLIST="$HOME/Library/LaunchAgents/$LABEL.plist"
mkdir -p "$HOME/Library/LaunchAgents" "$ROOT/logs"
cat > "$PLIST" <<PL
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key><string>$LABEL</string>
  <key>ProgramArguments</key>
  <array><string>/bin/zsh</string><string>$ROOT/scripts/weekly.sh</string></array>
  <key>WorkingDirectory</key><string>$ROOT</string>
  <key>StartCalendarInterval</key>
  <dict><key>Weekday</key><integer>6</integer><key>Hour</key><integer>10</integer><key>Minute</key><integer>0</integer></dict>
  <key>StandardOutPath</key><string>$ROOT/logs/launchd.out.log</string>
  <key>StandardErrorPath</key><string>$ROOT/logs/launchd.err.log</string>
</dict>
</plist>
PL
launchctl bootout "gui/$(id -u)/$LABEL" 2>/dev/null || true
launchctl bootstrap "gui/$(id -u)" "$PLIST"
echo "installed $LABEL -> runs $ROOT/scripts/weekly.sh every Saturday at 10:00"
echo "run now:   launchctl kickstart -k gui/$(id -u)/$LABEL"
