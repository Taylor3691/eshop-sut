"""Populate the Pool-A sheet from one or more Newman JSON reports."""

import argparse
from collections import Counter, defaultdict
import json
from pathlib import Path
import re

from openpyxl import Workbook, load_workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter


CASE_ID = re.compile(r"^(A-(?:AI|HUM)-\d{3})\b")
DATA_CASE = re.compile(r"^(A-(?:AI|HUM)-\d{3}#\d+)\b")


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"))


def requests(folder):
    for item in folder.get("item", []):
        if "request" in item:
            yield item
        else:
            yield from requests(item)


def make_workbook(final_cases):
    book = Workbook()
    sheet = book.active
    sheet.title = "Pool-A"
    sheet.append(["ID", "Audit", "Nhóm", "Nguồn & Nhãn cuối", "Precondition",
                  "Method/Path", "Headers", "Query/Body", "Expected status",
                  "Expected cuối", "Cách xác nhận", "Vì sao AI bỏ sót",
                  "Actual Result", "Pass/Fail"])
    for line in final_cases.read_text(encoding="utf-8").splitlines():
        if not line.startswith("| A-"):
            continue
        fields = [field.strip().replace("\\|", "|")
                  for field in re.split(r"(?<!\\)\s+\|", line[1:-1])]
        if len(fields) == 12 and fields[0].startswith("A-AI-"):
            sheet.append([fields[0], fields[1], "", *fields[2:10], ""])
        elif len(fields) == 14 and fields[0].startswith("A-HUM-"):
            sheet.append([fields[0], "", fields[1], f"{fields[2]} {fields[3]}",
                          *fields[4:12]])
    if sheet.max_row == 1:
        raise ValueError(f"No case rows found in {final_cases}")
    sheet.freeze_panes = "B2"
    sheet.auto_filter.ref = f"A1:N{sheet.max_row}"
    widths = (15, 24, 17, 32, 36, 28, 23, 38, 23, 46, 45, 34, 58, 19)
    for column, width in enumerate(widths, start=1):
        sheet.column_dimensions[get_column_letter(column)].width = width
    for cell in sheet[1]:
        cell.font = Font(color="FFFFFF", bold=True)
        cell.fill = PatternFill("solid", fgColor="173557")
        cell.alignment = Alignment(vertical="center", wrap_text=True)
    for row in sheet.iter_rows(min_row=2):
        for cell in row:
            cell.alignment = Alignment(vertical="top", wrap_text=True)
        sheet.row_dimensions[row[0].row].height = 64
    return book


def summarize(execution):
    response = execution.get("response") or {}
    if not response:
        return "No HTTP response"
    content_type = next((h["value"].split(";")[0] for h in response.get("header", [])
                         if h["key"].lower() == "content-type"), "")
    stream = response.get("stream", {})
    raw = bytes(stream.get("data", [])) if isinstance(stream, dict) else b""
    try:
        body = json.loads(raw)
    except (ValueError, UnicodeDecodeError):
        body = None
    details = [f"HTTP {response['code']}", content_type, f"{response['responseTime']} ms"]
    if isinstance(body, list):
        ids = [item["id"] for item in body if isinstance(item, dict) and "id" in item]
        details.append(f"{len(body)} items, IDs {ids}")
    return ", ".join(part for part in details if part)


def collect_results(reports):
    results = defaultdict(lambda: defaultdict(list))
    for report in reports:
        run = read_json(report)["run"]
        errors = defaultdict(list)
        for failure in run.get("failures", []):
            error = failure["error"]
            if error.get("name") != "AssertionError":
                cursor = failure.get("cursor", {})
                errors[cursor.get("httpRequestId")].append(error["message"])
        for execution in run["executions"]:
            name = execution["item"]["name"]
            assertions = execution.get("assertions", [])
            match = CASE_ID.match(name)
            key = name
            if not match and name.startswith("DATA —"):
                data_keys = {data_match[1] for assertion in assertions
                             if (data_match := DATA_CASE.match(assertion["assertion"]))}
                if len(data_keys) == 1:
                    key = data_keys.pop()
                    match = CASE_ID.match(key)
            if not match:
                continue
            failures = [a["assertion"] for a in assertions if a.get("error")]
            cursor = execution.get("cursor", {})
            failures.extend(errors.get(cursor.get("httpRequestId"), []))
            results[match[1]][key].append((summarize(execution), assertions, failures))
    return results


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("reports", type=Path, nargs="+")
    parser.add_argument("--workbook", type=Path, default=Path("HW06_TestCases.xlsx"))
    parser.add_argument("--spec", type=Path, default=Path("hw06/pool-a/05-testcases-final.md"))
    parser.add_argument("--collection", type=Path,
                        default=Path("postman/EShop-HW06.postman_collection.json"))
    parser.add_argument("--data", type=Path, default=Path("postman/data/pool-a-search.json"))
    args = parser.parse_args()
    book = load_workbook(args.workbook) if args.workbook.exists() else make_workbook(args.spec)
    sheet = book["Pool-A"]
    columns = {cell.value: cell.column for cell in sheet[1] if cell.value}
    actual_col = columns.get("Actual Result") or columns["Actual"]
    results = collect_results(args.reports)
    expected = defaultdict(set)
    for item in requests(read_json(args.collection)):
        name = item["name"]
        if match := CASE_ID.match(name):
            expected[match[1]].add(name)
    for row in read_json(args.data):
        key = row["caseId"]
        expected[CASE_ID.match(key)[1]].add(key)
    statuses = Counter()
    for i in range(2, sheet.max_row + 1):
        case_id = sheet.cell(i, columns["ID"]).value
        if not isinstance(case_id, str) or not CASE_ID.fullmatch(case_id):
            continue
        steps = results.get(case_id, {})
        blocks, failures, actual = set(), [], []
        for key, executions in steps.items():
            stage = key.split(" —", 1)[0]
            for summary, assertions, errors in executions:
                actual.append(f"{stage}: {summary}")
                failures.extend(errors)
                for assertion in assertions:
                    label = assertion["assertion"]
                    if label.startswith("[BLOCKED]") or "— BLOCKED:" in label:
                        blocks.add("BLOCKED")
                    if label.startswith("[N/A]") or (
                        "— N/A " in label and not summary.startswith("HTTP 2")
                    ):
                        blocks.add("N/A")
        hard_failures = [failure for failure in failures if not failure.startswith("[EXP]")]
        if "BLOCKED" in blocks:
            status = "Blocked"
        elif "N/A" in blocks:
            status = "N/A"
        elif hard_failures:
            status = "Fail"
        elif failures:
            status = "Observation"
        elif not steps:
            status = "Not run"
        elif expected[case_id].difference(steps):
            status = "Partial"
        else:
            status = "Pass"
        if failures:
            actual.append(" | ".join(dict.fromkeys(failures)))
        sheet.cell(i, actual_col).value = "\n".join(actual) or None
        sheet.cell(i, columns["Pass/Fail"]).value = status
        statuses[status] += 1
    book.save(args.workbook)
    print(dict(sorted(statuses.items())))


if __name__ == "__main__":
    main()
