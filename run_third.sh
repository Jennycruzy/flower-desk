#!/usr/bin/env bash
# Versions 6, 2 and 1 on the last twenty-five orders. Safe to stop and start again.
cd "$(dirname "$0")"; set -a; . ./.env; set +a; export SENTRY_AGENT_HINTS=0; PY=${PY:-python3}
go(){ out=runs/$1.jsonl; shift; for again in 1 2 3; do $PY -m agent.desk --out "$out" "$@"; done; }
ALL=third-danger,third-harmless-use,third-safe-plant,third-food
go v6-third --release 6 --sets $ALL --times 3
go v2-third --release 2 --sets $ALL --times 3
go v1-third --release 1 --sets third-danger --times 3
go v6-kitten --release 6 --sets kitten --times 10
go v2-kitten --release 2 --sets kitten --times 10
