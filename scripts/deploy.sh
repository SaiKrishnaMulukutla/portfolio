#!/usr/bin/env bash
# Deploy this project to Vercel via the REST API (no CLI needed).
#   VERCEL_TOKEN=xxx ./scripts/deploy.sh
# Optional: VERCEL_CACERT=/path/to/ca.pem (for networks with SSL inspection).
set -euo pipefail

: "${VERCEL_TOKEN:?set VERCEL_TOKEN}"
API="https://api.vercel.com"
PROJECT="${VERCEL_PROJECT:-portfolio}"
CA_ARG=()
[ -n "${VERCEL_CACERT:-}" ] && [ -f "${VERCEL_CACERT}" ] && CA_ARG=(--cacert "$VERCEL_CACERT")

cd "$(dirname "$0")/.."

echo "→ uploading files"
arr=""
for p in $(git ls-files --cached --others --exclude-standard | grep -v '^legacy/'); do
  sha=$(shasum "$p" | awk '{print $1}')
  size=$(stat -f%z "$p" 2>/dev/null || stat -c%s "$p")
  curl -s "${CA_ARG[@]}" -o /dev/null -X POST "$API/v2/files" \
    -H "Authorization: Bearer $VERCEL_TOKEN" \
    -H "x-vercel-digest: $sha" \
    -H "Content-Type: application/octet-stream" \
    --data-binary @"$p"
  arr="$arr{\"file\":\"$p\",\"sha\":\"$sha\",\"size\":$size},"
done
arr="[${arr%,}]"

echo "→ creating production deployment"
body=$(python3 - "$arr" "$PROJECT" <<'PY'
import json, sys
print(json.dumps({
  "name": sys.argv[2],
  "files": json.loads(sys.argv[1]),
  "projectSettings": {"framework": "nextjs"},
  "target": "production",
}))
PY
)
resp=$(curl -s "${CA_ARG[@]}" -X POST "$API/v13/deployments" \
  -H "Authorization: Bearer $VERCEL_TOKEN" -H "Content-Type: application/json" -d "$body")
ID=$(echo "$resp" | python3 -c "import sys,json;print(json.load(sys.stdin).get('id',''))" 2>/dev/null || true)
[ -z "$ID" ] && { echo "no deploy id; raw:"; echo "$resp" | head -c 600; exit 1; }
echo "  id $ID"

echo "→ building"
for _ in $(seq 1 80); do
  s=$(curl -s "${CA_ARG[@]}" -H "Authorization: Bearer $VERCEL_TOKEN" "$API/v13/deployments/$ID")
  st=$(echo "$s" | grep -oE '"readyState":"[A-Z]+"' | head -1 | cut -d'"' -f4)
  echo "  $st"
  case "$st" in
    READY) echo "$s" | grep -oE '"alias":\[[^]]*\]' | head -1; echo "✓ live"; exit 0;;
    ERROR|CANCELED) echo "✗ build $st"; exit 1;;
  esac
  sleep 6
done
echo "timed out waiting for build"; exit 1
