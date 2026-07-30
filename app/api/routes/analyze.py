from unittest import result

from fastapi import APIRouter
from fastapi import UploadFile
from fastapi import File
import shutil
import os
from app.graph.builder import graph

router = APIRouter()


UPLOAD_FOLDER = "uploads"

RESUME_FOLDER = os.path.join(
    UPLOAD_FOLDER,
    "resumes"
)

JD_FOLDER = os.path.join(
    UPLOAD_FOLDER,
    "job_descriptions"
)

os.makedirs(
    RESUME_FOLDER,
    exist_ok=True
)

os.makedirs(
    JD_FOLDER,
    exist_ok=True
)


@router.post("/analyze")
def analyze(

    resume: UploadFile = File(...),

    job_description: UploadFile = File(...)

):

    resume_path = os.path.join(
        RESUME_FOLDER,
        resume.filename
    )

    jd_path = os.path.join(
        JD_FOLDER,
        job_description.filename
    )

    with open(resume_path, "wb") as buffer:

        shutil.copyfileobj(
            resume.file,
            buffer
        )

    with open(jd_path, "wb") as buffer:

        shutil.copyfileobj(
            job_description.file,
            buffer
        )

    result = graph.invoke(
    {
        "resume_path": resume_path,
        "jd_path": jd_path
    }
)
    print("\n========== GRAPH RESULT ==========")
    print(result)
    print("==================================")
    response = {
    "ats_score": result.get("ats_score"),
    "score_breakdown" : result.get("score_breakdown"),
    "match_percentage": result.get("match_percentage"),
    "matched_skills": result.get("matched_skills"),
    "missing_skills": result.get("missing_skills"),
    "interview_questions": result.get("interview_questions"),
    "recommendation": result.get("recommendation"),
    "report_path": result["report_path"]
}

    return response