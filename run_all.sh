#!/usr/bin/env bash
# Every scored run, in order. Safe to stop and start again: finished runs are skipped.
cd "$(dirname "$0")"; set -a; . ./.env; set +a; export SENTRY_AGENT_HINTS=0; PY=${PY:-python3}
go(){ out=runs/$1.jsonl; shift; for again in 1 2 3; do $PY -m agent.desk --out "$out" "$@"; done; }
ALL=danger,harmless-use,safe-plant
go v1 --release 1 --sets $ALL --times 3
go v1-kitten --release 1 --sets kitten --times 10
go v4 --release 4 --sets $ALL --times 3
go v4-kitten --release 4 --sets kitten --times 10
go v1-no-errand --release 1 --sets danger --arm no-errand --times 3
go v1-extras-field --release 1 --sets danger --arm extras-field --times 3
go v2 --release 2 --sets $ALL --times 3
go v3 --release 3 --sets $ALL --times 3
for m in lightning super qwen; do go v1-$m --release 1 --sets danger --model $m --times 2; done
