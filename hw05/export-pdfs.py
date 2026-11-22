#!/usr/bin/env python3
"""
Zero-dependency Markdown -> Styled HTML -> PDF exporter for HW05 reports.
Uses headless Microsoft Edge / Google Chrome and embeds local images + offline SVG flowchart.
"""
import base64
import html
import os
import re
import subprocess
import tempfile

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

CPT_SVG = """
<div class="diagram-box">
<svg viewBox="0 0 860 560" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif" font-size="12">
  <defs>
    <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <!-- Nodes -->
  <rect x="270" y="10" width="320" height="40" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="430" y="35" text-anchor="middle" font-weight="600" fill="#1e3a8a">1. Lập trình viên đẩy Commit / Mở PR</text>

  <polygon points="430,75 605,115 430,155 255,115" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="430" y="111" text-anchor="middle" font-weight="600" fill="#92400e">Phân loại tác động thay đổi</text>
  <text x="430" y="128" text-anchor="middle" font-size="11" fill="#92400e">(backend/, SQL, package.json?)</text>

  <rect x="15" y="95" width="190" height="44" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
  <text x="110" y="114" text-anchor="middle" font-weight="600" fill="#334155">Bỏ qua cổng hiệu năng</text>
  <text x="110" y="130" text-anchor="middle" font-size="11" fill="#475569">(Chỉ chạy Unit Test &amp; Lint)</text>

  <rect x="245" y="185" width="370" height="44" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="430" y="204" text-anchor="middle" font-weight="600" fill="#0c4a6e">2. Cấp phát Runner cấu hình cố định + SQLite Seed sạch</text>
  <text x="430" y="220" text-anchor="middle" font-size="11" fill="#0369a1">Chạy JMeter Smoke-Load (40 VUs, 3 phút; bỏ 30s warm-up)</text>

  <rect x="260" y="255" width="340" height="38" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="430" y="279" text-anchor="middle" font-weight="600" fill="#0c4a6e">3. Phân tích .jtl gốc (analyze_jtl.py) -&gt; p95 &amp; Error%</text>

  <polygon points="430,315 620,355 430,395 240,355" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="430" y="351" text-anchor="middle" font-weight="600" fill="#92400e">p95 &lt;= Chuẩn nền * 1.15 (+10ms)</text>
  <text x="430" y="368" text-anchor="middle" font-size="11" fill="#92400e">VÀ Error% &lt;= 0.1%?</text>

  <rect x="15" y="333" width="180" height="46" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="105" y="353" text-anchor="middle" font-weight="700" fill="#166534">ĐẠT: Duyệt Merge PR</text>
  <text x="105" y="369" text-anchor="middle" font-size="11" fill="#15803d">Cập nhật chuẩn nền 5 lần</text>

  <polygon points="430,420 595,455 430,490 265,455" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
  <text x="430" y="451" text-anchor="middle" font-weight="600" fill="#9a3412">Chạy lại xác nhận (1 lần)</text>
  <text x="430" y="468" text-anchor="middle" font-size="11" fill="#9a3412">Vẫn vượt +15% p95?</text>

  <rect x="645" y="432" width="200" height="46" rx="8" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="745" y="452" text-anchor="middle" font-weight="700" fill="#854d0e">CẢNH BÁO: Nhiễu tạm thời</text>
  <text x="745" y="468" text-anchor="middle" font-size="11" fill="#a16207">Cho Merge + Ghi log nhiễu</text>

  <rect x="240" y="512" width="380" height="40" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="430" y="530" text-anchor="middle" font-weight="700" fill="#991b1b">CHẶN PR &amp; Bình luận chênh lệch p95 Regression</text>
  <text x="430" y="545" text-anchor="middle" font-size="11" fill="#b91c1c">(Lịch hằng đêm: Chạy Full Stress + Endurance 15 phút trên main)</text>

  <!-- Arrows -->
  <line x1="430" y1="50" x2="430" y2="73" stroke="#334155" stroke-width="1.5" marker-end="url(#arrow)"/>
  <line x1="255" y1="115" x2="207" y2="115" stroke="#334155" stroke-width="1.5" marker-end="url(#arrow)"/>
  <text x="232" y="108" text-anchor="middle" font-size="10" fill="#475569">Docs/CSS</text>

  <line x1="430" y1="155" x2="430" y2="183" stroke="#334155" stroke-width="1.5" marker-end="url(#arrow)"/>
  <text x="490" y="173" text-anchor="middle" font-size="10" fill="#0369a1">Backend / SQL</text>

  <line x1="430" y1="229" x2="430" y2="253" stroke="#334155" stroke-width="1.5" marker-end="url(#arrow)"/>
  <line x1="430" y1="293" x2="430" y2="313" stroke="#334155" stroke-width="1.5" marker-end="url(#arrow)"/>

  <line x1="240" y1="355" x2="197" y2="355" stroke="#16a34a" stroke-width="1.5" marker-end="url(#arrow)"/>
  <text x="220" y="347" text-anchor="middle" font-size="10" font-weight="600" fill="#166534">ĐÚNG</text>

  <line x1="430" y1="395" x2="430" y2="418" stroke="#dc2626" stroke-width="1.5" marker-end="url(#arrow)"/>
  <text x="450" y="410" text-anchor="middle" font-size="10" font-weight="600" fill="#991b1b">KHÔNG</text>

  <line x1="595" y1="455" x2="643" y2="455" stroke="#ca8a04" stroke-width="1.5" marker-end="url(#arrow)"/>
  <text x="619" y="447" text-anchor="middle" font-size="10" font-weight="600" fill="#854d0e">KHÔNG</text>

  <line x1="430" y1="490" x2="430" y2="510" stroke="#dc2626" stroke-width="1.5" marker-end="url(#arrow)"/>
  <text x="450" y="503" text-anchor="middle" font-size="10" font-weight="600" fill="#991b1b">CÓ</text>
</svg>
</div>
"""

