from pydantic import BaseModel
from typing import List, Dict
from datetime import datetime

class QuestionBase(BaseModel):
    question_text: str
    options: List[str]
    correct_answer: int
    explanation: str

class QuestionCreate(QuestionBase):
    quiz_id: int

class QuestionResponse(QuestionBase):
    id: int
    
    class Config:
        from_attributes = True

class QuizSubmission(BaseModel):
    quiz_id: int
    answers: Dict[int, int]

class QuizResult(BaseModel):
    score: float
    correct_answers: int
    total_questions: int
    mastery_level: float
    feedback: str
