from langchain_core.prompts import ChatPromptTemplate

ATS_PROMPT = ChatPromptTemplate.from_messages(
    [

        (
            "system",

            """
You are an expert HR recruiter.

Score the resume from 0-100.

Evaluate

• Skills

• Experience

• Projects

• Education

• Missing Skills

Return structured output.
"""
        ),

        (
            "human",

            """
Resume

{candidate}

Job

{job}

Matched

{matched}

Missing

{missing}
"""
        )

    ]
)