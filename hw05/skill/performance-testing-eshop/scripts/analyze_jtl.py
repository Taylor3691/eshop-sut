#!/usr/bin/env python3
"""
Ground-truth JMeter .jtl analyzer for EShop Performance Testing (HW05).
Computes exact metrics directly from raw .jtl CSV logs to verify HTML dashboards
and expose AI misinterpretations during Task 2 review.

Usage:
    python analyze_jtl.py hw05/results/23120146_Load_20261122.jtl [more.jtl ...]
    python analyze_jtl.py hw05/results/*.jtl --json
"""
import argparse
import csv
import glob
import json
import math
import os
import statistics
import sys
from collections import Counter, defaultdict


def percentile(sorted_vals, pct):
    """Linear-interpolated percentile matching standard statistical definitions."""
    if not sorted_vals:
        return 0.0
    n = len(sorted_vals)
    k = (n - 1) * (pct / 100.0)
    f = math.floor(k)
    c = math.ceil(k)
    if f == c:
        return float(sorted_vals[int(k)])
    return sorted_vals[f] * (c - k) + sorted_vals[c] * (k - f)


def analyze_file(path):
    with open(path, encoding="utf-8", newline="") as fh:
        rows = list(csv.DictReader(fh))
    if not rows:
        return {"file": os.path.basename(path), "error": "Empty JTL file"}

    timestamps = [int(r["timeStamp"]) for r in rows]
    elapsed_all = sorted(int(r["elapsed"]) for r in rows)
    t0, t1 = min(timestamps), max(timestamps)
    duration_s = max((t1 - t0) / 1000.0, 0.001)

    codes = Counter(r["responseCode"] for r in rows)
    errors = [
        {
            "row": idx + 2,
            "timeStamp": int(r["timeStamp"]),
            "elapsed": int(r["elapsed"]),
            "label": r["label"],
            "responseCode": r["responseCode"],
            "responseMessage": r["responseMessage"],
        }
        for idx, r in enumerate(rows)
        if r.get("success", "").lower() != "true"
    ]

    by_label = defaultdict(list)
    err_by_label = Counter()
    codes_by_label = defaultdict(Counter)
    for r in rows:
        lbl = r["label"]
        by_label[lbl].append(int(r["elapsed"]))
        codes_by_label[lbl][r["responseCode"]] += 1
        if r.get("success", "").lower() != "true":
            err_by_label[lbl] += 1

    endpoints = {}
    for lbl in sorted(by_label):
        vals = sorted(by_label[lbl])
        e = err_by_label[lbl]
        endpoints[lbl] = {
            "samples": len(vals),
            "errors": e,
            "error_pct": round((e / len(vals)) * 100.0, 2),
            "min_ms": vals[0],
            "median_ms": round(statistics.median(vals), 2),
            "mean_ms": round(statistics.mean(vals), 2),
            "p90_ms": round(percentile(vals, 90), 2),
            "p95_ms": round(percentile(vals, 95), 2),
            "p99_ms": round(percentile(vals, 99), 2),
            "max_ms": vals[-1],
            "codes": dict(codes_by_label[lbl]),
        }

    per_minute = []
    if duration_s >= 180:
        buckets = defaultdict(list)
        for r in rows:
            minute = int((int(r["timeStamp"]) - t0) // 60000) + 1
            buckets[minute].append(int(r["elapsed"]))
        for m in sorted(buckets):
            vals = sorted(buckets[m])
            per_minute.append(
                {
                    "minute": m,
                    "samples": len(vals),
                    "approx_rps": round(len(vals) / 60.0, 2),
                    "mean_ms": round(statistics.mean(vals), 2),
                    "p95_ms": round(percentile(vals, 95), 2),
                    "max_ms": vals[-1],
                }
            )

    return {
        "file": os.path.basename(path),
        "total_samples": len(rows),
        "duration_s": round(duration_s, 2),
        "throughput_rps": round(len(rows) / duration_s, 2),
        "error_count": len(errors),
        "error_pct": round((len(errors) / len(rows)) * 100.0, 2),
        "mean_ms": round(statistics.mean(elapsed_all), 2),
        "median_ms": round(statistics.median(elapsed_all), 2),
        "p90_ms": round(percentile(elapsed_all, 90), 2),
        "p95_ms": round(percentile(elapsed_all, 95), 2),
        "p99_ms": round(percentile(elapsed_all, 99), 2),
        "max_ms": elapsed_all[-1],
        "status_codes": dict(codes),
        "first_5_errors": errors[:5],
        "endpoints": endpoints,
        "per_minute_trend": per_minute,
    }


def print_markdown(report):
    print(f"## {report['file']}")
    print(
        f"- **Samples:** {report['total_samples']:,} | **Duration:** {report['duration_s']}s | "
        f"**Throughput:** {report['throughput_rps']} req/s | **Errors:** {report['error_count']} ({report['error_pct']}%)"
    )
    print(
        f"- **Overall Latency (ms):** Mean={report['mean_ms']}, Median={report['median_ms']}, "
        f"p90={report['p90_ms']}, p95={report['p95_ms']}, p99={report['p99_ms']}, Max={report['max_ms']}"
    )
    print(f"- **HTTP Status Codes:** `{report['status_codes']}`\n")
    print("| Endpoint | Samples | Errors (%) | Mean | Median | p95 | p99 | Max | Codes |")
    print("| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |")
    for lbl, st in report["endpoints"].items():
        print(
            f"| `{lbl}` | {st['samples']} | {st['errors']} ({st['error_pct']}%) | "
            f"{st['mean_ms']} | {st['median_ms']} | {st['p95_ms']} | {st['p99_ms']} | {st['max_ms']} | `{st['codes']}` |"
        )
    if report["first_5_errors"]:
        print("\n**First failure rows (raw JTL line numbers):**")
        for err in report["first_5_errors"]:
            print(
                f"- Line `{err['row']}` (`{err['label']}`): HTTP `{err['responseCode']} {err['responseMessage']}`, elapsed `{err['elapsed']} ms`"
            )
    if report["per_minute_trend"]:
        print("\n**Per-Minute Soak Stability:**")
        print("| Minute | Samples | Approx RPS | Mean (ms) | p95 (ms) | Max (ms) |")
        print("| :---: | :---: | :---: | :---: | :---: | :---: |")
        for m in report["per_minute_trend"]:
            print(
                f"| {m['minute']} | {m['samples']} | {m['approx_rps']} | {m['mean_ms']} | {m['p95_ms']} | {m['max_ms']} |"
            )
    print()


def main():
    parser = argparse.ArgumentParser(description="Ground-truth JMeter .jtl analyzer")
    parser.add_argument("patterns", nargs="+", help="Path(s) or glob(s) to .jtl files")
    parser.add_argument("--json", action="store_true", help="Output JSON instead of Markdown")
    args = parser.parse_args()

    files = []
    for p in args.patterns:
        expanded = sorted(glob.glob(p))
        files.extend(expanded if expanded else [p])

    results = [analyze_file(f) for f in files]
    if args.json:
        print(json.dumps(results, indent=2))
    else:
        for r in results:
            print_markdown(r)


if __name__ == "__main__":
    main()
