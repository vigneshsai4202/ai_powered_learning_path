// Mock data for the AI Learning Platform

export const users = [
  {
    id: 1,
    name: 'Ravi Kumar',
    email: 'ravi@example.com',
    level: 5,
    xp: 2450,
    streak: 7,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ravi'
  }
]

export const courses = [
  {
    id: 'ml',
    title: 'Machine Learning Fundamentals',
    description: 'Master the foundations of machine learning with hands-on projects and real-world applications.',
    instructor: 'Dr. Sarah Chen',
    rating: 4.8,
    students: 12500,
    duration: '8 weeks',
    level: 'Intermediate',
    progress: 65
  },
  {
    id: 'python',
    title: 'Python for Data Science',
    description: 'Learn Python programming specifically for data science and machine learning applications.',
    instructor: 'Prof. Michael Zhang',
    rating: 4.9,
    students: 18200,
    duration: '6 weeks',
    level: 'Beginner',
    progress: 90
  }
]

export const topics = [
  {
    id: 1,
    courseId: 'ml',
    title: 'Introduction to ML',
    description: 'Understanding machine learning concepts and applications',
    progress: 100,
    status: 'completed',
    difficulty: 'Beginner',
    duration: '45 min',
    lessons: 5
  },
  {
    id: 2,
    courseId: 'ml',
    title: 'Data Preprocessing',
    description: 'Clean and prepare data for machine learning models',
    progress: 100,
    status: 'completed',
    difficulty: 'Beginner',
    duration: '60 min',
    lessons: 7
  },
  {
    id: 3,
    courseId: 'ml',
    title: 'Supervised Learning',
    description: 'Learn classification and regression algorithms',
    progress: 80,
    status: 'in-progress',
    difficulty: 'Intermediate',
    duration: '90 min',
    lessons: 8
  }
]

export const achievements = [
  {
    id: 1,
    title: 'First Steps',
    description: 'Complete your first lesson',
    icon: '🎯',
    unlocked: true,
    unlockedAt: '2024-01-15'
  },
  {
    id: 2,
    title: 'Week Warrior',
    description: '7-day learning streak',
    icon: '🔥',
    unlocked: true,
    unlockedAt: '2024-01-20'
  },
  {
    id: 3,
    title: 'Knowledge Seeker',
    description: 'Complete 10 topics',
    icon: '📚',
    unlocked: true,
    unlockedAt: '2024-01-25'
  },
  {
    id: 4,
    title: 'ML Master',
    description: 'Master machine learning basics',
    icon: '🤖',
    unlocked: false
  },
  {
    id: 5,
    title: 'Speed Learner',
    description: 'Complete 5 lessons in one day',
    icon: '⚡',
    unlocked: false
  },
  {
    id: 6,
    title: 'Perfect Score',
    description: 'Get 100% on 3 quizzes',
    icon: '💯',
    unlocked: false
  }
]

export const notifications = [
  {
    id: 1,
    type: 'streak',
    title: 'Streak Reminder',
    message: "Don't break your 7-day streak! Complete today's lesson.",
    time: '2 hours ago',
    read: false
  },
  {
    id: 2,
    type: 'level',
    title: 'Level Up!',
    message: 'Congratulations! You reached Level 5.',
    time: '1 day ago',
    read: false
  },
  {
    id: 3,
    type: 'recommendation',
    title: 'New AI Recommendation',
    message: 'Based on your progress, try the Statistics module next.',
    time: '2 days ago',
    read: true
  }
]

export const analyticsData = {
  xpOverTime: [
    { day: 'Mon', xp: 120 },
    { day: 'Tue', xp: 180 },
    { day: 'Wed', xp: 150 },
    { day: 'Thu', xp: 220 },
    { day: 'Fri', xp: 190 },
    { day: 'Sat', xp: 280 },
    { day: 'Sun', xp: 250 }
  ],
  masteryByTopic: [
    { topic: 'Python', mastery: 85, color: '#6366F1' },
    { topic: 'ML Basics', mastery: 72, color: '#22D3EE' },
    { topic: 'Statistics', mastery: 68, color: '#10B981' },
    { topic: 'Data Viz', mastery: 45, color: '#FACC15' }
  ],
  overallProgress: [
    { name: 'Completed', value: 65, color: '#10B981' },
    { name: 'In Progress', value: 25, color: '#FACC15' },
    { name: 'Not Started', value: 10, color: '#6B7280' }
  ]
}

export const quizQuestions = {
  ml_intro: [
    {
      id: 1,
      question: "What is the primary goal of supervised learning?",
      options: [
        "To find hidden patterns in data",
        "To predict outcomes based on labeled training data",
        "To reduce the dimensionality of data",
        "To cluster similar data points"
      ],
      correct: 1,
      explanation: "Supervised learning uses labeled training data to learn patterns and make predictions on new, unseen data."
    },
    {
      id: 2,
      question: "Which algorithm is commonly used for classification tasks?",
      options: [
        "K-means clustering",
        "Principal Component Analysis",
        "Random Forest",
        "DBSCAN"
      ],
      correct: 2,
      explanation: "Random Forest is a popular ensemble method used for both classification and regression tasks."
    },
    {
      id: 3,
      question: "What does overfitting mean in machine learning?",
      options: [
        "The model performs well on training data but poorly on test data",
        "The model performs poorly on both training and test data",
        "The model is too simple to capture patterns",
        "The model has too few parameters"
      ],
      correct: 0,
      explanation: "Overfitting occurs when a model learns the training data too well, including noise, making it perform poorly on new data."
    }
  ]
}