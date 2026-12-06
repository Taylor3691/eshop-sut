"""Create a source-linked AI review proposal; never overwrite human review."""
from __future__ import annotations

import csv
import sys
from collections import Counter
from pathlib import Path

BASE = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(BASE / "cases"))
from build_cases import SPECS  # noqa: E402

HERE = Path(__file__).resolve().parent
HERE.mkdir(exist_ok=True)

def main():
    review_dir = BASE / "cases" / "human-review"
    review_dir.mkdir(parents=True, exist_ok=True)
    for letter, spec in SPECS.items():
        rows=[]
        counts=Counter()
        for n, case in zip(spec["numbers"], spec["cases"]):
            case_id=f"{spec['prefix']}-{n:03d}"
            level=case["oracle_level"]
            verdict="INCOMPLETE" if level in ("ASSUMPTION","UNKNOWN") else "VALID"
            counts[verdict]+=1
            if verdict=="VALID":
                reason=(f"Mục tiêu `{case['targets'][0]}` và kỳ vọng được nối với "
                        f"README {spec['fr']} / API spec {spec['api_section']}; "
                        "cần kiểm fixture và hậu điều kiện khi chạy.")
                fix="Giữ thiết kế; kiểm tra lại dữ liệu thực và điểm quan sát trước khi chấm."
            else:
                reason=(f"Kỳ vọng hiện phụ thuộc `{level}`: {case['expected']} "
                        "Đặc tả chưa đủ để chấm toàn bộ response/hành vi.")
                fix="Giữ case để khảo sát; lấy oracle chính thức hoặc chỉ chấm phần có nguồn."
            rows.append((case_id,level,verdict,reason,fix))
        p=HERE/f"AI-{letter}-review.md"
        lines=[f"# API-{letter} · Rà sơ bộ do AI đề xuất", "",
               f"Tổng {len(rows)} case: {counts['VALID']} VALID, {counts['INCOMPLETE']} INCOMPLETE, 0 INVALID theo lượt rà AI. "
               "Đây **chưa phải human review cuối**; sinh viên cần đọc từng case, gắn verdict và sửa khi cần.", "",
               "| Case | Oracle hiện tại | Verdict AI | Lý do | Sửa đề xuất |",
               "| --- | --- | --- | --- | --- |"]
        for case_id,level,verdict,reason,fix in rows:
            lines.append(f"| [{case_id}](../cases/{spec['folder']}/{case_id}.md) | {level} | {verdict} | {reason} | {fix} |")
        p.write_text("\n".join(lines)+"\n",encoding="utf-8")
        review_file=review_dir/f"API-{letter}-human-review.csv"
        columns=["TestCaseId","HumanReview","ReviewReason","CorrectedCaseId","ActualResult","EvidenceLink","BugId"]
        existing={}
        if review_file.exists():
            with review_file.open(encoding="utf-8-sig",newline="") as f:
                existing={r["TestCaseId"]:r for r in csv.DictReader(f)}
        with review_file.open("w",encoding="utf-8-sig",newline="") as f:
            w=csv.DictWriter(f,fieldnames=columns)
            w.writeheader()
            for case_id,*_ in rows:
                w.writerow(existing.get(case_id,{"TestCaseId":case_id}))
        print(letter,dict(counts))
    for letter,spec in SPECS.items():
        p=BASE/"cases"/f"AI-{letter}-human-extension.md"
        if not p.exists():
            p.write_text(f"# API-{letter} · Case do sinh viên tự bổ sung\n\n"
                "**Đã xác nhận: 0/5.** Các [case AI gợi ý](AI-supplement.md) không được tính vào đây cho tới khi sinh viên tự xem xét, sửa/viết lại, giải thích khoảng trống AI bỏ sót và xác nhận nguồn.\n\n"
                "| Ô | ID case tự viết | Lý do AI bỏ sót | Khác case AI gốc ở đâu | Sinh viên xác nhận |\n"
                "| --- | --- | --- | --- | --- |\n"+
                "\n".join(f"| {i} | — | — | — | — |" for i in range(1,6))+"\n",encoding="utf-8")

if __name__=="__main__":main()