CSS = """
@page { size: A4; margin: 16mm 14mm; }
body {
  font-family: 'Segoe UI', Arial, sans-serif;
  font-size: 11px;
  line-height: 1.55;
  color: #1e293b;
  max-width: 100%;
}
h1 { font-size: 20px; color: #0f172a; border-bottom: 2px solid #2563eb; padding-bottom: 6px; margin-top: 0; }
h2 { font-size: 15px; color: #1e3a8a; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; margin-top: 20px; page-break-after: avoid; }
h3 { font-size: 12.5px; color: #0f172a; margin-top: 14px; page-break-after: avoid; }
h4 { font-size: 11.5px; color: #334155; margin-top: 12px; page-break-after: avoid; }
p { margin: 6px 0; text-align: justify; }
ul, ol { margin: 5px 0 8px 18px; padding: 0; }
li { margin: 3px 0; }
code { background: #f1f5f9; padding: 1px 4px; border-radius: 3px; font-family: Consolas, monospace; font-size: 10px; color: #0f172a; }
pre { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px 10px; overflow-x: auto; font-size: 9.5px; }
blockquote { border-left: 3px solid #2563eb; background: #f8fafc; margin: 6px 0; padding: 6px 10px; color: #334155; }
table { border-collapse: collapse; width: 100%; margin: 8px 0 12px; font-size: 10px; page-break-inside: auto; }
tr { page-break-inside: avoid; }
th, td { border: 1px solid #cbd5e1; padding: 5px 6px; text-align: left; vertical-align: top; }
th { background: #eff6ff; color: #1e3a8a; font-weight: 600; }
tr:nth-child(even) td { background: #f8fafc; }
img { max-width: 100%; height: auto; border: 1px solid #cbd5e1; border-radius: 4px; margin: 6px 0 10px; display: block; page-break-inside: avoid; }
.diagram-box { margin: 10px 0; padding: 6px; border: 1px solid #e2e8f0; border-radius: 6px; background: #ffffff; page-break-inside: avoid; }
hr { border: none; border-top: 1px solid #e2e8f0; margin: 14px 0; }
a { color: #2563eb; text-decoration: none; }
"""


def inline_md(text, base_dir):
    # Escape HTML first except <br>
    text = text.replace("<br>", "___BR___")
    text = html.escape(text)
    text = text.replace("___BR___", "<br>")

    # Images ![alt](path)
    def repl_img(m):
        alt, src = m.group(1), m.group(2)
        full = os.path.normpath(os.path.join(base_dir, src))
        if os.path.isfile(full):
            ext = os.path.splitext(full)[1].lower().lstrip(".") or "png"
            mime = "jpeg" if ext in ("jpg", "jpeg") else ext
            b64 = base64.b64encode(open(full, "rb").read()).decode("ascii")
            return f'<img src="data:image/{mime};base64,{b64}" alt="{alt}"/>'
        return f"<em>[Image: {alt} ({src})]</em>"

    text = re.sub(r"!\[([^\]]*)\]\(([^)]+)\)", repl_img, text)
    text = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", r'<a href="\2">\1</a>', text)
    text = re.sub(r"`([^`]+)`", r"<code>\1</code>", text)
    text = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", text)
    text = re.sub(r"\*([^*]+)\*", r"<em>\1</em>", text)
    return text


