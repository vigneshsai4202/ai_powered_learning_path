from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..core.database import get_db
from ..models.quiz import Quiz, Question, QuizAttempt
from ..models.progress import UserProgress
from ..models.course import Topic
from ..schemas.quiz import QuizSubmission, QuizResult
from ..services.ai_engine import AIEngine
from ..utils.auth import get_current_user
from ..models.user import User

router = APIRouter(prefix="/quiz", tags=["Quiz"])

@router.post("/submit", response_model=QuizResult)
async def submit_quiz(
    submission: QuizSubmission,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    quiz = db.query(Quiz).filter(Quiz.id == submission.quiz_id).first()
    if not quiz:
        raise HTTPException(status_code=404, detail="Quiz not found")
    
    questions = db.query(Question).filter(Question.quiz_id == quiz.id).all()
    correct = sum(1 for q in questions if submission.answers.get(q.id) == q.correct_answer)
    score = (correct / len(questions)) * 100
    
    attempt = QuizAttempt(
        user_id=current_user.id,
        quiz_id=quiz.id,
        score=score,
        answers=submission.answers
    )
    db.add(attempt)
    
    progress = db.query(UserProgress).filter(
        UserProgress.user_id == current_user.id,
        UserProgress.topic_id == quiz.topic_id
    ).first()
    
    if not progress:
        progress = UserProgress(user_id=current_user.id, topic_id=quiz.topic_id)
        db.add(progress)
    
    attempts = db.query(QuizAttempt).filter(
        QuizAttempt.user_id == current_user.id,
        QuizAttempt.quiz_id == quiz.id
    ).count()
    
    # Get topic for difficulty
    topic = db.query(Topic).filter(Topic.id == quiz.topic_id).first()
    
    # Advanced mastery calculation
    ai_engine = AIEngine()
    new_mastery = ai_engine.calculate_mastery(
        progress.mastery_level, 
        score, 
        attempts + 1,
        time_spent=0,  # Can track from frontend
        difficulty=topic.difficulty if topic else "Intermediate"
    )
    progress.mastery_level = new_mastery
    progress.status = "completed" if new_mastery >= 80 else "in_progress"
    
    current_user.xp += int(score / 2)
    
    db.commit()
    
    feedback = ai_engine.generate_feedback(score, new_mastery, attempts + 1)
    
    return QuizResult(
        score=score,
        correct_answers=correct,
        total_questions=len(questions),
        mastery_level=new_mastery,
        feedback=feedback
    )
