#!/usr/bin/env python3
"""Build print-ready PDFs for the land survey pack."""

from pathlib import Path
import subprocess
import tempfile

from markdown_it import MarkdownIt

ROOT = Path(__file__).resolve().parent

FILES = [
    "public_survey.md",
    "landowner_survey.md",
    "farmer_survey.md",
    "resort_worker_survey.md",
    "investor_survey.md",
    "council_interview_guide.md",
    "survey_programme.md",
]

CSS = """
@page {
  size: A4;
  margin: 18mm 16mm 18mm 16mm;
}
body {
  font-family: "Liberation Serif", "Times New Roman", serif;
  font-size: 11pt;
  line-height: 1.42;
  color: #1a202c;
}
h1 {
  font-family: "Liberation Sans", "Helvetica", sans-serif;
  font-size: 20pt;
  line-height: 1.18;
  margin: 0 0 5mm 0;
  color: #16324f;
}
h2 {
  font-family: "Liberation Sans", "Helvetica", sans-serif;
  font-size: 14pt;
  margin: 8mm 0 2.5mm 0;
  color: #16324f;
  page-break-after: avoid;
}
h3 {
  font-family: "Liberation Serif", "Times New Roman", serif;
  font-size: 12pt;
  margin: 5mm 0 2mm 0;
  color: #24425f;
  page-break-after: avoid;
}
p { margin: 0 0 2.6mm 0; }
ul, ol { margin: 0 0 3mm 0; padding-left: 6mm; }
li { margin-bottom: 1mm; }
table {
  width: 100%;
  border-collapse: collapse;
  margin: 3mm 0 5mm 0;
  font-size: 8.6pt;
  page-break-inside: auto;
}
thead { display: table-header-group; }
tr { page-break-inside: avoid; }
th { background: #e6eef5; font-weight: bold; text-align: left; }
th, td {
  border: 1px solid #9fb3c8;
  padding: 2mm 2mm;
  vertical-align: top;
  word-wrap: break-word;
  overflow-wrap: break-word;
}
blockquote {
  margin: 3mm 0;
  padding: 2mm 4mm;
  border-left: 3px solid #627d98;
  background: #f5f7fa;
}
hr { border: 0; border-top: 1px solid #d9e2ec; margin: 6mm 0; }
a { color: #1f5f99; text-decoration: none; word-wrap: break-word; overflow-wrap: break-word; }
"""


def build(source: Path) -> Path:
    text = source.read_text(encoding="utf-8")
    md = MarkdownIt("commonmark", {"html": True, "linkify": True}).enable("table")
    body = md.render(text)
    body = body.replace("<hr />", '<hr class="title-rule" />', 1)
    html = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{source.stem.replace('_', ' ').title()}</title>
<style>{CSS}</style>
</head>
<body>
{body}
</body>
</html>"""
    output = source.with_suffix(".pdf")
    with tempfile.TemporaryDirectory() as tmp:
        html_path = Path(tmp) / "document.html"
        html_path.write_text(html, encoding="utf-8")
        subprocess.run(
            [
                "wkhtmltopdf",
                "--quiet",
                "--enable-local-file-access",
                "--title",
                source.stem.replace("_", " ").title(),
                "--page-size",
                "A4",
                "--margin-top",
                "18mm",
                "--margin-bottom",
                "18mm",
                "--margin-left",
                "16mm",
                "--margin-right",
                "16mm",
                "--encoding",
                "utf-8",
                str(html_path),
                str(output),
            ],
            check=True,
        )
    return output


def main() -> None:
    for name in FILES:
        source = ROOT / name
        if not source.exists():
            print(f"Skipping missing file: {source.name}")
            continue
        output = build(source)
        print(f"Wrote {output}")


if __name__ == "__main__":
    main()
