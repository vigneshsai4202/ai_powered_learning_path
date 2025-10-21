from sqlalchemy import Column, Integer, String, Text, Float
from ..core.database import Base

class OnlineCourse(Base):
    __tablename__ = "online_courses"
    
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    description = Column(Text)
    provider = Column(String)  # Udemy, Coursera, edX, etc.
    url = Column(String)
    rating = Column(Float, default=0.0)
    students = Column(Integer, default=0)
    price = Column(String)
    duration = Column(String)
    level = Column(String)
    category = Column(String)  # ML, Python, Web Dev, etc.
    thumbnail = Column(String)
