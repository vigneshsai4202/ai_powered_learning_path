from typing import Dict, List
import os
import re
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

try:
    import google.generativeai as genai
    GEMINI_AVAILABLE = True
except ImportError:
    GEMINI_AVAILABLE = False
from .advanced_content_generator import AdvancedContentGenerator

class TopicContentGenerator:
    """Generate detailed AI content for specific topics using Google Gemini AI"""
    
    # Cache for generated content
    _content_cache = {}
    
    def __init__(self):
        self.use_ai = False
        if GEMINI_AVAILABLE:
            api_key = os.getenv('GEMINI_API_KEY', '')
            if api_key:
                try:
                    genai.configure(api_key=api_key)
                    self.model = genai.GenerativeModel('gemini-2.5-flash')
                    self.use_ai = True
                    print("[AI] Using Gemini AI (gemini-2.5-flash) for detailed content generation")
                except Exception as e:
                    print(f"[AI] Gemini setup failed: {e}")
        
        if not self.use_ai:
            print("[AI] Using advanced template-based content generation")
    
    def _get_code_language(self, topic_title: str, course_name: str) -> str:
        """Determine appropriate programming language for code examples"""
        topic_lower = topic_title.lower()
        course_lower = course_name.lower()
        
        if "html" in topic_lower or "css" in topic_lower:
            return "HTML/CSS"
        elif "javascript" in topic_lower or "js" in topic_lower or "dom" in topic_lower:
            return "JavaScript"
        elif "backend" in topic_lower or "api" in topic_lower or "rest" in topic_lower:
            return "Node.js/Express"
        elif "python" in course_lower:
            return "Python"
        elif "machine learning" in course_lower or "ml" in course_lower:
            return "Python (scikit-learn/TensorFlow)"
        elif "web" in course_lower:
            return "JavaScript/HTML/CSS"
        else:
            return "Python"
    
    def generate_ai_content(self, topic_title: str, course_name: str, difficulty: str) -> Dict:
        """Generate comprehensive content using Gemini AI"""
        
        code_lang = self._get_code_language(topic_title, course_name)
        
        prompt = f"""You are an expert educational content creator and instructor specializing in {course_name}.

Create COMPREHENSIVE, DETAILED learning content for:

**Topic**: {topic_title}
**Course**: {course_name}
**Difficulty Level**: {difficulty}
**Code Language**: {code_lang}

Generate the following structured content in a clear format:

## 1. OVERVIEW
Write 4-5 sentences (150-200 words) explaining what {topic_title} is, why it's crucial in {course_name}, and what real-world problems it solves.

## 2. LEARNING OBJECTIVES
List exactly 5 specific, measurable objectives starting with "By the end of this module, you will be able to..."

## 3. CONTENT SECTIONS

### Section 1: Introduction and Fundamentals
Write 300-400 words explaining the basic concepts, terminology, and foundational knowledge. Include historical context if relevant.

### Section 2: Core Concepts and Theory
Write 300-400 words diving deep into theoretical aspects. Explain HOW and WHY things work with technical details.

### Section 3: Practical Implementation
Write 300-400 words showing step-by-step implementation. Include best practices and common patterns.

### Section 4: Advanced Techniques
Write 300-400 words covering advanced patterns, performance optimization, and professional techniques.

### Section 5: Real-World Applications
Write 300-400 words with concrete industry examples and case studies.

## 4. CODE EXAMPLES

### Example 1: Basic Implementation
**Title**: [Descriptive title]
**Description**: [2-3 sentences]
**Code**: [Complete, runnable {code_lang} code with comments - minimum 15 lines]

### Example 2: Intermediate Pattern
**Title**: [Descriptive title]
**Description**: [2-3 sentences]
**Code**: [Complete {code_lang} code - minimum 20 lines]

### Example 3: Advanced Real-World Example
**Title**: [Descriptive title]
**Description**: [2-3 sentences]
**Code**: [Complete {code_lang} code with error handling - minimum 25 lines]

## 5. PRACTICE EXERCISES

### Exercise 1 ({difficulty} Level)
**Question**: [Specific task]
**Hints**: [3 helpful hints]

### Exercise 2 (Intermediate Level)
**Question**: [More complex task]
**Hints**: [3 hints]

### Exercise 3 (Advanced Level)
**Question**: [Challenging scenario]
**Hints**: [3 strategic hints]

## 6. KEY TAKEAWAYS
List 7-10 bullet points summarizing important concepts and best practices.

## 7. RESOURCES
Provide 4 specific resources:
- Official Documentation: [Title]
- Video Tutorial: [Title]
- Interactive Practice: [Title]
- Article: [Title]

IMPORTANT:
- Write detailed, professional content for {difficulty} learners
- Include REAL, WORKING code in {code_lang}
- Be specific with technical details
- Make content practical and industry-relevant
- Ensure code examples are complete and properly formatted
- Write in clear paragraphs, not bullet points for content sections
"""
        
        try:
            print(f"\n[AI] Generating AI content for: {topic_title}")
            response = self.model.generate_content(prompt)
            content_text = response.text
            print(f"[AI] Generated {len(content_text)} characters of content")
            
            return self._parse_ai_response(content_text, topic_title, course_name, difficulty)
        except Exception as e:
            print(f"[AI] AI generation failed: {e}")
            return AdvancedContentGenerator.generate_rich_content(topic_title, course_name, difficulty)
    
    def _parse_ai_response(self, ai_text: str, topic_title: str, course_name: str, difficulty: str) -> Dict:
        """Parse AI response into structured format"""
        
        content = {
            "overview": "",
            "learning_objectives": [],
            "content_sections": [],
            "examples": [],
            "practice_exercises": [],
            "key_takeaways": [],
            "resources": []
        }
        
        # Extract overview
        overview_match = re.search(r'##\s*1\.\s*OVERVIEW\s*\n(.*?)(?=##\s*2\.)', ai_text, re.DOTALL | re.IGNORECASE)
        if overview_match:
            content["overview"] = overview_match.group(1).strip()
        
        # Extract learning objectives
        objectives_match = re.search(r'##\s*2\.\s*LEARNING OBJECTIVES\s*\n(.*?)(?=##\s*3\.)', ai_text, re.DOTALL | re.IGNORECASE)
        if objectives_match:
            objectives_text = objectives_match.group(1)
            objectives = re.findall(r'[-*•]\s*(.+)', objectives_text)
            content["learning_objectives"] = [obj.strip() for obj in objectives if obj.strip()]
        
        # Extract content sections
        sections_match = re.search(r'##\s*3\.\s*CONTENT SECTIONS\s*\n(.*?)(?=##\s*4\.)', ai_text, re.DOTALL | re.IGNORECASE)
        if sections_match:
            sections_text = sections_match.group(1)
            section_blocks = re.findall(r'###\s*Section\s*\d+:\s*(.+?)\n(.*?)(?=###\s*Section|\Z)', sections_text, re.DOTALL | re.IGNORECASE)
            for title, body in section_blocks:
                content["content_sections"].append({
                    "title": title.strip(),
                    "content": body.strip()
                })
        
        # Extract code examples
        examples_match = re.search(r'##\s*4\.\s*CODE EXAMPLES\s*\n(.*?)(?=##\s*5\.)', ai_text, re.DOTALL | re.IGNORECASE)
        if examples_match:
            examples_text = examples_match.group(1)
            example_blocks = re.findall(r'###\s*Example\s*\d+:.*?\n\*\*Title\*\*:\s*(.+?)\n\*\*Description\*\*:\s*(.+?)\n\*\*Code\*\*:\s*```.*?\n(.*?)```', examples_text, re.DOTALL | re.IGNORECASE)
            for title, desc, code in example_blocks:
                content["examples"].append({
                    "title": title.strip(),
                    "description": desc.strip(),
                    "code": code.strip()
                })
        
        # Extract practice exercises
        exercises_match = re.search(r'##\s*5\.\s*PRACTICE EXERCISES\s*\n(.*?)(?=##\s*6\.)', ai_text, re.DOTALL | re.IGNORECASE)
        if exercises_match:
            exercises_text = exercises_match.group(1)
            exercise_blocks = re.findall(r'###\s*Exercise\s*\d+.*?\((.*?)\)\s*\n\*\*Question\*\*:\s*(.+?)\n\*\*Hints\*\*:\s*(.*?)(?=###\s*Exercise|\Z)', exercises_text, re.DOTALL | re.IGNORECASE)
            for diff, question, hints_text in exercise_blocks:
                hints = re.findall(r'[-*•]\s*(.+)', hints_text)
                content["practice_exercises"].append({
                    "question": question.strip(),
                    "difficulty": diff.strip(),
                    "hints": [h.strip() for h in hints if h.strip()]
                })
        
        # Extract key takeaways
        takeaways_match = re.search(r'##\s*6\.\s*KEY TAKEAWAYS\s*\n(.*?)(?=##\s*7\.)', ai_text, re.DOTALL | re.IGNORECASE)
        if takeaways_match:
            takeaways_text = takeaways_match.group(1)
            takeaways = re.findall(r'[-*•]\s*(.+)', takeaways_text)
            content["key_takeaways"] = [t.strip() for t in takeaways if t.strip()]
        
        # Extract resources
        resources_match = re.search(r'##\s*7\.\s*RESOURCES\s*\n(.*?)$', ai_text, re.DOTALL | re.IGNORECASE)
        if resources_match:
            resources_text = resources_match.group(1)
            resource_lines = re.findall(r'[-*•]\s*(.+?):\s*(.+)', resources_text)
            for res_type, res_title in resource_lines:
                content["resources"].append({
                    "type": res_type.strip(),
                    "title": res_title.strip(),
                    "url": "#"
                })
        
        # Fallback to advanced templates if parsing failed
        if not content["learning_objectives"] or not content["content_sections"]:
            print("[AI] AI parsing incomplete, using advanced templates")
            return AdvancedContentGenerator.generate_rich_content(topic_title, course_name, difficulty)
        
        return content
    
    def generate_topic_content(self, topic_title: str, course_name: str = "", difficulty: str = "Intermediate") -> Dict:
        """Main method to generate content - uses AI if available, otherwise advanced templates"""
        
        # Check cache first
        cache_key = f"{course_name}:{topic_title}:{difficulty}"
        if cache_key in TopicContentGenerator._content_cache:
            print(f"[AI] Using cached content for: {topic_title}")
            return TopicContentGenerator._content_cache[cache_key]
        
        # Generate new content
        if self.use_ai and course_name:
            try:
                content = self.generate_ai_content(topic_title, course_name, difficulty)
                TopicContentGenerator._content_cache[cache_key] = content
                return content
            except Exception as e:
                print(f"[AI] AI generation error: {e}")
        
        # Fallback to templates
        if course_name:
            content = AdvancedContentGenerator.generate_rich_content(topic_title, course_name, difficulty)
        else:
            content = AdvancedContentGenerator.generate_rich_content(topic_title, "General", difficulty)
        
        TopicContentGenerator._content_cache[cache_key] = content
        return content
