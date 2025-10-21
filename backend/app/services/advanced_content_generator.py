from typing import Dict, List

class AdvancedContentGenerator:
    """Advanced template-based content generator with course-specific knowledge"""
    
    # Knowledge base for different courses
    COURSE_KNOWLEDGE = {
        "machine learning": {
            "introduction": {
                "overview": "Machine Learning is a subset of artificial intelligence that enables systems to learn and improve from experience without being explicitly programmed. It focuses on developing algorithms that can access data and use it to learn for themselves.",
                "key_concepts": ["Supervised Learning", "Unsupervised Learning", "Neural Networks", "Feature Engineering"],
                "applications": ["Image Recognition", "Natural Language Processing", "Recommendation Systems", "Predictive Analytics"]
            },
            "supervised learning": {
                "overview": "Supervised learning is a machine learning paradigm where the algorithm learns from labeled training data. The model learns to map inputs to outputs based on example input-output pairs.",
                "algorithms": ["Linear Regression", "Logistic Regression", "Decision Trees", "Random Forests", "Support Vector Machines"],
                "use_cases": ["Email spam detection", "Credit scoring", "Medical diagnosis", "Stock price prediction"]
            },
            "neural networks": {
                "overview": "Neural networks are computing systems inspired by biological neural networks. They consist of interconnected nodes (neurons) organized in layers that process information using dynamic state responses to external inputs.",
                "components": ["Input Layer", "Hidden Layers", "Output Layer", "Activation Functions", "Weights and Biases"],
                "types": ["Feedforward", "Convolutional (CNN)", "Recurrent (RNN)", "Long Short-Term Memory (LSTM)"]
            }
        },
        "python": {
            "introduction": {
                "overview": "Python is a high-level, interpreted programming language known for its simplicity and readability. It supports multiple programming paradigms and has a comprehensive standard library.",
                "key_concepts": ["Variables", "Data Types", "Control Flow", "Functions", "Object-Oriented Programming"],
                "applications": ["Web Development", "Data Science", "Automation", "Machine Learning", "Scientific Computing"]
            },
            "data structures": {
                "overview": "Data structures are specialized formats for organizing, processing, and storing data. Python provides built-in data structures that are efficient and easy to use.",
                "types": ["Lists", "Tuples", "Dictionaries", "Sets", "Arrays"],
                "operations": ["Insertion", "Deletion", "Searching", "Sorting", "Traversal"]
            }
        },
        "web development": {
            "html & css": {
                "overview": "HTML (HyperText Markup Language) and CSS (Cascading Style Sheets) are the foundational technologies for building web pages. HTML provides structure while CSS handles presentation and styling.",
                "key_concepts": ["Semantic HTML", "CSS Selectors", "Box Model", "Flexbox", "Grid Layout", "Responsive Design"],
                "technologies": ["HTML5", "CSS3", "Sass", "Bootstrap", "Tailwind CSS"]
            },
            "javascript": {
                "overview": "JavaScript is a versatile programming language that enables interactive web pages. It's an essential part of web development, allowing you to create dynamic content, control multimedia, and much more.",
                "key_concepts": ["Variables", "Functions", "DOM Manipulation", "Events", "Async/Await", "ES6+ Features"],
                "technologies": ["Vanilla JS", "jQuery", "React", "Vue", "Node.js"]
            },
            "backend development": {
                "overview": "Backend development focuses on server-side logic, databases, and APIs. It handles data processing, business logic, and communication between the frontend and database.",
                "key_concepts": ["REST APIs", "Databases", "Authentication", "Server Architecture", "Security"],
                "technologies": ["Node.js", "Express", "Python", "Django", "PostgreSQL", "MongoDB"]
            }
        }
    }
    
    @staticmethod
    def generate_rich_content(topic_title: str, course_name: str, difficulty: str) -> Dict:
        """Generate rich, contextual content based on course and topic"""
        
        course_lower = course_name.lower()
        topic_lower = topic_title.lower()
        
        # Get course-specific knowledge
        course_data = None
        for course_key in AdvancedContentGenerator.COURSE_KNOWLEDGE:
            if course_key in course_lower:
                course_data = AdvancedContentGenerator.COURSE_KNOWLEDGE[course_key]
                break
        
        # Get topic-specific knowledge
        topic_data = None
        if course_data:
            for topic_key in course_data:
                if topic_key in topic_lower or topic_lower in topic_key:
                    topic_data = course_data[topic_key]
                    break
        
        # Generate content based on available knowledge
        if topic_data:
            return AdvancedContentGenerator._generate_from_knowledge(
                topic_title, course_name, difficulty, topic_data
            )
        else:
            return AdvancedContentGenerator._generate_generic_content(
                topic_title, course_name, difficulty
            )
    
    @staticmethod
    def _generate_from_knowledge(topic_title: str, course_name: str, difficulty: str, knowledge: Dict) -> Dict:
        """Generate detailed content from knowledge base"""
        
        overview = knowledge.get("overview", f"Comprehensive guide to {topic_title} in {course_name}.")
        overview += f" This module is designed for {difficulty} level learners and provides hands-on experience with real-world applications. You'll gain practical skills that are immediately applicable to industry projects."
        
        content = {
            "overview": overview,
            "learning_objectives": [],
            "content_sections": [],
            "examples": [],
            "practice_exercises": [],
            "key_takeaways": [],
            "resources": []
        }
        
        # Learning objectives
        if "key_concepts" in knowledge:
            content["learning_objectives"] = [
                f"By the end of this module, you will understand the fundamentals of {topic_title} and its role in {course_name}",
                f"Master key concepts including: {', '.join(knowledge['key_concepts'][:3])}",
                f"Apply {topic_title} techniques to solve real-world problems in production environments",
                f"Build practical, industry-standard projects using {topic_title}",
                f"Analyze and optimize {topic_title} implementations for performance and scalability"
            ]
        else:
            content["learning_objectives"] = [
                f"By the end of this module, you will understand core concepts of {topic_title}",
                f"Apply {topic_title} principles in practical, real-world scenarios",
                f"Master fundamental techniques and best practices",
                f"Build confidence in implementing {topic_title} solutions",
                f"Debug and optimize {topic_title} code effectively"
            ]
        
        # Introduction section with expanded content
        intro_content = knowledge.get("overview", f"Welcome to {topic_title}.")
        intro_content += f"\n\nIn this comprehensive module, we'll explore {topic_title} from the ground up. Whether you're new to {course_name} or looking to deepen your expertise, this content is structured to build your knowledge progressively. We'll start with fundamental concepts, move through practical implementations, and finish with advanced techniques used in production systems.\n\nUnderstanding {topic_title} is crucial because it forms the foundation for many advanced topics in {course_name}. Industry professionals rely on these skills daily, and mastering them will significantly enhance your capabilities as a developer. Throughout this module, you'll encounter real-world examples, best practices, and common pitfalls to avoid."
        
        content["content_sections"].append({
            "title": "Introduction and Overview",
            "content": intro_content
        })
        
        # Content sections with detailed explanations
        if "algorithms" in knowledge:
            algo_content = f"{topic_title} encompasses several powerful algorithms that form the backbone of modern machine learning: {', '.join(knowledge['algorithms'])}. Each algorithm has unique strengths, computational characteristics, and is suited for different types of problems. Understanding when and how to apply each algorithm is crucial for effective problem-solving in real-world scenarios.\n\n"
            algo_content += f"Let's explore these algorithms in detail. Linear Regression is ideal for predicting continuous values and establishing relationships between variables. It's computationally efficient and provides interpretable results, making it perfect for baseline models. Decision Trees excel at classification tasks with highly interpretable results - you can literally draw out the decision-making process. They handle both numerical and categorical data naturally without requiring feature scaling.\n\n"
            algo_content += f"Random Forests take the concept further by combining multiple decision trees through ensemble learning. This approach dramatically improves accuracy and reduces overfitting by averaging predictions from many trees trained on different subsets of data. Support Vector Machines (SVMs) work exceptionally well for high-dimensional data and binary classification problems, finding the optimal hyperplane that maximizes the margin between classes.\n\n"
            algo_content += f"The choice of algorithm depends on multiple factors: data size (some algorithms don't scale well), feature types (numerical vs categorical), computational resources available, interpretability requirements, and the specific problem domain. In practice, data scientists experiment with multiple algorithms, use cross-validation to assess performance, and often ensemble different models to achieve optimal results. Understanding the mathematical foundations and practical limitations of each algorithm will make you a more effective practitioner."
            
            content["content_sections"].append({
                "title": "Core Algorithms and Techniques",
                "content": algo_content
            })
        
        if "components" in knowledge:
            comp_content = f"The architecture of {topic_title} consists of several interconnected components: {', '.join(knowledge['components'])}. Understanding how these components work together is essential for building robust, scalable systems.\n\n"
            comp_content += f"Each component plays a specific role in the overall system. They communicate through well-defined interfaces, allowing for modularity and maintainability. The input layer receives raw data and performs initial preprocessing. Hidden layers extract increasingly abstract features through hierarchical learning. The output layer produces final predictions or classifications. Activation functions introduce non-linearity, enabling the network to learn complex patterns. Weights and biases are the learnable parameters that get optimized during training.\n\n"
            comp_content += f"Modern implementations use sophisticated techniques like batch normalization, dropout for regularization, and advanced optimizers like Adam or RMSprop. Understanding these components deeply allows you to debug issues, optimize performance, and design custom architectures for specific problems. In production systems, you'll also need to consider components for model versioning, monitoring, and A/B testing."
            
            content["content_sections"].append({
                "title": "Key Components and Architecture",
                "content": comp_content
            })
        
        if "technologies" in knowledge:
            tech_content = f"Modern {topic_title} development utilizes a rich ecosystem of technologies: {', '.join(knowledge['technologies'])}. These tools provide robust frameworks and libraries that streamline development, enhance productivity, and enable rapid prototyping.\n\n"
            tech_content += f"Each technology in this stack serves a specific purpose. Frameworks provide high-level abstractions that handle common tasks automatically, allowing you to focus on business logic. Libraries offer pre-built components for data manipulation, visualization, and model training. Development tools include IDEs with intelligent code completion, debuggers, and profilers. Version control systems like Git enable collaboration and code management.\n\n"
            tech_content += f"Choosing the right technology stack depends on your project requirements, team expertise, and deployment environment. Some frameworks excel at rapid prototyping, while others are optimized for production performance. Understanding the strengths and limitations of each tool will help you make informed decisions. Stay updated with the latest developments in the ecosystem, as new tools and best practices emerge regularly."
            
            content["content_sections"].append({
                "title": "Technologies and Tools",
                "content": tech_content
            })
        
        if "use_cases" in knowledge:
            usecase_content = f"{topic_title} has transformed numerous industries through practical applications: {', '.join(knowledge['use_cases'])}. These real-world use cases demonstrate the practical value and versatility of this technology in solving complex business problems.\n\n"
            usecase_content += f"In each of these applications, {topic_title} provides unique advantages. Companies leverage these techniques to automate processes, gain insights from data, improve decision-making, and create innovative products. For example, in healthcare, these methods help diagnose diseases earlier and more accurately. In finance, they detect fraudulent transactions in real-time. In e-commerce, they power recommendation engines that drive sales.\n\n"
            usecase_content += f"Understanding these use cases helps you identify opportunities to apply {topic_title} in your own projects. Study successful implementations, learn from case studies, and experiment with similar problems. The skills you develop here are directly transferable to industry roles. Many companies are actively seeking professionals who can implement these solutions effectively. By mastering {topic_title}, you're positioning yourself for exciting career opportunities in data science, machine learning engineering, and AI development."
            
            content["content_sections"].append({
                "title": "Real-World Applications and Use Cases",
                "content": usecase_content
            })
        
        # Examples - Generate appropriate code based on topic
        content["examples"] = AdvancedContentGenerator._generate_code_examples(topic_title, course_name)
        
        # Practice exercises
        content["practice_exercises"] = [
            {
                "question": f"Implement a basic {topic_title} solution for a real-world problem",
                "difficulty": difficulty,
                "hints": [
                    "Start by understanding the problem requirements",
                    "Break down the solution into smaller components",
                    "Test each component independently before integration"
                ]
            },
            {
                "question": f"Optimize your {topic_title} implementation for better performance",
                "difficulty": "Advanced",
                "hints": [
                    "Profile your code to identify bottlenecks",
                    "Consider algorithmic complexity",
                    "Use appropriate data structures"
                ]
            }
        ]
        
        # Key takeaways
        if "key_concepts" in knowledge:
            content["key_takeaways"] = [f"Master {concept}" for concept in knowledge["key_concepts"][:5]]
        
        # Resources
        content["resources"] = [
            {"type": "Documentation", "title": f"Official {topic_title} Documentation", "url": "#"},
            {"type": "Tutorial", "title": f"Interactive {topic_title} Tutorial", "url": "#"},
            {"type": "Video", "title": f"{topic_title} Video Course", "url": "#"},
            {"type": "Practice", "title": f"{topic_title} Coding Challenges", "url": "#"}
        ]
        
        return content
    
    @staticmethod
    def _generate_code_examples(topic_title: str, course_name: str) -> List[Dict]:
        """Generate appropriate code examples based on topic and course"""
        topic_lower = topic_title.lower()
        course_lower = course_name.lower()
        
        # HTML & CSS examples
        if "html" in topic_lower or "css" in topic_lower:
            return [
                {
                    "title": "Basic HTML Structure",
                    "description": "A simple HTML page with semantic elements",
                    "code": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n    <title>My Page</title>\n</head>\n<body>\n    <header>\n        <h1>Welcome</h1>\n    </header>\n    <main>\n        <p>Content goes here</p>\n    </main>\n</body>\n</html>"
                },
                {
                    "title": "CSS Styling Example",
                    "description": "Modern CSS with Flexbox layout",
                    "code": ".container {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    min-height: 100vh;\n    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\n}\n\n.card {\n    background: white;\n    padding: 2rem;\n    border-radius: 10px;\n    box-shadow: 0 10px 30px rgba(0,0,0,0.2);\n}"
                }
            ]
        
        # JavaScript examples
        elif "javascript" in topic_lower or "js" in topic_lower:
            return [
                {
                    "title": "Basic JavaScript Functions",
                    "description": "Working with functions and arrays",
                    "code": "// Function to filter and map data\nconst processData = (items) => {\n    return items\n        .filter(item => item.active)\n        .map(item => ({\n            ...item,\n            displayName: item.name.toUpperCase()\n        }));\n};\n\nconst data = [\n    { id: 1, name: 'Item 1', active: true },\n    { id: 2, name: 'Item 2', active: false }\n];\n\nconsole.log(processData(data));"
                },
                {
                    "title": "Async/Await Example",
                    "description": "Fetching data from an API",
                    "code": "async function fetchUserData(userId) {\n    try {\n        const response = await fetch(`/api/users/${userId}`);\n        if (!response.ok) throw new Error('Failed to fetch');\n        \n        const data = await response.json();\n        return data;\n    } catch (error) {\n        console.error('Error:', error);\n        return null;\n    }\n}\n\n// Usage\nfetchUserData(123).then(user => console.log(user));"
                }
            ]
        
        # Backend/API examples
        elif "backend" in topic_lower or "api" in topic_lower:
            return [
                {
                    "title": "Express REST API",
                    "description": "Creating a simple REST endpoint",
                    "code": "const express = require('express');\nconst app = express();\n\napp.use(express.json());\n\n// GET endpoint\napp.get('/api/users', async (req, res) => {\n    const users = await db.query('SELECT * FROM users');\n    res.json(users);\n});\n\n// POST endpoint\napp.post('/api/users', async (req, res) => {\n    const { name, email } = req.body;\n    const user = await db.insert({ name, email });\n    res.status(201).json(user);\n});\n\napp.listen(3000, () => console.log('Server running'));"
                }
            ]
        
        # Python examples
        elif "python" in course_lower:
            return [
                {
                    "title": f"Basic {topic_title} Implementation",
                    "description": f"A foundational example demonstrating core concepts",
                    "code": f"# {topic_title} Example\nimport numpy as np\n\ndef {topic_title.lower().replace(' ', '_')}_example():\n    data = np.array([1, 2, 3, 4, 5])\n    result = data * 2\n    return result\n\nif __name__ == '__main__':\n    output = {topic_title.lower().replace(' ', '_')}_example()\n    print(f'Result: {{output}}')"
                },
                {
                    "title": f"Advanced {topic_title} Pattern",
                    "description": f"An advanced implementation showcasing best practices",
                    "code": f"class {topic_title.replace(' ', '')}:\n    def __init__(self, config):\n        self.config = config\n        self.data = []\n    \n    def process(self, input_data):\n        # Processing logic\n        return [x * 2 for x in input_data]\n    \n    def analyze(self):\n        # Analysis logic\n        return sum(self.data) / len(self.data) if self.data else 0"
                }
            ]
        
        # Machine Learning examples
        elif "machine learning" in course_lower or "ml" in course_lower:
            return [
                {
                    "title": f"{topic_title} Model",
                    "description": "Training a machine learning model",
                    "code": f"from sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\n\n# Prepare data\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)\n\n# Scale features\nscaler = StandardScaler()\nX_train_scaled = scaler.fit_transform(X_train)\nX_test_scaled = scaler.transform(X_test)\n\n# Train model\nmodel.fit(X_train_scaled, y_train)\n\n# Evaluate\nscore = model.score(X_test_scaled, y_test)\nprint(f'Accuracy: {{score:.2f}}')"
                }
            ]
        
        # Generic examples
        else:
            return [
                {
                    "title": f"Basic {topic_title} Example",
                    "description": "A simple implementation demonstrating fundamental concepts",
                    "code": f"# {topic_title} Implementation\ndef example():\n    # Your code here\n    pass"
                }
            ]
    
    @staticmethod
    def _generate_generic_content(topic_title: str, course_name: str, difficulty: str) -> Dict:
        """Generate generic but comprehensive content"""
        return {
            "overview": f"Master {topic_title} as part of your {course_name} journey. This comprehensive module covers essential concepts, practical applications, and hands-on exercises.",
            "learning_objectives": [
                f"Understand core principles of {topic_title}",
                f"Apply {topic_title} concepts to solve problems",
                f"Implement {topic_title} in real projects",
                f"Analyze and optimize {topic_title} solutions"
            ],
            "content_sections": [
                {
                    "title": "Introduction",
                    "content": f"{topic_title} is a fundamental concept in {course_name}. It provides essential tools and techniques for building robust solutions. Understanding this topic will enable you to tackle more advanced challenges with confidence."
                },
                {
                    "title": "Core Concepts",
                    "content": f"The key concepts in {topic_title} include understanding the underlying principles, recognizing patterns, and applying systematic approaches to problem-solving. These concepts form the foundation for advanced learning."
                },
                {
                    "title": "Practical Applications",
                    "content": f"{topic_title} has numerous real-world applications across various industries. From software development to data analysis, these skills are highly valuable and in-demand in today's technology landscape."
                }
            ],
            "examples": AdvancedContentGenerator._generate_code_examples(topic_title, course_name),
            "practice_exercises": [
                {
                    "question": f"Implement a solution using {topic_title}",
                    "difficulty": difficulty,
                    "hints": ["Break down the problem", "Start simple", "Test thoroughly"]
                }
            ],
            "key_takeaways": [
                f"Understand {topic_title} fundamentals",
                "Apply concepts practically",
                "Build real-world projects"
            ],
            "resources": [
                {"type": "Documentation", "title": f"{topic_title} Guide", "url": "#"},
                {"type": "Tutorial", "title": f"{topic_title} Tutorial", "url": "#"}
            ]
        }
