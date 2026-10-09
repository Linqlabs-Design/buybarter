#!/bin/bash
# Rebuild and (re)start the production server on :3040 for the gate. Leaves :3000 (another session's dev server) alone.
cd "$(dirname "$0")/.." || exit 1
pid=$(lsof -tiTCP:3040 -sTCP:LISTEN); [ -n "$pid" ] && kill $pid && sleep 1
npx next build > /tmp/bb-build.log 2>&1 || { tail -30 /tmp/bb-build.log; exit 1; }
grep -E "Compiled|Route|error" /tmp/bb-build.log | head -3
nohup npx next start -p 3040 > /tmp/bb-3040.log 2>&1 &
for i in $(seq 1 30); do curl -sf -o /dev/null http://localhost:3040/ && echo "up on :3040" && exit 0; sleep 0.5; done
echo "server did not come up"; tail -20 /tmp/bb-3040.log; exit 1
