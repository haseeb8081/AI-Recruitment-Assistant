from pydantic import BaseModel
from typing import List


class JobDescription(BaseModel):

    job_title: str

    company_name: str

    required_skills: List[str]

    preferred_skills: List[str]

    responsibilities: List[str]

    qualifications: List[str]

    experience_required: str

    education_required: str

    employment_type: str

    location: str

    summary: str