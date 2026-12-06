"""Summarize private Newman JSON without exporting request bodies or identity."""
from __future__ import annotations

import json
import sys
from collections import Counter, defaultdict
from datetime import datetime, timezone, timedelta
from pathlib import Path

HERE=Path(__file__).resolve().parent
sys.path.insert(0,str(HERE.parent/"cases"))
from build_cases import SPECS, SUPPLEMENT  # noqa: E402
from build_collection import verdict  # noqa: E402

def main(raw_path:Path, output:Path, student_id:str):
    raw=json.loads(raw_path.read_text(encoding="utf-8"))
    run=raw["run"]
    executions=run["executions"]
    failed=defaultdict(list)
    for f in run["failures"]:
        name=f.get("source",{}).get("name","").split(" [")[0]
        if name:failed[name].append(f.get("error",{}).get("message","")[:350])
    executed={x["item"]["name"].split(" [")[0] for x in executions}
    header_ok=0
    hosts=set()
    for ex in executions:
        headers=ex.get("request",{}).get("header",[])
        if sum(h.get("key","").lower()=="x-student-id" and h.get("value")==student_id for h in headers)==1:header_ok+=1
        url=ex.get("request",{}).get("url",{})
        hosts.add(".".join(url.get("host",[]))+":"+str(url.get("port","")))
    ict=timezone(timedelta(hours=7))
    cases=[]
    for letter,spec in SPECS.items():
        all_cases=list(zip(spec["numbers"],spec["cases"], ["AI"]*len(spec["cases"])))
        all_cases += [(spec["supplement_start"]+i,c,"AI-supplement") for i,c in enumerate(SUPPLEMENT[letter],1)]
        for n,c,source in all_cases:
            cid=f"{spec['prefix']}-{n:03d}"
            expected=verdict(letter,n,c)
            if cid not in executed:status="Blocked"
            elif cid in failed:status="Fail"
            elif expected=="observe":status="Observed"
            else:status="Pass"
            cases.append({"id":cid,"api":f"API-{letter}","source":source,"status":status,"oracle_level":c["oracle_level"],
                          "assertion_plan":expected,"assertion_errors":failed.get(cid,[])})
    summary={api:dict(Counter(x["status"] for x in cases if x["api"]==api)) for api in ("API-A","API-B","API-C")}
    t=run.get("timings",{})
    result={"source":"Newman JSON from an attributable local run; raw file is private",
            "started_ict":datetime.fromtimestamp(t["started"]/1000,ict).isoformat() if t.get("started") else None,
            "completed_ict":datetime.fromtimestamp(t["completed"]/1000,ict).isoformat() if t.get("completed") else None,
            "hostname_observed":sorted(hosts),"requests":len(executions),"requests_with_exact_student_header":header_ok,
            "assertions":run["stats"]["assertions"],"assertion_failures":len(run["failures"]),
            "summary":summary,"cases":cases}
    output.parent.mkdir(parents=True,exist_ok=True)
    output.write_text(json.dumps(result,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    print("requests",len(executions),"header_ok",header_ok,"summary",summary)

if __name__=="__main__":
    if len(sys.argv)!=4:raise SystemExit("usage: summarize_newman.py PRIVATE_RAW_JSON PUBLIC_SUMMARY_JSON STUDENT_ID")
    main(Path(sys.argv[1]),Path(sys.argv[2]),sys.argv[3])
