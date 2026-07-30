from app.tools.pdf_parser import PDFParserTool

parser = PDFParserTool()


def resume_parser_agent(state):

    text = parser.extract_text(
        state["resume_path"]
    )

    return {
        "resume_text": text
    }