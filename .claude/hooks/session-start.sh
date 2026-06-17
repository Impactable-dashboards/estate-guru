#!/bin/bash
# Strategy Room — SessionStart hook (synchronous).
#   (1) Best-effort, idempotent PDF text-extraction tooling (remote sandbox only;
#       never touches a local machine). Failure never blocks the session.
#   (2) ALWAYS inject the build-contract gates + a repo-state read-out, so a client
#       room session runs the gated client-room-pipeline instead of free-writing a
#       shallow room.
set -uo pipefail

PROJ="${CLAUDE_PROJECT_DIR:-$(pwd)}"

# --- (1) PDF tooling — only in the ephemeral remote sandbox -------------------
if [ "${CLAUDE_CODE_REMOTE:-}" = "true" ]; then
  if ! command -v pdftotext >/dev/null 2>&1; then
    timeout 120 apt-get install -y poppler-utils >/dev/null 2>&1 || true
  fi
  if ! python3 -c "import pdfminer" >/dev/null 2>&1; then
    timeout 120 python3 -m pip install --quiet pdfminer.six cffi >/dev/null 2>&1 || true
  fi
fi

pdftotext_ok=no; command -v pdftotext >/dev/null 2>&1 && pdftotext_ok=yes
pdfminer_ok=no;  python3 -c "import pdfminer" >/dev/null 2>&1 && pdfminer_ok=yes

# --- (2) Repo-state read-out --------------------------------------------------
ctx=absent;    [ -f "$PROJ/_context/CLIENT_CONTEXT.md" ] && ctx=present
ledger=absent; [ -f "$PROJ/_context/BUILD_LEDGER.md" ]   && ledger=present

MSG="STRATEGY ROOM — BUILD CONTRACT (enforced; do not free-write a room).
Any client room build or refresh runs through the client-room-pipeline skill, gated IN ORDER:
Gate 0 map the Drive + preflight connectors + pull & persist data -> Gate 1 read & status-map the
foundation -> Gate 2 grab-or-build gaps by RUNNING their skills -> Gate 3 run every applicable
diagnostic skill IN FULL -> Gate 4 surface outputs + Strategist Brief -> Gate 5 build the room from
real outputs. No shallow runs; reconcile every number to source; the BUILD_LEDGER is the proof of work.
Repo state: _context/CLIENT_CONTEXT.md=${ctx}; _context/BUILD_LEDGER.md=${ledger}.
- Client build intended and CLIENT_CONTEXT absent -> Gate 0 not started: map the Drive first.
- BUILD_LEDGER absent -> copy _context/BUILD_LEDGER.template.md to _context/BUILD_LEDGER.md and fill it as you pass gates.
PDF tooling: pdftotext=${pdftotext_ok}, pdfminer=${pdfminer_ok} (if 'no' and you must parse a PDF, install on demand)."

# --- Emit additionalContext as JSON ------------------------------------------
if command -v jq >/dev/null 2>&1; then
  jq -nc --arg m "$MSG" '{hookSpecificOutput:{hookEventName:"SessionStart",additionalContext:$m}}'
else
  MSG="$MSG" python3 -c 'import json,os;print(json.dumps({"hookSpecificOutput":{"hookEventName":"SessionStart","additionalContext":os.environ["MSG"]}}))'
fi
