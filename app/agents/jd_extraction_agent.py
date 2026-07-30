from app.models.job_description import JobDescription
from app.prompts.jd_prompt import JD_PROMPT
from app.services.llm import llm

structured_llm = llm.with_structured_output(JobDescription)

def jd_extraction_agent(state):
    

    chain = JD_PROMPT | structured_llm

    jd = chain.invoke(
        {
            "job_description": state["job_description"]
        }
    )

    

   

    data = jd.model_dump()   # Don't change this yet

    

    return {
        "job_info": data
    }