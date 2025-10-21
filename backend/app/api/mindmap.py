from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..core.database import get_db
from ..services.content_generator import ContentGenerator
from ..services.ai_learning_path_generator import AILearningPathGenerator
from ..services.online_course_service import OnlineCourseService
from ..utils.auth import get_current_user
from ..models.user import User
from ..models.course import Course, Topic

router = APIRouter(prefix="/mindmap", tags=["Mindmap"])

@router.get("/")
async def get_mindmap(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    learning_mode = current_user.learning_mode or "ai-generated"
    
    if learning_mode == "online-courses":
        return {
            "course_id": None,
            "course_title": "Online Courses",
            "learning_mode": "online-courses",
            "mindmap": None
        }
    
    if not current_user.selected_course_id:
        return {"error": "No course selected"}
    
    course = db.query(Course).filter(Course.id == current_user.selected_course_id).first()
    if not course:
        return {"error": "Course not found"}
    
    # Get or generate topics
    topics = db.query(Topic).filter(Topic.course_id == course.id).order_by(Topic.order).all()
    
    # If no topics exist, generate them using AI
    if not topics:
        print(f"[AI] Generating learning path for: {course.title}")
        path_generator = AILearningPathGenerator()
        topic_data = path_generator.generate_learning_path(course.title)
        
        for idx, topic_info in enumerate(topic_data, 1):
            topic = Topic(
                course_id=course.id,
                title=topic_info["label"],
                description=topic_info["description"],
                difficulty=topic_info["difficulty"],
                duration=topic_info["duration"],
                order=idx
            )
            db.add(topic)
        
        db.commit()
        topics = db.query(Topic).filter(Topic.course_id == course.id).order_by(Topic.order).all()
    
    # Build mindmap with actual database topic IDs
    mindmap = {
        "nodes": [
            {
                "id": topic.id,
                "label": topic.title,
                "level": 1 if topic.difficulty == "Beginner" else 2 if topic.difficulty == "Intermediate" else 3,
                "progress": 0
            }
            for topic in topics
        ],
        "edges": []
    }
    
    return {
        "course_id": course.id,
        "course_title": course.title,
        "learning_mode": "ai-generated",
        "mindmap": mindmap
    }
