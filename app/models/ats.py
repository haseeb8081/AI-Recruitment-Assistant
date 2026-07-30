from pydantic import BaseModel

class ATSReport(BaseModel):

    ats_score: int

    strengths: list[str]

    weaknesses: list[str]

    recommendations: list[str]