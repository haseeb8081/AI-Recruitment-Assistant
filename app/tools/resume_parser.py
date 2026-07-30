from pathlib import Path
import fitz  # PyMuPDF


class ResumeParserTool:
    """
    Tool responsible for extracting text
    from PDF resumes.
    """

    def extract_text(self, pdf_path: str) -> str:

        pdf_path = Path(pdf_path)

        if not pdf_path.exists():
            raise FileNotFoundError(f"{pdf_path} not found.")

        document = fitz.open(pdf_path)

        pages = []

        for page in document:
            pages.append(page.get_text())

        document.close()

        return "\n".join(pages)