from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional, List, Dict, Any

class UserBase(BaseModel):
    email: EmailStr
    name: str

class UserCreate(UserBase):
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class CourseSelect(BaseModel):
    course_name: str
    learning_mode: str = "ai-generated"  # 'ai-generated' or 'online-courses'

class UserResponse(UserBase):
    id: int
    level: int
    xp: int
    streak: int
    selected_course_id: Optional[int] = None
    learning_mode: Optional[str] = "ai-generated"
    is_active: bool
    created_at: datetime
    
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class CourseSetupResponse(BaseModel):
    mindmap: Optional[Dict[str, Any]] = None
    course_id: Optional[int] = None
    learning_mode: str
    message: str

class OnlineCourseItem(BaseModel):
    title: str
    provider: str
    instructor: str
    url: str
    rating: float
    students: int
    price: str
    duration: str
    level: str
    thumbnail: str

class OnlineCoursesResponse(BaseModel):
    category: str
    courses: List[OnlineCourseItem]

class TokenData(BaseModel):
    email: Optional[str] = None
