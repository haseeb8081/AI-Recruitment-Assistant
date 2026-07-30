from pydantic import BaseModel
from typing import List,Dict


class Candidate(BaseModel):
    name: str
    email: str
    phone: str

    skills: Dict[str, List[str]]

    education: List[str]

    experience: List[str]

    projects: List[str]

    certifications: List[str]

    summary: str