from typing import TypedDict, Dict, List

class ResumeState(TypedDict):

    # Input
    resume_path: str
    jd_path: str
    job_description: str

    # Resume
    resume_text: str

    # Candidate
    candidate_info: Dict
    skills: Dict[str, List[str]]

    # Job
    job_info: Dict

    # Matching
    matched_skills: List[str]
    missing_skills: List[str]
    match_percentage: float

    # ATS
    ats_score: float
    score_breakdown: Dict[str, float]

    # AI
    interview_questions: List[str]
    recommendation: str

    # Report
    report_path: str