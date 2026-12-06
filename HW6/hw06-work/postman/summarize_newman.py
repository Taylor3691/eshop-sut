"""Extract case-level results without copying request bodies, tokens or IDs."""

import argparse
from collections import Counter, defaultdict
from datetime import datetime, timezone
import json
from pathlib import Path
import re


DEFERRED = {
    "TC-LOGIN-032": ("Blocked", "Chưa có fixture JWT đã hết hạn do SUT thử nghiệm cấp."),
    "TC-CHECKOUT-031": ("Blocked", "Chưa có fixture JWT đã hết hạn do SUT thử nghiệm cấp."),
    "TC-CHECKOUT-035": ("Not Run", "Hậu kiểm lịch sử bổ trợ, không phải schema response của checkout."),
    "TC-IMPORT-PRODUCTS-033": ("Blocked", "Chưa có fixture JWT Admin đã hết hạn."),
    "TC-IMPORT-PRODUCTS-034": ("Not Run", "Case quyền Admin chưa nằm trong nhóm thực thi tự động của lượt này."),
    "TC-IMPORT-PRODUCTS-036": ("Blocked", "Chưa xác nhận nơi quan sát số dòng trong báo cáo import."),
    "TC-IMPORT-PRODUCTS-037": ("Blocked", "Chưa xác nhận nơi quan sát báo cáo và quy tắc tập hợp lỗi từng dòng."),
    "FLOW-B-012": ("Blocked", "Chưa xác nhận oracle sở hữu khi hủy đơn trong FR-10."),
}


def load(path):
    return json.loads(path.read_text(encoding="utf-8-sig"))


def case_catalog(collection):
    return {
        case["name"].split()[0]: (api["name"], len(case["item"]))
        for api in collection["item"] for case in api["item"]
    }


def summarize(report, catalog, student_id, exit_code, name):
    run = report["run"]
    planned = {key: item for key, item in catalog.items() if name == "all" or item[0] == name}
    requests = defaultdict(list)
    hosts = set()
    for call in run["executions"]:
        case_id = call["item"]["name"].split()[0]
        if case_id not in planned:
            raise ValueError(f"Unexpected request in {name}: {case_id}")
        request = call["request"]
        identity_headers = [h for h in request.get("header", []) if h["key"].lower() == "x-student-id"]
        if len(identity_headers) != 1 or identity_headers[0]["value"] != student_id:
            raise ValueError(f"Missing or inconsistent X-Student-Id for {case_id}")
        host = request["url"]["host"]
        host = ".".join(host) if isinstance(host, list) else host
        port = str(request["url"].get("port", ""))
        if host not in ("localhost", "127.0.0.1") or port != "3000":
            raise ValueError(f"Unexpected deployment for {case_id}")
        hosts.add(f"http://{host}:{port}")
        requests[case_id].append(call)
    if not hosts:
        raise ValueError(f"No executed requests in {name}")

    results = []
    for case_id, (api, planned_count) in planned.items():
        calls = requests[case_id]
        case_errors = []
        setup_errors = []
        case_assertions = 0
        codes = []
        measurements = []
        for call in calls:
            codes.append(call.get("response", {}).get("code"))
            for assertion in call.get("assertions", []):
                title = assertion["assertion"]
                if title.startswith("CASE "):
                    case_assertions += 1
                    if assertion.get("error"):
                        case_errors.append(title.split(" / ", 1)[-1])
                        message = assertion["error"].get("message", "")
                        detail = re.search(
                            r"(?:(?:checkout HTTP \d+, )?new orders=\d+, total=(?:[\d.\-]+|null|none)|new rows=\d+|rows=\d+)",
                            message,
                        )
                        if detail:
                            measurements.append(detail.group())
                elif assertion.get("error"):
                    setup_errors.append(title.split(" / ", 1)[-1])
        if case_errors:
            status = "Fail"
        elif setup_errors or not case_assertions or len(calls) != planned_count or None in codes:
            status = "Blocked"
        else:
            status = "Pass"
        label = " · ".join(dict.fromkeys(case_errors + setup_errors + measurements))
        if not calls:
            label = "Case chưa được Newman gọi."
        elif not label and status == "Blocked":
            label = "Lượt chạy chưa đạt đủ request hoặc phản hồi để chấm."
        results.append({"id": case_id, "api": api, "status": status, "requests": len(calls),
                        "http_codes": codes, "assertions": case_assertions, "note": label})

    for case_id, (status, note) in DEFERRED.items():
        api = ("FR-10" if case_id.startswith("FLOW-") else "API-A" if case_id.startswith("TC-LOGIN")
               else "API-B" if case_id.startswith("TC-CHECKOUT") else "API-C")
        if name in ("all", api):
            if case_id in planned:
                raise ValueError(f"Deferred case unexpectedly included in collection: {case_id}")
            results.append({"id": case_id, "api": api, "status": status, "requests": 0,
                            "http_codes": [], "assertions": 0, "note": note})
    results.sort(key=lambda row: (row["api"], row["id"]))
    summary = {}
    for api in dict.fromkeys(row["api"] for row in results):
        subset = [row for row in results if row["api"] == api]
        counts = Counter(row["status"] for row in subset)
        summary[api] = {status: counts[status] for status in ("Pass", "Fail", "Blocked", "Not Run")}
        summary[api]["requested_cases"] = sum(row["requests"] > 0 for row in subset)
    return {
        "run": name, "base_urls": sorted(hosts), "newman_exit": exit_code,
        "requests": len(run["executions"]), "student_header_verified": len(run["executions"]),
        "assertions": run["stats"]["assertions"]["total"],
        "assertions_failed": run["stats"]["assertions"]["failed"],
        "started_utc": datetime.fromtimestamp(run["timings"]["started"]/1000, timezone.utc).isoformat(),
        "ended_utc": datetime.fromtimestamp(run["timings"]["completed"]/1000, timezone.utc).isoformat(),
        "summary": summary, "cases": results,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("reports", type=Path, help="Directory with private environment and Newman JSON exports")
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    collection = load(Path(__file__).parent / "eshop.postman_collection.json")
    catalog = case_catalog(collection)
    variables = {row["key"]: row["value"] for row in load(args.reports/"private-environment.json")["values"]}
    if variables.get("runMode") != "attributable-local" or not variables.get("studentId"):
        raise ValueError("Use a configured attributable run. Keep technical smoke reports separate.")
    runs = {}
    for name in ("API-A", "API-B", "API-C", "all"):
        doc = load(args.reports / f"{name}.raw.json")
        exit_code = int((args.reports / f"{name}.exit").read_text(encoding="utf-8-sig").strip())
        runs[name] = summarize(doc, catalog, variables["studentId"], exit_code, name)
    args.output.write_text(json.dumps({"runs": runs}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    for name, report in runs.items():
        print(name, report["requests"], report["summary"])


if __name__ == "__main__":
    main()
