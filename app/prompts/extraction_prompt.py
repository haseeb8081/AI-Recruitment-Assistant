from langchain_core.prompts import ChatPromptTemplate

EXTRACTION_PROMPT = ChatPromptTemplate.from_messages(
    [
        (
            "system",
            """
You are an expert HR resume parser.

Extract information from the resume.

Return ONLY structured data.

Do not invent information.

If something is missing, return an empty list or empty string.
"""
        ),
        (
            "human",
            "{resume}"
        )
    ]
)