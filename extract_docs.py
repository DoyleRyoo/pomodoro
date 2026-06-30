import os
import sys
from pathlib import Path
from PyPDF2 import PdfReader

def extract_text_from_pdf(pdf_path: Path, out_path: Path):
    try:
        reader = PdfReader(str(pdf_path))
        text = []
        for page in reader.pages:
            text.append(page.extract_text() or "")
        out_path.write_text("\n".join(text), encoding="utf-8")
        print(f"Extracted {pdf_path.name} -> {out_path.name}")
    except Exception as e:
        print(f"Failed {pdf_path.name}: {e}", file=sys.stderr)

def main():
    docs_dir = Path(__file__).parent / "docs"
    if not docs_dir.is_dir():
        print(f"Docs directory not found: {docs_dir}", file=sys.stderr)
        sys.exit(1)
    for pdf_file in docs_dir.glob("*.pdf"):
        txt_file = docs_dir / (pdf_file.stem + ".txt")
        extract_text_from_pdf(pdf_file, txt_file)

if __name__ == "__main__":
    main()
