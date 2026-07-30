from app.prompts.interview_prompt import INTERVIEW_PROMPT
from app.services.llm import llm


def interview_agent(state):

    print("\n========== INTERVIEW AGENT ==========\n")

    chain = INTERVIEW_PROMPT | llm

    response = chain.invoke({

        "resume": state["resume_text"],

        "candidate": state["candidate_info"],

        "job": state["job_info"],

        "matched_skills": state["matched_skills"],

        "missing_skills": state["missing_skills"]

    })

    # Split into lines
    questions = response.content.split("\n")

    # Remove empty lines
    questions = [
        q.strip()
        for q in questions
        if q.strip()
    ]

    # Remove numbering (1. 2. 3. ...)
    cleaned_questions = []

    for q in questions:

        if "." in q[:4]:

            q = q.split(".", 1)[1].strip()

        cleaned_questions.append(q)

    return {

        "interview_questions": cleaned_questions

    }