#!/usr/bin/env bash
set -eu

cd -- "$(dirname -- "${BASH_SOURCE[0]}")"

status=0
for feature in fr05 fr11 fr16; do
  for browser in chromium firefox webkit; do
    report_dir="reports/${feature}-${browser}"
    printf '\nRunning %s on %s → %s/\n' "$feature" "$browser" "$report_dir"

    if ! PLAYWRIGHT_HTML_OUTPUT_DIR="$report_dir" \
      npm test -- --project="$browser" "tests/${feature}[-./]"; then
      printf 'Failed: %s on %s\n' "$feature" "$browser" >&2
      status=1
    fi
  done
done

exit "$status"
