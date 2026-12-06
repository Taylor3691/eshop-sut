"""Remove JWTs from Newman HTML before the report is shared or uploaded."""
import re
import sys
from pathlib import Path

if len(sys.argv) != 3:
    raise SystemExit("usage: sanitize_newman_html.py RAW_HTML PUBLIC_HTML")
source, target = map(Path, sys.argv[1:])
html = source.read_text(encoding="utf-8", errors="replace")
jwt_pattern = re.compile(r"eyJ[A-Za-z0-9_-]+\.eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+")
clean, count = jwt_pattern.subn("[REDACTED_JWT]", html)
if jwt_pattern.search(clean):
    raise SystemExit("JWT vẫn còn trong HTML")
target.parent.mkdir(parents=True, exist_ok=True)
target.write_text(clean, encoding="utf-8")
print(f"Redacted {count} JWTs in {target}")
