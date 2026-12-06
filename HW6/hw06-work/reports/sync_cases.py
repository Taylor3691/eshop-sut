"""Copy actual Newman status into generated Markdown case records."""
import json
import re
import csv
from pathlib import Path

root = Path(__file__).resolve().parents[1]
data = json.loads((root / "reports/newman/results.json").read_text(encoding="utf-8"))
groups = {
    "TC-REGISTER-002": "BUG-02",
    "TC-CART-002": "BUG-03", "TC-CART-004": "BUG-03",
    "TC-CART-011": "BUG-04",
    "TC-COUPON-008": "BUG-05", "TC-COUPON-009": "BUG-05", "TC-COUPON-010": "BUG-04, BUG-05",
}
for item in data["cases"]:
    cid = item["id"]
    folder = "register" if cid.startswith("TC-REGISTER") else "cart" if cid.startswith("TC-CART") else "coupon"
    p = root / "cases" / ("ai-supplement/" + folder if item.get("source") == "AI-supplement" else folder) / f"{cid}.md"
    original = p.read_bytes().decode("utf-8")
    s = original
    if item["status"] == "Fail" and cid not in groups:
        groups[cid] = "BUG-01" if folder == "register" else "BUG-06"
    s = re.sub(r"(\| Status gần nhất \| ).*?( \|)", rf"\g<1>{item['status']}\g<2>", s)
    run = "[Newman 06/12/2026](../../reports/newman/results.json)"
    s = re.sub(r"(\| Test run \| ).*?( \|)", lambda m: m.group(1) + run + m.group(2), s)
    bug = f"[{groups[cid]}](../../reports/bugs.md)" if cid in groups else "—"
    s = re.sub(r"(\| Related bugs \| ).*?( \|)", lambda m: m.group(1) + bug + m.group(2), s)
    if s != original:
        p.write_bytes(s.encode("utf-8"))
print(f"Synced {len(data['cases'])} case files")
by_id = {x['id']: x for x in data['cases']}
for api in 'ABC':
    p = root / 'cases' / 'human-review' / f'API-{api}-human-review.csv'
    with p.open(newline='', encoding='utf-8-sig') as f:
        reader=csv.DictReader(f)
        columns=reader.fieldnames
        rows=list(reader)
    changed=False
    rows=[row for row in rows if row['TestCaseId'] in by_id]
    for row in rows:
        x=by_id[row['TestCaseId']]
        before=dict(row)
        row['ActualResult']=x['status']
        row['EvidenceLink']='../../reports/newman/results.json' if x['status']!='Blocked' else ''
        row['BugId']=groups.get(x['id'],'')
        changed |= row!=before
    if changed or len(rows)!=len(list(csv.DictReader(p.open(encoding='utf-8-sig',newline='')))):
        with p.open('w',newline='',encoding='utf-8-sig') as f:
            writer=csv.DictWriter(f,fieldnames=columns)
            writer.writeheader();writer.writerows(rows)
