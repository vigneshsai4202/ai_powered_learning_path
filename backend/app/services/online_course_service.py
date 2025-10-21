from typing import List, Dict

class OnlineCourseService:
    """Service to provide curated online courses based on user's selected topic"""
    
    @staticmethod
    def get_courses_by_category(category: str) -> List[Dict]:
        """Return curated online courses matching the category"""
        
        # Course database - in production, this would come from a database or API
        courses_db = {
            "machine learning": [
                {
                    "title": "Machine Learning Specialization",
                    "provider": "Coursera",
                    "instructor": "Andrew Ng",
                    "url": "https://www.coursera.org/specializations/machine-learning-introduction",
                    "rating": 4.9,
                    "students": 500000,
                    "price": "Free (Audit)",
                    "duration": "3 months",
                    "level": "Beginner",
                    "thumbnail": "https://via.placeholder.com/300x200?text=ML+Specialization"
                },
                {
                    "title": "Deep Learning Specialization",
                    "provider": "Coursera",
                    "instructor": "Andrew Ng",
                    "url": "https://www.coursera.org/specializations/deep-learning",
                    "rating": 4.9,
                    "students": 400000,
                    "price": "$49/month",
                    "duration": "5 months",
                    "level": "Intermediate",
                    "thumbnail": "https://via.placeholder.com/300x200?text=Deep+Learning"
                },
                {
                    "title": "Machine Learning A-Z",
                    "provider": "Udemy",
                    "instructor": "Kirill Eremenko",
                    "url": "https://www.udemy.com/course/machinelearning/",
                    "rating": 4.5,
                    "students": 800000,
                    "price": "$84.99",
                    "duration": "44 hours",
                    "level": "All Levels",
                    "thumbnail": "https://via.placeholder.com/300x200?text=ML+A-Z"
                }
            ],
            "python": [
                {
                    "title": "Python for Everybody Specialization",
                    "provider": "Coursera",
                    "instructor": "Charles Severance",
                    "url": "https://www.coursera.org/specializations/python",
                    "rating": 4.8,
                    "students": 600000,
                    "price": "Free (Audit)",
                    "duration": "8 months",
                    "level": "Beginner",
                    "thumbnail": "https://via.placeholder.com/300x200?text=Python+for+Everybody"
                },
                {
                    "title": "Complete Python Bootcamp",
                    "provider": "Udemy",
                    "instructor": "Jose Portilla",
                    "url": "https://www.udemy.com/course/complete-python-bootcamp/",
                    "rating": 4.6,
                    "students": 1500000,
                    "price": "$84.99",
                    "duration": "22 hours",
                    "level": "All Levels",
                    "thumbnail": "https://via.placeholder.com/300x200?text=Python+Bootcamp"
                },
                {
                    "title": "Python 3 Programming Specialization",
                    "provider": "Coursera",
                    "instructor": "University of Michigan",
                    "url": "https://www.coursera.org/specializations/python-3-programming",
                    "rating": 4.7,
                    "students": 200000,
                    "price": "$49/month",
                    "duration": "5 months",
                    "level": "Intermediate",
                    "thumbnail": "https://via.placeholder.com/300x200?text=Python+3+Programming"
                }
            ],
            "web development": [
                {
                    "title": "The Complete Web Developer Bootcamp",
                    "provider": "Udemy",
                    "instructor": "Angela Yu",
                    "url": "https://www.udemy.com/course/the-complete-web-development-bootcamp/",
                    "rating": 4.7,
                    "students": 900000,
                    "price": "$84.99",
                    "duration": "65 hours",
                    "level": "All Levels",
                    "thumbnail": "https://via.placeholder.com/300x200?text=Web+Dev+Bootcamp"
                },
                {
                    "title": "Full-Stack Web Development with React",
                    "provider": "Coursera",
                    "instructor": "Hong Kong University",
                    "url": "https://www.coursera.org/specializations/full-stack-react",
                    "rating": 4.6,
                    "students": 150000,
                    "price": "$49/month",
                    "duration": "4 months",
                    "level": "Intermediate",
                    "thumbnail": "https://via.placeholder.com/300x200?text=React+Specialization"
                },
                {
                    "title": "The Web Developer Bootcamp 2024",
                    "provider": "Udemy",
                    "instructor": "Colt Steele",
                    "url": "https://www.udemy.com/course/the-web-developer-bootcamp/",
                    "rating": 4.7,
                    "students": 850000,
                    "price": "$84.99",
                    "duration": "74 hours",
                    "level": "Beginner",
                    "thumbnail": "https://via.placeholder.com/300x200?text=Web+Dev+2024"
                }
            ],
            "ui ux": [
                {
                    "title": "Google UX Design Professional Certificate",
                    "provider": "Coursera",
                    "instructor": "Google",
                    "url": "https://www.coursera.org/professional-certificates/google-ux-design",
                    "rating": 4.8,
                    "students": 300000,
                    "price": "$49/month",
                    "duration": "6 months",
                    "level": "Beginner",
                    "thumbnail": "https://via.placeholder.com/300x200?text=Google+UX+Design"
                },
                {
                    "title": "UI/UX Design Specialization",
                    "provider": "Coursera",
                    "instructor": "CalArts",
                    "url": "https://www.coursera.org/specializations/ui-ux-design",
                    "rating": 4.7,
                    "students": 150000,
                    "price": "$49/month",
                    "duration": "4 months",
                    "level": "Intermediate",
                    "thumbnail": "https://via.placeholder.com/300x200?text=UI+UX+Specialization"
                },
                {
                    "title": "Complete Web & Mobile Designer",
                    "provider": "Udemy",
                    "instructor": "Andrei Neagoie",
                    "url": "https://www.udemy.com/course/complete-web-designer-mobile-designer-zero-to-mastery/",
                    "rating": 4.6,
                    "students": 80000,
                    "price": "$84.99",
                    "duration": "25 hours",
                    "level": "All Levels",
                    "thumbnail": "https://via.placeholder.com/300x200?text=Web+Mobile+Designer"
                }
            ],
            "data science": [
                {
                    "title": "IBM Data Science Professional Certificate",
                    "provider": "Coursera",
                    "instructor": "IBM",
                    "url": "https://www.coursera.org/professional-certificates/ibm-data-science",
                    "rating": 4.6,
                    "students": 400000,
                    "price": "$49/month",
                    "duration": "11 months",
                    "level": "Beginner",
                    "thumbnail": "https://via.placeholder.com/300x200?text=IBM+Data+Science"
                },
                {
                    "title": "Data Science Specialization",
                    "provider": "Coursera",
                    "instructor": "Johns Hopkins University",
                    "url": "https://www.coursera.org/specializations/jhu-data-science",
                    "rating": 4.5,
                    "students": 300000,
                    "price": "$49/month",
                    "duration": "11 months",
                    "level": "Intermediate",
                    "thumbnail": "https://via.placeholder.com/300x200?text=JHU+Data+Science"
                },
                {
                    "title": "Complete Data Science Bootcamp",
                    "provider": "Udemy",
                    "instructor": "365 Careers",
                    "url": "https://www.udemy.com/course/the-data-science-course-complete-data-science-bootcamp/",
                    "rating": 4.5,
                    "students": 450000,
                    "price": "$84.99",
                    "duration": "30 hours",
                    "level": "All Levels",
                    "thumbnail": "https://via.placeholder.com/300x200?text=Data+Science+Bootcamp"
                }
            ]
        }
        
        # Normalize category - handle various formats
        category_lower = category.lower().replace('-', ' ').replace('_', ' ').replace('/', ' ')
        
        # Direct match first
        if category_lower in courses_db:
            return courses_db[category_lower]
        
        # Find matching courses
        for key in courses_db:
            if key in category_lower or category_lower in key:
                return courses_db[key]
        
        # Default courses if no match
        return [
            {
                "title": f"Introduction to {category}",
                "provider": "Coursera",
                "instructor": "Top Instructor",
                "url": "https://www.coursera.org",
                "rating": 4.5,
                "students": 100000,
                "price": "Free (Audit)",
                "duration": "4 weeks",
                "level": "Beginner",
                "thumbnail": "https://via.placeholder.com/300x200?text=Course"
            }
        ]
