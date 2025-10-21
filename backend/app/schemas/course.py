from pydantic import BaseModel
from typing import List, Optional

class TopicBase(BaseModel):
    title: str
    description: Optional[str] = None
    difficulty: str
    duration: str
    order: int

class TopicCreate(TopicBase):
    course_id: int

class TopicResponse(TopicBase):
    id: int
    course_id: int
    
    class Config:
        from_attributes = True

class CourseBase(BaseModel):
    title: str
    description: Optional[str] = None
    instructor: Optional[str] = None
    level: str
    duration: str

class CourseCreate(CourseBase):
    pass

class CourseResponse(CourseBase):
    id: int
    rating: float
    topics: List[TopicResponse] = []
    
    class Config:
        from_attributes = True
