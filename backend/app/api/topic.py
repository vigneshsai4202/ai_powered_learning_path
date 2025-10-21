from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..core.database import get_db
from ..services.topic_content_generator import TopicContentGenerator
from ..utils.auth import get_current_user
from ..models.user import User
from ..models.course import Topic

router = APIRouter(prefix="/topic", tags=["Topic"])

@router.get("/{topic_id}/content")
async def get_topic_content(
    topic_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    from ..models.topic_content import TopicContent
    
    topic = db.query(Topic).filter(Topic.id == topic_id).first()
    if not topic:
        return {"error": "Topic not found"}
    
    # Check if content already exists in database
    saved_content = db.query(TopicContent).filter(TopicContent.topic_id == topic_id).first()
    
    if saved_content:
        print(f"[DB] Loading saved content for: {topic.title}")
        return {
            "topic_id": topic.id,
            "topic_title": topic.title,
            "difficulty": topic.difficulty,
            "duration": topic.duration,
            "content": saved_content.content_data
        }
    
    # Generate new content
    course_name = topic.course.title if topic.course else "General"
    
    print(f"\n=== Generating NEW content for Topic ID: {topic_id} ===")
    print(f"Topic Title: {topic.title}")
    print(f"Course: {course_name}")
    print(f"Difficulty: {topic.difficulty}\n")
    
    generator = TopicContentGenerator()
    content = generator.generate_topic_content(
        topic.title,
        course_name,
        topic.difficulty
    )
    
    # Save content to database
    new_content = TopicContent(
        topic_id=topic_id,
        content_data=content
    )
    db.add(new_content)
    db.commit()
    print(f"[DB] Saved content for: {topic.title}")
    
    return {
        "topic_id": topic.id,
        "topic_title": topic.title,
        "difficulty": topic.difficulty,
        "duration": topic.duration,
        "content": content
    }
