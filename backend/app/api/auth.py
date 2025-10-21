from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from datetime import timedelta
from ..core.database import get_db
from ..core.security import verify_password, get_password_hash, create_access_token
from ..core.config import settings
from ..models.user import User
from ..schemas.user import UserCreate, UserLogin, UserResponse, Token, CourseSelect, CourseSetupResponse, OnlineCoursesResponse
from ..services.online_course_service import OnlineCourseService
from ..services.content_generator import ContentGenerator
from ..utils.auth import get_current_user

router = APIRouter(prefix="/auth", tags=["Authentication"])

@router.post("/register", response_model=UserResponse)
async def register(user: UserCreate, db: Session = Depends(get_db)):
    existing = db.query(User).filter(User.email == user.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    db_user = User(
        email=user.email,
        name=user.name,
        hashed_password=get_password_hash(user.password)
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

@router.post("/login", response_model=Token)
async def login(credentials: UserLogin, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == credentials.email).first()
    if not user or not verify_password(credentials.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    access_token = create_access_token(
        data={"sub": user.email},
        expires_delta=timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    )
    
    return {
        "access_token": access_token,
        "token_type": "bearer"
    }

@router.get("/me", response_model=UserResponse)
async def get_current_user_info(current_user: User = Depends(get_current_user)):
    return current_user

@router.post("/select-course", response_model=CourseSetupResponse)
async def select_course(
    course_data: CourseSelect,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # Update user's learning mode and selected course
    current_user.learning_mode = course_data.learning_mode
    
    if course_data.learning_mode == "ai-generated":
        # Generate AI course content and mindmap
        course = ContentGenerator.generate_course_content(db, course_data.course_name)
        mindmap = ContentGenerator.generate_mindmap(course_data.course_name)
        current_user.selected_course_id = course.id
        db.commit()
        
        return {
            "mindmap": mindmap,
            "course_id": course.id,
            "learning_mode": "ai-generated",
            "message": f"AI course '{course.title}' generated with {len(mindmap['nodes'])} topics"
        }
    else:
        # Return online courses - no mindmap generation
        db.commit()
        return {
            "mindmap": None,
            "course_id": None,
            "learning_mode": "online-courses",
            "message": "Switched to online courses mode"
        }

@router.get("/online-courses/{category}", response_model=OnlineCoursesResponse)
async def get_online_courses(
    category: str,
    current_user: User = Depends(get_current_user)
):
    courses = OnlineCourseService.get_courses_by_category(category)
    return {
        "category": category,
        "courses": courses
    }
