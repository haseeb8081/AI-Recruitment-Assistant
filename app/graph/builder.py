from langgraph.graph import StateGraph, START, END

from app.graph.state import ResumeState

from app.agents.resume_parser_agent import resume_parser_agent
from app.agents.skill_extraction_agent import skill_extraction_agent
from app.agents.jd_extraction_agent import jd_extraction_agent
from app.agents.matching_agent import matching_agent
from app.agents.semantic_matching_agent import semantic_matching_agent
from app.agents.ats_scoring_agent import ats_scoring_agent
from app.agents.interview_agent import interview_agent
from app.agents.jd_parser_agent import jd_parser_agent
from app.agents.recommendation_agent import recommendation_agent
from app.agents.report_agent import report_agent

builder = StateGraph(ResumeState)

# -----------------------------
# Register Nodes
# -----------------------------

builder.add_node("resume_parser", resume_parser_agent)

builder.add_node("candidate_extractor", skill_extraction_agent)

builder.add_node("jd_extractor", jd_extraction_agent)
builder.add_node(
    "semantic_matching",
    semantic_matching_agent
)
builder.add_node(
    "ats_scoring",
    ats_scoring_agent
)
builder.add_node(
    "interview",
    interview_agent
)
builder.add_node(
    "jd_parser",
    jd_parser_agent
)
builder.add_node(
    "recommendation",
    recommendation_agent
)
builder.add_node(
    "report",
    report_agent
)
# -----------------------------
# Workflow
# -----------------------------

builder.add_edge(
    START,
    "resume_parser"
)

builder.add_edge(
    "resume_parser",
    "jd_parser"
)

builder.add_edge(
    "jd_parser",
    "candidate_extractor"
)

builder.add_edge(
    "candidate_extractor",
    "jd_extractor"
)

builder.add_edge(
    "jd_extractor",
    "semantic_matching"
)

builder.add_edge(
    "semantic_matching",
    "ats_scoring"
)

builder.add_edge(
    "ats_scoring",
    "interview"
)

builder.add_edge(
    "ats_scoring",
    "interview"
)

builder.add_edge(
    "interview",
    "recommendation"
)

builder.add_edge(
    "recommendation",
    "report"
)

builder.add_edge(
    "report",
    END
)
graph = builder.compile()