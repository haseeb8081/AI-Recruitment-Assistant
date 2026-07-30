from pydantic import BaseModel
from typing import List


class InterviewQuestions(BaseModel):
    category
    skill
    difficulty
    question