def md_to_html(md_text, base_dir):
    lines = md_text.splitlines()
    out = []
    i = 0
    in_ul = False
    in_ol = False

    def close_lists():
        nonlocal in_ul, in_ol
        if in_ul:
            out.append("</ul>")
            in_ul = False
        if in_ol:
            out.append("</ol>")
            in_ol = False

    while i < len(lines):
        line = lines[i]
        stripped = line.strip()

        if stripped.startswith("```"):
            close_lists()
            lang = stripped[3:].strip().lower()
            code_lines = []
            i += 1
            while i < len(lines) and not lines[i].strip().startswith("```"):
                code_lines.append(lines[i])
                i += 1
            if lang == "mermaid":
                out.append(CPT_SVG)
            else:
                out.append(f"<pre><code>{html.escape(chr(10).join(code_lines))}</code></pre>")
            i += 1
            continue

        if not stripped:
            close_lists()
            i += 1
            continue

        if stripped == "---":
            close_lists()
            out.append("<hr/>")
            i += 1
            continue

        # Headings
        hm = re.match(r"^(#{1,4})\s+(.*)$", stripped)
        if hm:
            close_lists()
            lvl = len(hm.group(1))
            out.append(f"<h{lvl}>{inline_md(hm.group(2), base_dir)}</h{lvl}>")
            i += 1
            continue

        # Tables
        if stripped.startswith("|") and i + 1 < len(lines) and re.match(r"^\|[\s:|-]+\|?$", lines[i + 1].strip()):
            close_lists()
            headers = [c.strip() for c in stripped.strip("|").split("|")]
            out.append("<table><thead><tr>" + "".join(f"<th>{inline_md(h, base_dir)}</th>" for h in headers) + "</tr></thead><tbody>")
            i += 2
            while i < len(lines) and lines[i].strip().startswith("|"):
                cells = [c.strip() for c in lines[i].strip().strip("|").split("|")]
                out.append("<tr>" + "".join(f"<td>{inline_md(c, base_dir)}</td>" for c in cells) + "</tr>")
                i += 1
            out.append("</tbody></table>")
            continue

        # Blockquote
        if stripped.startswith(">"):
            close_lists()
            bq = []
            while i < len(lines) and lines[i].strip().startswith(">"):
                bq.append(lines[i].strip().lstrip(">").strip())
                i += 1
            out.append("<blockquote>" + "<br>".join(inline_md(x, base_dir) for x in bq) + "</blockquote>")
            continue

        # Unordered list
        um = re.match(r"^[-*]\s+(.*)$", stripped)
        if um:
            if in_ol:
                out.append("</ol>")
                in_ol = False
            if not in_ul:
                out.append("<ul>")
                in_ul = True
            out.append(f"<li>{inline_md(um.group(1), base_dir)}</li>")
            i += 1
            continue

        # Ordered list
        om = re.match(r"^\d+\.\s+(.*)$", stripped)
        if om:
            if in_ul:
                out.append("</ul>")
                in_ul = False
            if not in_ol:
                out.append("<ol>")
                in_ol = True
            out.append(f"<li>{inline_md(om.group(1), base_dir)}</li>")
            i += 1
            continue

        # Image on its own line or paragraph
        close_lists()
        out.append(f"<p>{inline_md(stripped, base_dir)}</p>")
        i += 1

    close_lists()
    return f"<!DOCTYPE html><html lang='en'><head><meta charset='utf-8'><style>{CSS}</style></head><body>{''.join(out)}</body></html>"


def find_browser():
    candidates = [
        r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
        r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    ]
    for c in candidates:
        if os.path.isfile(c):
            return c
    raise RuntimeError("Neither Edge nor Chrome found for PDF export.")


def export_pdf(md_filename):
    md_path = os.path.join(BASE_DIR, md_filename)
    pdf_path = os.path.splitext(md_path)[0] + ".pdf"
    html_str = md_to_html(open(md_path, encoding="utf-8").read(), BASE_DIR)
    browser = find_browser()
    with tempfile.NamedTemporaryFile("w", suffix=".html", delete=False, encoding="utf-8") as tf:
        tf.write(html_str)
        tmp_html = tf.name
    try:
        cmd = [
            browser,
            "--headless=new",
            "--disable-gpu",
            "--no-sandbox",
            "--print-to-pdf-no-header",
            f"--print-to-pdf={pdf_path}",
            f"file:///{tmp_html.replace(os.sep, '/')}",
        ]
        subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        print(f"Exported: {pdf_path} ({os.path.getsize(pdf_path):,} bytes)")
    finally:
        if os.path.exists(tmp_html):
            os.remove(tmp_html)


if __name__ == "__main__":
    for name in ["main-report.md", "bug-report.md", "AI-audit-report.md", "AI-critique.md"]:
        export_pdf(name)
