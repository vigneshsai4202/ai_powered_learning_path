from sqlalchemy import Column, Integer, String, Text, Float, ForeignKey
from sqlalchemy.orm import relationship
from ..core.database import Base

class Course(Base):
    __tablename__ = "courses"
    
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    description = Column(Text)
    instructor = Column(String)
    level = Column(String)
    duration = Column(String)
    rating = Column(Float, default=0.0)
    
    topics = relationship("Topic", back_populates="course", cascade="all, delete-orphan")

class Topic(Base):
    __tablename__ = "topics"
    
    id = Column(Integer, primary_key=True, index=True)
    course_id = Column(Integer, ForeignKey("courses.id"), nullable=False)
    title = Column(String, nullable=False)
    description = Column(Text)
    difficulty = Column(String)
    duration = Column(String)
    order = Column(Integer)
    
    course = relationship("Course", back_populates="topics")
    dependencies = relationship("TopicDependency", foreign_keys="TopicDependency.topic_id", back_populates="topic")
    # quizzes = relationship("Quiz", back_populates="topic", cascade="all, delete-orphan")

class TopicDependency(Base):
    __tablename__ = "topic_dependencies"
    
    id = Column(Integer, primary_key=True, index=True)
    topic_id = Column(Integer, ForeignKey("topics.id"), nullable=False)
    prerequisite_id = Column(Integer, ForeignKey("topics.id"), nullable=False)
    dependency_type = Column(String, default="prerequisite")
    
    topic = relationship("Topic", foreign_keys=[topic_id])
    prerequisite = relationship("Topic", foreign_keys=[prerequisite_id])
