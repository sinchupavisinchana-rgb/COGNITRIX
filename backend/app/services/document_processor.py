
from pathlib import Path
import pymupdf
from docx import Document


def extract_text(file_path: str) -> str:
    path = Path(file_path)

    if not path.exists():
        raise FileNotFoundError("Document not found")

    extension = path.suffix.lower()

    if extension == ".pdf":
        text_parts = []

        with pymupdf.open(path) as pdf:
            for page in pdf:
                text_parts.append(page.get_text())

        text = "\n".join(text_parts)

    elif extension == ".docx":
        document = Document(path)
        text = "\n".join(
            paragraph.text
            for paragraph in document.paragraphs
        )

    elif extension == ".txt":
        text = path.read_text(
            encoding="utf-8",
            errors="replace"
        )

    else:
        raise ValueError(
            "Unsupported format. Upload PDF, DOCX, or TXT."
        )

    text = text.strip()

    if not text:
        raise ValueError("No readable text found in document")

    return text
