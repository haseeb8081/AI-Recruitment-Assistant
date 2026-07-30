def ats_scoring_agent(state):

   

    candidate = state["candidate_info"]

    job = state["job_info"]

    # -----------------------------------
    # Skill Score (40)
    # -----------------------------------

    skill_percentage = state["match_percentage"]

    skill_score = round(
        (skill_percentage / 100) * 40,
        2
    )

    # -----------------------------------
    # Experience (20)
    # -----------------------------------

    experience = candidate.get("experience", [])

    if len(experience) > 0:
        experience_score = 20
    else:
        experience_score = 0

    # -----------------------------------
    # Education (10)
    # -----------------------------------

    education = candidate.get("education", [])

    if len(education) > 0:
        education_score = 10
    else:
        education_score = 0

    # -----------------------------------
    # Projects (20)
    # -----------------------------------

    projects = candidate.get("projects", [])

    if len(projects) >= 4:
        project_score = 20

    elif len(projects) >= 2:
        project_score = 15

    else:
        project_score = 5

    # -----------------------------------
    # Certifications (10)
    # -----------------------------------

    certifications = candidate.get("certifications", [])

    if len(certifications) > 0:
        certification_score = 10
    else:
        certification_score = 0

    # -----------------------------------
    # Final Score
    # -----------------------------------

    final_score = round(

        skill_score

        + experience_score

        + education_score

        + project_score

        + certification_score,

        2

    )

    breakdown = {

        "Skills": skill_score,

        "Experience": experience_score,

        "Education": education_score,

        "Projects": project_score,

        "Certifications": certification_score

    }


    return {

        "ats_score": final_score,

        "score_breakdown": breakdown

    }