from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .api import auth, courses, quiz, progress, mindmap, topic
from .core.database import engine, Base
from .models import user, course, quiz as quiz_model, progress as progress_model, online_course

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI Learn API",
    description="Backend API for AI-Powered Adaptive Learning Platform",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(courses.router)
app.include_router(quiz.router)
app.include_router(progress.router)
app.include_router(mindmap.router)
app.include_router(topic.router)

@app.get("/")
async def root():
    return {"message": "AI Learn API - Adaptive Learning Platform"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}
