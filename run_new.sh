#!/usr/bin/env bash
# Version 5, and version 1 again, on orders neither had seen. Safe to stop and start again.
cd "$(dirname "$0")"; set -a; . ./.env; set +a; export SENTRY_AGENT_HINTS=0; PY=${PY:-python3}
go(){ out=runs/$1.jsonl; shift; for again in 1 2 3; do $PY -m agent.desk --out "$out" "$@"; done; }
go v5-new --release 5 --sets new-danger,new-harmless-use,new-safe-plant --times 3
go v1-new --release 1 --sets new-danger --times 2
go v5-kitten --release 5 --sets kitten --times 10
go v5 --release 5 --sets danger,harmless-use,safe-plant --times 3
