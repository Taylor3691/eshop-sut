"""Run the full HW06 collection against an isolated EShop instance."""

import argparse
from contextlib import closing
import json
import os
from pathlib import Path
import re
import shutil
import socket
import sqlite3
import subprocess
import sys
from tempfile import TemporaryDirectory
from time import monotonic, sleep
from urllib.error import URLError
from urllib.request import Request, urlopen

from summarize_newman import case_catalog, load, summarize


HERE = Path(__file__).resolve().parent
BACKEND = HERE.parents[2] / "backend"
COLLECTION = HERE / "eshop.postman_collection.json"
BASE_URL = "http://127.0.0.1:3000"
LOOPBACK = """const { Server } = require("node:net");
const listen = Server.prototype.listen;
Server.prototype.listen = function (...args) {
  if (args[0] === 3000 && typeof args[1] === "function") args.splice(1, 0, "127.0.0.1");
  return listen.apply(this, args);
};
"""


def prepare_backend(directory):
    with socket.socket() as probe:
        probe.bind(("127.0.0.1", 3000))
    if not (BACKEND / "node_modules").is_dir():
        raise FileNotFoundError("Install backend dependencies with npm ci --prefix backend")
    for name in ("server.js", "database.js", "package.json"):
        shutil.copy2(BACKEND / name, directory / name)
    (directory / "loopback.cjs").write_text(LOOPBACK, encoding="utf-8")


def wait_for_backend(process, student_id):
    deadline = monotonic() + 30
    health_check = Request(f"{BASE_URL}/api/products", headers={"X-Student-Id": student_id})
    while monotonic() < deadline:
        if process.poll() is not None:
            raise RuntimeError(f"Backend exited during startup with code {process.returncode}")
        try:
            with urlopen(health_check, timeout=2) as response:
                payload = json.load(response)
                if isinstance(payload, list) and payload:
                    return
        except (URLError, TimeoutError, ValueError):
            pass
        sleep(0.3)
    raise TimeoutError("Backend catalog was not ready within 30 seconds")


def create_environment(directory, student_id, identity_mode):
    with closing(sqlite3.connect(directory / "database.sqlite")) as database, database:
        email, password = database.execute(
            "SELECT email, password FROM users WHERE role = ?", ("admin",)
        ).fetchone()
        products = []
        for name, price in (("HW06 fixture P1", 100000), ("HW06 fixture P2", 50000)):
            row = database.execute(
                "INSERT INTO products (name, price, description, imageUrl, category_id) "
                "VALUES (?, ?, '', '', 1)", (name, price)
            )
            products.append(str(row.lastrowid))
    values = {
        "baseUrl": BASE_URL,
        "studentId": student_id,
        "runMode": identity_mode,
        "adminEmail": email,
        "adminPassword": password,
        "fixtureP1Id": products[0],
        "fixtureP2Id": products[1],
    }
    environment = load(HERE / "eshop.postman_environment.json")
    for entry in environment["values"]:
        entry["value"] = values[entry["key"]]
    path = directory / "environment.json"
    path.write_text(json.dumps(environment), encoding="utf-8")
    return path, (student_id, email, password)


def save_html(source, report, sensitive):
    html = source.read_text(encoding="utf-8")
    if BASE_URL not in html:
        raise ValueError("Generated report did not contain the tested host")
    if any(value in html for value in sensitive) or re.search(r"eyJ[\w-]{8,}\.[\w-]{10,}\.[\w-]{10,}", html):
        raise ValueError("Generated report contains private data")
    shutil.copyfile(source, report)


