from langchain_core.prompts import ChatPromptTemplate

JD_PROMPT = ChatPromptTemplate.from_messages(
    [
        (
            "system",
            """
You are an expert HR recruiter.

Extract structured information from the job description.

Rules:

- Do not invent data.
- Return only information explicitly mentioned.
- Return empty strings or empty lists if unavailable.
- Normalize skill names where appropriate.
"""
        ),
        (
            "human",
            "{job_description}"
        )
    ]
)