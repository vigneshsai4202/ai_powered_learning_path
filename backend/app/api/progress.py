from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from ..core.database import get_db
from ..models.progress import UserProgress
from ..schemas.progress import ProgressResponse, RecommendationResponse
from ..services.ai_engine import AIEngine
from ..utils.auth import get_current_user
from ..models.user import User

router = APIRouter(prefix="/progress", tags=["Progress"])

@router.get("/", response_model=List[ProgressResponse])
async def get_user_progress(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return db.query(UserProgress).filter(UserProgress.user_id == current_user.id).all()

@router.get("/recommendations", response_model=List[RecommendationResponse])
async def get_recommendations(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return AIEngine.get_recommendations(db, current_user.id)
