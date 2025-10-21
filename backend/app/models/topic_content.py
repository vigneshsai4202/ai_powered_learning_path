from sqlalchemy import Column, Integer, ForeignKey, Text, JSON
from sqlalchemy.orm import relationship
from ..core.database import Base

class TopicContent(Base):
    __tablename__ = "topic_contents"
    
    id = Column(Integer, primary_key=True, index=True)
    topic_id = Column(Integer, ForeignKey("topics.id"), nullable=False, unique=True)
    content_data = Column(JSON, nullable=False)
    
    # Relationship
    # topic = relationship("Topic", back_populates="content")
