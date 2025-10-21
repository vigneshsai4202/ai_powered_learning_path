from pydantic import BaseModel
from datetime import datetime

class ProgressResponse(BaseModel):
    id: int
    user_id: int
    topic_id: int
    mastery_level: float
    status: str
    last_accessed: datetime
    
    class Config:
        from_attributes = True

class RecommendationResponse(BaseModel):
    topic_id: int
    topic_title: str
    reason: str
    priority: int
    estimated_time: str
