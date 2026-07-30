from sentence_transformers import util

from app.services.embedding import get_embedding


SIMILARITY_THRESHOLD = 0.65


def semantic_matching_agent(state):

    

    candidate = []

    for category in state["skills"].values():
        candidate.extend(category)

    required = state["job_info"]["required_skills"]

    matched = []

    missing = []

    for jd_skill in required:

        jd_embedding = get_embedding(jd_skill)

        best_score = 0

        best_match = None

        for resume_skill in candidate:

            score = util.cos_sim(
                jd_embedding,
                get_embedding(resume_skill)
            ).item()

            if score > best_score:

                best_score = score

                best_match = resume_skill

        
        if best_score >= SIMILARITY_THRESHOLD:

            matched.append(jd_skill)

        else:

            missing.append(jd_skill)

    percentage = round(
        len(matched) / len(required) * 100,
        2
    )

    return {

        "matched_skills": matched,

        "missing_skills": missing,

        "match_percentage": percentage

    }