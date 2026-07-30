from app.prompts.recommendation_prompt import RECOMMENDATION_PROMPT
from app.services.llm import llm


def recommendation_agent(state):

    print("\n========== RECOMMENDATION AGENT ==========\n")

    chain = RECOMMENDATION_PROMPT | llm

    response = chain.invoke({

        "candidate": state["candidate_info"],

        "job": state["job_info"],

        "ats_score": state["ats_score"],

        "matched_skills": state["matched_skills"],

        "missing_skills": state["missing_skills"],

        "questions": state["interview_questions"]

    })

    print(response.content)

    return {

        "recommendation": response.content

    }