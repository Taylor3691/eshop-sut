#!/usr/bin/env python3
"""Kiểm tra cấu trúc hw06/pool-<x>/03-testcases-ai.md sau phase `generate`.

Dùng: python3 .claude/skills/api-testgen/scripts/check_cases.py <pool>

ERROR (exit 1): số ca < 35, ID trùng, ID nhảy số, dòng ca sai số cột,
                thiếu nhóm bắt buộc, thiếu bảng traceability, traceability trỏ tới ID không tồn tại.
WARN:           hàng ma trận trong 02-matrix.md không xuất hiện trong traceability,
                ca không được hàng traceability nào trỏ tới.
"""
import re
import sys
from pathlib import Path

MIN_CASES = 35
CASE_COLUMNS = 12  # 10 cột theo prompt + Actual + Pass/Fail
GROUPS = ["Domain", "State", "Security", "Schema"]
MATRIX_ROW = re.compile(r"^\|\s*((?:DP|ST|SEC|SV|SC)-\d{2})\s*\|")


def cells(line):
    return [c.strip() for c in line.strip().strip("|").split("|")]


def main():
    if len(sys.argv) != 2 or sys.argv[1].lower() not in "abcd" or len(sys.argv[1]) != 1:
        sys.exit("Dùng: check_cases.py <a|b|c|d>")
    pool = sys.argv[1].lower()
    prefix = f"{pool.upper()}-AI-"
    root = Path(__file__).resolve().parents[4] / "hw06" / f"pool-{pool}"
    cases_file, matrix_file = root / "03-testcases-ai.md", root / "02-matrix.md"
    if not cases_file.exists():
        sys.exit(f"Không thấy {cases_file}")

    text = cases_file.read_text(encoding="utf-8")
    heads = list(re.finditer(r"^#+ .*traceability.*$", text, re.I | re.M))
    sep = bool(heads)
    head, trace = (text[:heads[-1].start()], text[heads[-1].start():]) if sep else (text, "")
    errors, warns = [], []
    if not sep:
        errors.append("Thiếu bảng traceability ở cuối file.")

    case_row = re.compile(rf"^\|\s*({re.escape(prefix)}\d{{3}})\s*\|")
    ids, groups_seen = [], set()
    for n, line in enumerate(head.splitlines(), 1):
        m = case_row.match(line)
        if not m:
            continue
        row = cells(line)
        ids.append(m.group(1))
        if len(row) != CASE_COLUMNS:
            errors.append(f"Dòng {n} ({m.group(1)}): {len(row)} cột, cần {CASE_COLUMNS}.")
        else:
            groups_seen.update(g for g in GROUPS if g.lower() in row[2].lower())

    uniq = sorted(set(ids))
    dups = sorted({i for i in ids if ids.count(i) > 1})
    if dups:
        errors.append(f"ID trùng: {', '.join(dups)}")
    if len(uniq) < MIN_CASES:
        errors.append(f"Chỉ có {len(uniq)} ca, cần ít nhất {MIN_CASES}.")
    expected = [f"{prefix}{k:03d}" for k in range(1, len(uniq) + 1)]
    if uniq != expected:
        missing = sorted(set(expected) - set(uniq))
        errors.append(f"ID không liên tục từ 001; thiếu: {', '.join(missing) or '(ID vượt dải)'}")
    for g in GROUPS:
        if g not in groups_seen:
            errors.append(f"Không có ca nào thuộc nhóm '{g}'.")

    traced_ids = set(re.findall(rf"{re.escape(prefix)}\d{{3}}", trace))
    ghost = sorted(traced_ids - set(uniq))
    if ghost:
        errors.append(f"Traceability trỏ tới ID không tồn tại: {', '.join(ghost)}")
    orphan = sorted(set(uniq) - traced_ids)
    if sep and orphan:
        warns.append(f"Ca không có trong traceability: {', '.join(orphan)}")

    if matrix_file.exists():
        rows = []
        for line in matrix_file.read_text(encoding="utf-8").splitlines():
            m = MATRIX_ROW.match(line)
            if m and m.group(1) not in rows:
                rows.append(m.group(1))
        traced_rows = set(re.findall(r"(?:DP|ST|SEC|SV|SC)-\d{2}", trace))
        untraced = [r for r in rows if r not in traced_rows]
        if untraced:
            warns.append("Hàng ma trận chưa có ca (kiểm tra có lý do không áp dụng không): "
                         + ", ".join(untraced))
    else:
        warns.append(f"Không thấy {matrix_file}, bỏ qua đối chiếu ma trận.")

    print(f"{cases_file.relative_to(root.parents[1])}: {len(uniq)} ca, nhóm: {sorted(groups_seen)}")
    for e in errors:
        print(f"ERROR  {e}")
    for w in warns:
        print(f"WARN   {w}")
    if not errors:
        print("OK     Cấu trúc hợp lệ.")
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
