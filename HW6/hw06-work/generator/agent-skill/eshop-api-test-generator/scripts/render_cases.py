"""Validate AI-generated cases and render Markdown for one endpoint."""

import argparse
from collections import Counter
import json
from pathlib import Path
import re
import sys


TECHNIQUES = ("domain", "state", "security", "schema")
CASE_LISTS = ("targets", "requirements", "preconditions", "steps", "expected", "oracle")


def object_at(value, label):
    if not isinstance(value, dict):
        raise ValueError(f"{label} must be an object")
    return value


def nonempty_text(value, label):
    if not isinstance(value, str) or not value.strip():
        raise ValueError(f"{label} must be a nonempty string")
    return value


def text_array(value, label, *, allow_empty=False):
    if not isinstance(value, list) or (not value and not allow_empty):
        raise ValueError(f"{label} must be an array of strings")
    for item in value:
        nonempty_text(item, label)
    return value


def validate(document, minimum_cases):
    object_at(document, "document")
    nonempty_text(document.get("api_id"), "api_id")
    method = nonempty_text(document.get("method"), "method")
    path = nonempty_text(document.get("path"), "path")
    if not re.fullmatch(r"[A-Z]+", method) or not re.fullmatch(r"/(?!/)[^?#\s]*", path):
        raise ValueError("method and path must identify one relative HTTP endpoint")

    coverage = object_at(document.get("coverage"), "coverage")
    excluded = object_at(document.get("excluded"), "excluded")
    planned = set(coverage)
    out_of_scope = set(excluded)
    if not planned or planned & out_of_scope or planned | out_of_scope != set(TECHNIQUES):
        raise ValueError("each technique must be in coverage or excluded, with at least one in scope")
    for technique, targets in coverage.items():
        text_array(targets, f"coverage.{technique}")
        if len(set(targets)) != len(targets):
            raise ValueError(f"coverage.{technique} contains duplicate targets")
    for technique, reason in excluded.items():
        nonempty_text(reason, f"excluded.{technique}")
    text_array(document.get("open_questions"), "open_questions", allow_empty=True)

    cases = document.get("cases")
    if not isinstance(cases, list) or len(cases) < minimum_cases:
        raise ValueError(f"expected at least {minimum_cases} cases")
    ids = set()
    scenarios = {}
    observed = {technique: set() for technique in coverage}
    for position, case in enumerate(cases, 1):
        object_at(case, f"cases[{position}]")
        case_id = nonempty_text(case.get("id"), f"cases[{position}].id")
        if not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9_-]*", case_id) or case_id in ids:
            raise ValueError(f"invalid or duplicate case ID: {case_id}")
        ids.add(case_id)
        nonempty_text(case.get("title"), f"{case_id}.title")
        technique = nonempty_text(case.get("technique"), f"{case_id}.technique")
        if technique not in coverage:
            raise ValueError(f"{case_id} uses a technique outside coverage")
        for field in CASE_LISTS:
            text_array(case.get(field), f"{case_id}.{field}")
        object_at(case.get("data"), f"{case_id}.data")
        targets = set(case["targets"])
        if len(targets) != len(case["targets"]) or targets - set(coverage[technique]):
            raise ValueError(f"{case_id} has duplicate or undeclared coverage targets")
        observed[technique].update(targets)

        signature = json.dumps(
            [case[field] for field in ("preconditions", "data", "steps", "expected")],
            ensure_ascii=False,
            sort_keys=True,
        )
        if signature in scenarios:
            raise ValueError(f"{case_id} duplicates scenario {scenarios[signature]}")
        scenarios[signature] = case_id

    for technique, targets in coverage.items():
        missing = set(targets) - observed[technique]
        if missing:
            raise ValueError(f"{technique} has uncovered targets: {', '.join(sorted(missing))}")


def render(document):
    cases = document["cases"]
    counts = Counter(case["technique"] for case in cases)
    lines = [
        f'# {document["api_id"]} · {document["method"]} {document["path"]}',
        "",
        f"Bản sinh bởi AI · {len(cases)} case · Hồ sơ kiểm thử chưa thực thi.",
        "",
        "## Coverage",
        "",
    ]
    for technique in TECHNIQUES:
        if technique in document["coverage"]:
            targets = ", ".join(f"`{target}`" for target in document["coverage"][technique])
            lines.append(f"- **{technique}** · {counts[technique]} case · {targets}")
        else:
            lines.append(f'- **{technique}** · {document["excluded"][technique]}')
    lines.extend(["", "## Test case"])
    for case in cases:
        lines.extend([
            "",
            f'### {case["id"]} · {case["title"]}',
            "",
            f'- **Kỹ thuật** {case["technique"]}',
            f'- **Coverage** {", ".join(case["targets"])}',
            f'- **FR/SEC** {", ".join(case["requirements"])}',
            "- **Tiền điều kiện**",
            *[f"  - {item}" for item in case["preconditions"]],
            "",
            "```json",
            json.dumps(case["data"], ensure_ascii=False, indent=2),
            "```",
            "",
            "- **Thao tác**",
            *[f"  {index}. {item}" for index, item in enumerate(case["steps"], 1)],
            "- **Kết quả mong đợi**",
            *[f"  - {item}" for item in case["expected"]],
            f'- **Oracle** {" · ".join(case["oracle"])}',
        ])
    if document["open_questions"]:
        lines.extend(["", "## Điểm cần làm rõ", ""])
        lines.extend(f"- {question}" for question in document["open_questions"])
    return "\n".join(lines) + "\n"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input", type=Path, help="JSON generated by the skill")
    parser.add_argument("--minimum-cases", type=int, default=1)
    parser.add_argument("--output", type=Path, help="New Markdown path. Omit for stdout.")
    args = parser.parse_args()
    if args.minimum_cases < 1:
        parser.error("--minimum-cases must be at least 1")
    try:
        document = json.loads(args.input.read_text(encoding="utf-8-sig"))
        validate(document, args.minimum_cases)
        markdown = render(document)
        if args.output:
            with args.output.open("x", encoding="utf-8", newline="\n") as output:
                output.write(markdown)
        else:
            sys.stdout.reconfigure(encoding="utf-8")
            sys.stdout.write(markdown)
    except (OSError, ValueError) as error:
        parser.exit(1, f"{error}\n")


if __name__ == "__main__":
    main()