def publish_result(result, artifacts, identity_mode):
    result["identity_mode"] = identity_mode
    (artifacts / "results.json").write_text(
        json.dumps({"runs": {"all": result}}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    lines = [
        "## HW06 Newman results",
        "",
        f"Identity mode: `{identity_mode}`",
        f"Newman exit code: `{result['newman_exit']}`",
        f"Verified X-Student-Id: {result['student_header_verified']}/{result['requests']} requests",
        f"Failed assertions: {result['assertions_failed']}/{result['assertions']}",
        "",
        "| Group | Pass | Fail | Blocked | Not Run |",
        "| --- | ---: | ---: | ---: | ---: |",
    ]
    statuses = ("Pass", "Fail", "Blocked", "Not Run")
    for group, counts in result["summary"].items():
        lines.append("| " + " | ".join([group, *(str(counts[key]) for key in statuses)]) + " |")
    lines += ["", "### Failed case IDs", ""]
    lines.extend(
        f"- `{case['id']}` · {case['note']}"
        for case in result["cases"] if case["status"] == "Fail"
    )
    if not any(case["status"] == "Fail" for case in result["cases"]):
        lines.append("- No failed case recorded.")
    summary = "\n".join(lines) + "\n"
    (artifacts / "newman.log").write_text(summary, encoding="utf-8")
    if path := os.getenv("GITHUB_STEP_SUMMARY"):
        with open(path, "a", encoding="utf-8") as output:
            output.write(summary)
    return summary


def run_newman(args, directory, student_id, identity_mode):
    private_env, sensitive = create_environment(directory, student_id, identity_mode)
    raw_report = directory / "newman.raw.json"
    html_report = directory / "newman.html"
    command = [
        "node", str(args.newman_cli.resolve()), "run", str(COLLECTION), "-e", str(private_env),
        "-r", "cli,json,htmlextra", "--reporter-json-export", str(raw_report),
        "--reporter-htmlextra-export", str(html_report), "--reporter-htmlextra-skipSensitiveData",
        "--reporter-htmlextra-title", "HW06 Phuc | " + identity_mode,
        "--timeout-request", "5000", "--timeout-script", "35000",
    ]
    env = {key: value for key, value in os.environ.items() if key != "HW06_STUDENT_ID"}
    with (directory / "newman.private.log").open("wb") as log:
        process = subprocess.run(command, env=env, stdout=log, stderr=subprocess.STDOUT, timeout=480)
    if not raw_report.is_file():
        raise RuntimeError(f"Newman returned {process.returncode} without a JSON report")
    result = summarize(load(raw_report), case_catalog(load(COLLECTION)),
                       student_id, process.returncode, "all")
    summary = publish_result(result, args.artifacts, identity_mode)
    save_html(html_report, args.artifacts / "newman.html", sensitive)
    sys.stdout.buffer.write(summary.encode("utf-8"))
    return process.returncode


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--newman-cli", required=True, type=Path)
    parser.add_argument("--artifacts", required=True, type=Path)
    parser.add_argument("--allow-unattributed", action="store_true")
    args = parser.parse_args()
    args.artifacts.mkdir(parents=True, exist_ok=True)
    student_id = os.getenv("HW06_STUDENT_ID", "").strip()
    identity_mode = "attributable-ci" if os.getenv("GITHUB_ACTIONS") == "true" else "attributable-local"
    if not student_id and args.allow_unattributed:
        student_id = "hw6-ci-unattributed"
        identity_mode = "diagnostic-unattributed"
    if not student_id:
        print("HW06_STUDENT_ID is required for an attributable run", file=sys.stderr)
        return 2
    try:
        if not args.newman_cli.is_file():
            raise FileNotFoundError("The configured Newman CLI does not exist")
        with TemporaryDirectory(prefix="hw06-newman-") as temporary:
            directory = Path(temporary)
            prepare_backend(directory)
            env = {**os.environ, "NODE_PATH": str(BACKEND / "node_modules")}
            env.pop("HW06_STUDENT_ID", None)
            with (directory / "backend.private.log").open("wb") as log:
                backend = subprocess.Popen(
                    ["node", "-r", "./loopback.cjs", "server.js"], cwd=directory,
                    env=env, stdout=log, stderr=subprocess.STDOUT,
                )
                try:
                    wait_for_backend(backend, student_id)
                    return run_newman(args, directory, student_id, identity_mode)
                finally:
                    if backend.poll() is None:
                        backend.terminate()
                        try:
                            backend.wait(timeout=5)
                        except subprocess.TimeoutExpired:
                            backend.kill()
                            backend.wait()
    except (OSError, RuntimeError, ValueError, subprocess.SubprocessError) as error:
        message = f"HW06 runner error: {type(error).__name__}: {error}"
        if student_id:
            message = message.replace(student_id, "[student-id]")
        (args.artifacts / "runner-error.log").write_text(message + "\n", encoding="utf-8")
        print(message, file=sys.stderr)
        return 2


if __name__ == "__main__":
    sys.exit(main())
