from app.models.candidate import Candidate
from app.prompts.extraction_prompt import EXTRACTION_PROMPT
from app.services.llm import llm


structured_llm = llm.with_structured_output(Candidate)


def skill_extraction_agent(state):

    chain = EXTRACTION_PROMPT | structured_llm

    candidate = chain.invoke(
        {
            "resume": state["resume_text"]
        }
    )

    return {
        "candidate_info": candidate.model_dump(),

        "skills": candidate.skills
    }