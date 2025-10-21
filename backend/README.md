# AI Learn Backend API

FastAPI backend for AI-Powered Adaptive Learning Platform with PostgreSQL, JWT authentication, and AI-driven recommendations.

## Features

- **JWT Authentication** - Secure user registration and login
- **Adaptive Learning** - AI-powered mastery calculation
- **Progress Tracking** - Real-time user progress monitoring
- **AI Recommendations** - Personalized learning path suggestions
- **Quiz System** - Interactive assessments with instant feedback
- **Gamification** - XP, levels, streaks, and achievements
- **Course Management** - CRUD operations for courses and topics
- **Topic Dependencies** - Prerequisite-based learning paths

## Tech Stack

- FastAPI (async)
- PostgreSQL + SQLAlchemy ORM
- JWT authentication
- Pydantic validation
- NumPy/Pandas for AI engine

## Setup

### 1. Install Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 2. Configure Database

Create PostgreSQL database:
```sql
CREATE DATABASE ai_learn_db;
```

Update `.env` file with your database credentials.

### 3. Run Migrations

```bash
# Database tables are auto-created on first run
# For production, use Alembic migrations
```

### 4. Start Server

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

API will be available at: `http://localhost:8000`

## API Documentation

Interactive API docs: `http://localhost:8000/docs`

## API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login and get JWT token

### Courses
- `GET /courses/` - List all courses
- `GET /courses/{id}` - Get course details
- `GET /courses/{id}/topics` - Get course topics
- `POST /courses/` - Create course (admin)

### Quiz
- `POST /quiz/submit` - Submit quiz answers (protected)

### Progress
- `GET /progress/` - Get user progress (protected)
- `GET /progress/recommendations` - Get AI recommendations (protected)

## Project Structure

```
backend/
├── app/
│   ├── api/              # API endpoints
│   │   ├── auth.py
│   │   ├── courses.py
│   │   ├── quiz.py
│   │   └── progress.py
│   ├── core/             # Core configuration
│   │   ├── config.py
│   │   ├── database.py
│   │   └── security.py
│   ├── models/           # SQLAlchemy models
│   │   ├── user.py
│   │   ├── course.py
│   │   ├── quiz.py
│   │   └── progress.py
│   ├── schemas/          # Pydantic schemas
│   │   ├── user.py
│   │   ├── course.py
│   │   ├── quiz.py
│   │   └── progress.py
│   ├── services/         # Business logic
│   │   └── ai_engine.py
│   ├── utils/            # Utilities
│   │   └── auth.py
│   └── main.py           # FastAPI app
├── requirements.txt
├── .env
└── README.md
```

## AI Engine

The AI engine provides:

1. **Mastery Calculation** - Adaptive algorithm based on quiz performance
2. **Recommendations** - Personalized topic suggestions based on progress
3. **Feedback Generation** - Context-aware learning feedback
4. **Achievement Detection** - Automatic achievement unlocking

## Authentication

All protected endpoints require JWT token in Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## Example Usage

### Register User
```bash
curl -X POST http://localhost:8000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","name":"John Doe","password":"secret123"}'
```

### Login
```bash
curl -X POST http://localhost:8000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"secret123"}'
```

### Submit Quiz
```bash
curl -X POST http://localhost:8000/quiz/submit \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"quiz_id":1,"answers":{"1":2,"2":1,"3":0}}'
```

## Database Schema

- **users** - User accounts and gamification data
- **courses** - Course information
- **topics** - Course topics with dependencies
- **quizzes** - Quiz metadata
- **questions** - Quiz questions and answers
- **quiz_attempts** - User quiz submissions
- **user_progress** - Topic mastery tracking
- **achievements** - Achievement definitions
- **user_achievements** - Unlocked achievements

## License

MIT License
