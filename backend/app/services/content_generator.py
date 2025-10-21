import json
from typing import Dict, List
from sqlalchemy.orm import Session
from ..models.course import Course, Topic
from ..models.quiz import Quiz, Question

class ContentGenerator:
    
    @staticmethod
    def generate_mindmap(course_name: str) -> Dict:
        """Generate mindmap structure for a course"""
        
        course_lower = course_name.lower()
        
        # AI-generated mindmap templates
        if "machine learning" in course_lower or "ml" in course_lower:
            return {
                "title": course_name,
                "nodes": [
                    {"id": 1, "label": "Introduction to ML", "level": 1, "children": [2, 3]},
                    {"id": 2, "label": "Supervised Learning", "level": 2, "children": [4, 5]},
                    {"id": 3, "label": "Unsupervised Learning", "level": 2, "children": [6, 7]},
                    {"id": 4, "label": "Classification", "level": 3, "children": []},
                    {"id": 5, "label": "Regression", "level": 3, "children": []},
                    {"id": 6, "label": "Clustering", "level": 3, "children": []},
                    {"id": 7, "label": "Dimensionality Reduction", "level": 3, "children": []},
                ]
            }
        elif "python" in course_lower:
            return {
                "title": course_name,
                "nodes": [
                    {"id": 1, "label": "Python Basics", "level": 1, "children": [2, 3]},
                    {"id": 2, "label": "Data Structures", "level": 2, "children": [4, 5]},
                    {"id": 3, "label": "OOP Concepts", "level": 2, "children": [6]},
                    {"id": 4, "label": "Lists & Tuples", "level": 3, "children": []},
                    {"id": 5, "label": "Dictionaries", "level": 3, "children": []},
                    {"id": 6, "label": "Classes & Objects", "level": 3, "children": []},
                ]
            }
        elif "web" in course_lower or "html" in course_lower or "javascript" in course_lower:
            return {
                "title": course_name,
                "nodes": [
                    {"id": 1, "label": "HTML & CSS", "level": 1, "children": [2, 3]},
                    {"id": 2, "label": "JavaScript", "level": 2, "children": [4, 5]},
                    {"id": 3, "label": "Backend Development", "level": 2, "children": [6]},
                    {"id": 4, "label": "DOM Manipulation", "level": 3, "children": []},
                    {"id": 5, "label": "Async Programming", "level": 3, "children": []},
                    {"id": 6, "label": "REST APIs", "level": 3, "children": []},
                ]
            }
        elif "data" in course_lower:
            return {
                "title": course_name,
                "nodes": [
                    {"id": 1, "label": "Data Fundamentals", "level": 1, "children": [2, 3]},
                    {"id": 2, "label": "Data Analysis", "level": 2, "children": [4, 5]},
                    {"id": 3, "label": "Data Visualization", "level": 2, "children": [6]},
                    {"id": 4, "label": "Pandas & NumPy", "level": 3, "children": []},
                    {"id": 5, "label": "Statistical Analysis", "level": 3, "children": []},
                    {"id": 6, "label": "Matplotlib & Seaborn", "level": 3, "children": []},
                ]
            }
        else:
            # Generic template for any course
            return {
                "title": course_name,
                "nodes": [
                    {"id": 1, "label": f"Introduction to {course_name}", "level": 1, "children": [2, 3]},
                    {"id": 2, "label": "Fundamentals", "level": 2, "children": [4, 5]},
                    {"id": 3, "label": "Advanced Concepts", "level": 2, "children": [6]},
                    {"id": 4, "label": "Core Principles", "level": 3, "children": []},
                    {"id": 5, "label": "Practical Applications", "level": 3, "children": []},
                    {"id": 6, "label": "Real-world Projects", "level": 3, "children": []},
                ]
            }
    
    @staticmethod
    def generate_course_content(db: Session, course_name: str) -> Course:
        """Generate complete course with topics and quizzes"""
        
        # Check if course exists
        existing = db.query(Course).filter(Course.title.ilike(f"%{course_name}%")).first()
        if existing:
            return existing
        
        # Generate course
        course = Course(
            title=course_name.title(),
            description=f"Comprehensive {course_name} course with AI-generated content",
            instructor="AI Instructor",
            level="Intermediate",
            duration="8 weeks",
            rating=4.8
        )
        db.add(course)
        db.flush()
        
        # Generate topics based on mindmap
        mindmap = ContentGenerator.generate_mindmap(course_name)
        
        for idx, node in enumerate(mindmap["nodes"], 1):
            topic = Topic(
                course_id=course.id,
                title=node["label"],
                description=f"Learn about {node['label']} in depth",
                difficulty="Beginner" if node["level"] == 1 else "Intermediate" if node["level"] == 2 else "Advanced",
                duration=f"{30 + idx * 10} min",
                order=idx
            )
            db.add(topic)
            db.flush()
            
            # Generate quiz for each topic
            quiz = Quiz(
                topic_id=topic.id,
                title=f"{node['label']} Quiz"
            )
            db.add(quiz)
            db.flush()
            
            # Generate questions
            questions = ContentGenerator.generate_questions(node["label"])
            for q in questions:
                question = Question(
                    quiz_id=quiz.id,
                    question_text=q["question"],
                    options=q["options"],
                    correct_answer=q["correct"],
                    explanation=q["explanation"]
                )
                db.add(question)
        
        db.commit()
        db.refresh(course)
        return course
    
    @staticmethod
    def generate_questions(topic_name: str) -> List[Dict]:
        """Generate quiz questions for a topic"""
        
        # AI-generated question templates
        templates = {
            "Introduction to ML": [
                {
                    "question": "What is the primary goal of machine learning?",
                    "options": ["To replace humans", "To learn patterns from data", "To create robots", "To store data"],
                    "correct": 1,
                    "explanation": "Machine learning focuses on learning patterns from data to make predictions."
                },
                {
                    "question": "Which type of ML uses labeled data?",
                    "options": ["Unsupervised", "Supervised", "Reinforcement", "None"],
                    "correct": 1,
                    "explanation": "Supervised learning requires labeled training data."
                }
            ],
            "Supervised Learning": [
                {
                    "question": "What is classification in ML?",
                    "options": ["Predicting categories", "Predicting numbers", "Clustering data", "Reducing dimensions"],
                    "correct": 0,
                    "explanation": "Classification predicts discrete categories or classes."
                }
            ]
        }
        
        return templates.get(topic_name, templates["Introduction to ML"])
