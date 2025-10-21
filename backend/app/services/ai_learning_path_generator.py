import os
import re
from typing import Dict, List
from dotenv import load_dotenv

load_dotenv()

try:
    import google.generativeai as genai
    GEMINI_AVAILABLE = True
except ImportError:
    GEMINI_AVAILABLE = False

class AILearningPathGenerator:
    """Generate intelligent learning paths using Gemini AI"""
    
    def __init__(self):
        self.use_ai = False
        if GEMINI_AVAILABLE:
            api_key = os.getenv('GEMINI_API_KEY', '')
            if api_key:
                try:
                    genai.configure(api_key=api_key)
                    self.model = genai.GenerativeModel('gemini-2.5-flash')
                    self.use_ai = True
                    print("[AI] Learning Path Generator using Gemini AI")
                except Exception as e:
                    print(f"[AI] Gemini setup failed: {e}")
    
    def generate_learning_path(self, course_name: str) -> List[Dict]:
        """Generate optimal learning path with prerequisites"""
        
        if self.use_ai:
            try:
                return self._generate_ai_path(course_name)
            except Exception as e:
                print(f"[AI] Path generation failed: {e}")
        
        return self._generate_template_path(course_name)
    
    def _generate_ai_path(self, course_name: str) -> List[Dict]:
        """Use Gemini AI to generate intelligent learning path"""
        
        prompt = f"""You are an expert curriculum designer. Create an optimal learning path for: {course_name}

Generate a structured learning path with 6-8 topics in the correct order, considering prerequisites.

For each topic, provide:
1. Topic name (concise, 2-4 words)
2. Description (one sentence)
3. Difficulty level (Beginner/Intermediate/Advanced)
4. Estimated duration (in minutes)
5. Prerequisites (list of topic names that must be completed first)

Format your response EXACTLY like this:

TOPIC 1:
Name: [Topic Name]
Description: [One sentence description]
Difficulty: [Beginner/Intermediate/Advanced]
Duration: [number] minutes
Prerequisites: None

TOPIC 2:
Name: [Topic Name]
Description: [One sentence description]
Difficulty: [Beginner/Intermediate/Advanced]
Duration: [number] minutes
Prerequisites: [Topic Name from previous topics, or None]

Continue for 6-8 topics total.

IMPORTANT:
- Start with fundamentals, progress to advanced
- Each topic should build on previous ones
- Use realistic durations (30-90 minutes per topic)
- Prerequisites must reference exact topic names from earlier in the list
- For {course_name}, include industry-relevant topics
"""
        
        try:
            print(f"[AI] Generating learning path for: {course_name}")
            response = self.model.generate_content(prompt)
            topics = self._parse_ai_path(response.text)
            print(f"[AI] Generated {len(topics)} topics")
            return topics
        except Exception as e:
            print(f"[AI] Error: {e}")
            return self._generate_template_path(course_name)
    
    def _parse_ai_path(self, ai_text: str) -> List[Dict]:
        """Parse AI response into structured topics"""
        
        topics = []
        topic_blocks = re.findall(r'TOPIC \d+:(.*?)(?=TOPIC \d+:|$)', ai_text, re.DOTALL | re.IGNORECASE)
        
        for block in topic_blocks:
            name_match = re.search(r'Name:\s*(.+)', block, re.IGNORECASE)
            desc_match = re.search(r'Description:\s*(.+)', block, re.IGNORECASE)
            diff_match = re.search(r'Difficulty:\s*(.+)', block, re.IGNORECASE)
            dur_match = re.search(r'Duration:\s*(\d+)', block, re.IGNORECASE)
            prereq_match = re.search(r'Prerequisites:\s*(.+)', block, re.IGNORECASE)
            
            if name_match and desc_match:
                prereq_text = prereq_match.group(1).strip() if prereq_match else "None"
                prerequisites = [] if prereq_text.lower() == "none" else [p.strip() for p in prereq_text.split(',')]
                
                topics.append({
                    "label": name_match.group(1).strip(),
                    "description": desc_match.group(1).strip(),
                    "difficulty": diff_match.group(1).strip() if diff_match else "Intermediate",
                    "duration": f"{dur_match.group(1)} min" if dur_match else "45 min",
                    "prerequisites": prerequisites
                })
        
        if len(topics) < 3:
            raise Exception("Failed to parse AI response")
        
        return topics
    
    def _generate_template_path(self, course_name: str) -> List[Dict]:
        """Fallback template-based learning paths"""
        
        course_lower = course_name.lower()
        
        if "machine learning" in course_lower or "ml" in course_lower:
            return [
                {"label": "Python Fundamentals", "description": "Learn Python basics required for ML", "difficulty": "Beginner", "duration": "60 min", "prerequisites": []},
                {"label": "NumPy & Pandas", "description": "Master data manipulation libraries", "difficulty": "Beginner", "duration": "50 min", "prerequisites": ["Python Fundamentals"]},
                {"label": "Introduction to ML", "description": "Understand ML concepts and types", "difficulty": "Beginner", "duration": "40 min", "prerequisites": ["NumPy & Pandas"]},
                {"label": "Supervised Learning", "description": "Learn classification and regression", "difficulty": "Intermediate", "duration": "60 min", "prerequisites": ["Introduction to ML"]},
                {"label": "Model Evaluation", "description": "Evaluate and validate ML models", "difficulty": "Intermediate", "duration": "50 min", "prerequisites": ["Supervised Learning"]},
                {"label": "Unsupervised Learning", "description": "Explore clustering and dimensionality reduction", "difficulty": "Intermediate", "duration": "55 min", "prerequisites": ["Model Evaluation"]},
                {"label": "Neural Networks", "description": "Introduction to deep learning", "difficulty": "Advanced", "duration": "70 min", "prerequisites": ["Supervised Learning"]},
                {"label": "Model Deployment", "description": "Deploy ML models to production", "difficulty": "Advanced", "duration": "60 min", "prerequisites": ["Model Evaluation", "Neural Networks"]}
            ]
        
        elif "python" in course_lower:
            return [
                {"label": "Python Basics", "description": "Variables, data types, and operators", "difficulty": "Beginner", "duration": "40 min", "prerequisites": []},
                {"label": "Control Flow", "description": "If statements, loops, and logic", "difficulty": "Beginner", "duration": "45 min", "prerequisites": ["Python Basics"]},
                {"label": "Functions", "description": "Define and use functions", "difficulty": "Beginner", "duration": "50 min", "prerequisites": ["Control Flow"]},
                {"label": "Data Structures", "description": "Lists, tuples, dictionaries, sets", "difficulty": "Intermediate", "duration": "60 min", "prerequisites": ["Functions"]},
                {"label": "OOP Concepts", "description": "Classes, objects, and inheritance", "difficulty": "Intermediate", "duration": "70 min", "prerequisites": ["Data Structures"]},
                {"label": "File Handling", "description": "Read and write files", "difficulty": "Intermediate", "duration": "40 min", "prerequisites": ["OOP Concepts"]},
                {"label": "Error Handling", "description": "Exception handling and debugging", "difficulty": "Intermediate", "duration": "45 min", "prerequisites": ["File Handling"]},
                {"label": "Advanced Python", "description": "Decorators, generators, context managers", "difficulty": "Advanced", "duration": "80 min", "prerequisites": ["Error Handling"]}
            ]
        
        elif "web" in course_lower:
            return [
                {"label": "HTML Fundamentals", "description": "Structure web pages with HTML", "difficulty": "Beginner", "duration": "40 min", "prerequisites": []},
                {"label": "CSS Styling", "description": "Style and layout with CSS", "difficulty": "Beginner", "duration": "50 min", "prerequisites": ["HTML Fundamentals"]},
                {"label": "Responsive Design", "description": "Create mobile-friendly layouts", "difficulty": "Intermediate", "duration": "55 min", "prerequisites": ["CSS Styling"]},
                {"label": "JavaScript Basics", "description": "Programming fundamentals in JS", "difficulty": "Beginner", "duration": "60 min", "prerequisites": ["HTML Fundamentals"]},
                {"label": "DOM Manipulation", "description": "Interact with web page elements", "difficulty": "Intermediate", "duration": "50 min", "prerequisites": ["JavaScript Basics"]},
                {"label": "Async JavaScript", "description": "Promises, async/await, fetch API", "difficulty": "Intermediate", "duration": "60 min", "prerequisites": ["DOM Manipulation"]},
                {"label": "Backend Development", "description": "Server-side programming with Node.js", "difficulty": "Advanced", "duration": "70 min", "prerequisites": ["Async JavaScript"]},
                {"label": "REST APIs", "description": "Build and consume RESTful APIs", "difficulty": "Advanced", "duration": "65 min", "prerequisites": ["Backend Development"]}
            ]
        
        else:
            return [
                {"label": f"Introduction to {course_name}", "description": f"Fundamentals of {course_name}", "difficulty": "Beginner", "duration": "45 min", "prerequisites": []},
                {"label": "Core Concepts", "description": "Essential concepts and principles", "difficulty": "Beginner", "duration": "50 min", "prerequisites": [f"Introduction to {course_name}"]},
                {"label": "Practical Applications", "description": "Apply concepts to real problems", "difficulty": "Intermediate", "duration": "60 min", "prerequisites": ["Core Concepts"]},
                {"label": "Advanced Techniques", "description": "Master advanced methods", "difficulty": "Intermediate", "duration": "70 min", "prerequisites": ["Practical Applications"]},
                {"label": "Best Practices", "description": "Industry standards and patterns", "difficulty": "Advanced", "duration": "55 min", "prerequisites": ["Advanced Techniques"]},
                {"label": "Real-World Projects", "description": "Build production-ready projects", "difficulty": "Advanced", "duration": "90 min", "prerequisites": ["Best Practices"]}
            ]
