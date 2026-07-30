def matching_agent(state):

    print("\n========== MATCHING AGENT ==========\n")

    candidate_skills = state["skills"]

    job = state["job_info"]

    required = job["required_skills"]

    # Flatten candidate skills

    all_candidate_skills = []

    for category in candidate_skills.values():
        all_candidate_skills.extend(category)

    # Lowercase for comparison

    candidate_set = {
        skill.lower().strip()
        for skill in all_candidate_skills
    }

    required_set = {
        skill.lower().strip()
        for skill in required
    }

    matched = []

    missing = []

    for skill in required:

        if skill.lower().strip() in candidate_set:

            matched.append(skill)

        else:

            missing.append(skill)

    percentage = round(
        len(matched) / len(required) * 100,
        2
    )

    print("Matched Skills:")
    print(matched)

    print()

    print("Missing Skills:")
    print(missing)

    print()

    print("Match Percentage:")
    print(percentage)

    return {

        "matched_skills": matched,

        "missing_skills": missing,

        "match_percentage": percentage

    }