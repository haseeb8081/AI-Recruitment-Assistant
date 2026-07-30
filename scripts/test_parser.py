from app.tools.resume_parser import ResumeParserTool

parser = ResumeParserTool()

text = parser.extract_text("Haseeb CV.pdf")

print(text[:2000])