from app.tools.pdf_parser import PDFParserTool

parser = PDFParserTool()

def jd_parser_agent(state):

    text = parser.extract_text(
        state["jd_path"]
    )

    return {
        "job_description": text
    }