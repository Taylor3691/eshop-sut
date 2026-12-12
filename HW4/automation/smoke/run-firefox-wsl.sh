#!/usr/bin/env bash
set -euo pipefail

project_dir=$(cd "$(dirname "$0")/../.." && pwd)
runtime="${HW04_WSL_RUNTIME:-$HOME/.local/share/hw04-s02}"
if [[ -z "${STUDENT_ID:-}" ]]; then
  IFS= read -r STUDENT_ID
  STUDENT_ID=${STUDENT_ID//$'\r'/}
fi
if [[ ! "$STUDENT_ID" =~ ^[0-9]{8}$ ]]; then
  printf 'Cần đặt STUDENT_ID gồm 8 chữ số trước khi khởi động SUT.\n' >&2
  exit 1
fi
export STUDENT_ID
export PATH="$runtime/node-v22.20.0-linux-x64/bin:$PATH"
export PLAYWRIGHT_BROWSERS_PATH="$runtime/playwright-browsers"
export LD_LIBRARY_PATH="$runtime/system-libs/usr/lib/x86_64-linux-gnu${LD_LIBRARY_PATH:+:$LD_LIBRARY_PATH}"

for url in http://localhost:3000/api/products http://localhost:5173/ http://localhost:5174/; do
  if curl -fsS --max-time 2 "$url" >/dev/null 2>&1; then
    printf 'Dừng dịch vụ đang dùng %s trong WSL trước khi chạy.\n' "$url" >&2
    exit 1
  fi
done

mkdir -p "$project_dir/reports/local/s02"
evidence_dir=$(mktemp -d "$project_dir/reports/local/s02/firefox-wsl-$(date -u +%Y%m%dT%H%M%SZ).XXXXXX")
export PLAYWRIGHT_HTML_OUTPUT_DIR="$evidence_dir/html"

pids=()
finish() {
  local result=$?
  kill "${pids[@]}" 2>/dev/null || true
  wait "${pids[@]}" 2>/dev/null || true
  printf '%s\n' "$result" > "$evidence_dir/exit-code.txt"
  printf 'Thư mục bằng chứng: %s\n' "$evidence_dir"
}
trap finish EXIT
(cd "$runtime/sut/backend" && exec node server.js) > "$evidence_dir/backend.log" 2>&1 & pids+=("$!")
(cd "$runtime/sut/frontend-web" && exec node node_modules/vite/bin/vite.js --host localhost --port 5173 --strictPort) > "$evidence_dir/frontend-web.log" 2>&1 & pids+=("$!")
(cd "$runtime/sut/frontend-admin" && exec node node_modules/vite/bin/vite.js --host localhost --port 5174 --strictPort) > "$evidence_dir/frontend-admin.log" 2>&1 & pids+=("$!")

for url in http://localhost:3000/api/products http://localhost:5173/ http://localhost:5174/; do
  for attempt in {1..30}; do
    for pid in "${pids[@]}"; do
      if ! kill -0 "$pid" 2>/dev/null; then
        printf 'Dịch vụ SUT đã dừng trước khi sẵn sàng. Kiểm tra log khởi động.\n' >&2
        exit 1
      fi
    done
    if curl -fsS --max-time 2 "$url" >/dev/null 2>&1; then break; fi
    sleep 1
  done
  curl -fsS --max-time 2 "$url" >/dev/null
done

cd "$project_dir"
node node_modules/@playwright/test/cli.js test automation/smoke/environment.spec.js --project=firefox 2>&1 | tee "$evidence_dir/smoke.log"
