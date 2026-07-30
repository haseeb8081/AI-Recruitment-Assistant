from app.reports.report_generator import ReportGenerator

generator = ReportGenerator()

def report_agent(state):

    print("\n========== REPORT AGENT ==========\n")

    report_path = generator.generate(state)

    print("Report Generated Successfully")
    print("Generated:", report_path)

    state["report_path"] = report_path

    print("State after update:")
    print(state)

    return state