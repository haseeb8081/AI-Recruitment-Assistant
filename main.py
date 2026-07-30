from app.graph.builder import graph


result = graph.invoke(
    {
        "resume_path": "Haseeb CV.pdf",
        "jd_path": "jd.pdf"
    }
)

print("\n" + "=" * 60)
print("      AI RESUME SCREENING REPORT")
print("=" * 60)

print(f"\nCandidate : {result['candidate_info']['name']}")
print(f"Job Title : {result['job_info']['job_title']}")

print("\n" + "-" * 60)
print("MATCHED SKILLS")
print("-" * 60)

for skill in result["matched_skills"]:
    print(f"✓ {skill}")

print("\n" + "-" * 60)
print("MISSING SKILLS")
print("-" * 60)

if result["missing_skills"]:
    for skill in result["missing_skills"]:
        print(f"✗ {skill}")
else:
    print("None")

print("\n" + "-" * 60)
print("MATCH PERCENTAGE")
print("-" * 60)
print(f"{result['match_percentage']} %")

print("\n" + "-" * 60)
print("ATS SCORE")
print("-" * 60)
print(f"{result['ats_score']} / 100")

print("\n" + "-" * 60)
print("SCORE BREAKDOWN")
print("-" * 60)

for category, score in result["score_breakdown"].items():
    print(f"{category:<18}: {score}")

print("\n" + "=" * 60)
print("END OF REPORT")
print("=" * 60)


print("\n==========================")
print("INTERVIEW QUESTIONS")
print("==========================\n")

print(result["interview_questions"])
print("\n==========================")
print("RECOMMENDATION")
print("==========================\n")

print(result["recommendation"])

print("\n==========================")
print("REPORT GENERATED")
print("==========================")
