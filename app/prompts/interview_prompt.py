from langchain_core.prompts import ChatPromptTemplate

INTERVIEW_PROMPT = ChatPromptTemplate.from_template("""
You are a Senior Technical Interviewer.

Your task is to prepare personalized interview questions.

Candidate Resume:

{resume}

Candidate Information:

{candidate}

Job Description:

{job}

Missing Skills:

{missing_skills}

Matched Skills:

{matched_skills}

Instructions:

1. Focus mostly JOB Title and on the all matched and missing .
2. If the candidate has related experience, ask intermediate questions.
3. If the candidate has no evidence of a skill, ask beginner questions.
4. Ask questions that verify whether the candidate actually knows the skill.
5. If a project is mentioned in the resume, connect the question with that project.
6. Avoid generic interview questions.
7. Questions should become progressively harder.
8. Return exactly 10 questions.
9. Number the questions.
10. Return ONLY the questions.
""")