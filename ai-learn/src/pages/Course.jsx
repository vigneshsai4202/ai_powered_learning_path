import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useParams, useNavigate } from 'react-router-dom'
import { Play, Lock, CheckCircle, Clock, Star, Users, BookOpen } from 'lucide-react'
import TopicCard from '../components/TopicCard'
import QuizModal from '../components/QuizModal'

const Course = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [selectedTopic, setSelectedTopic] = useState(null)
  const [showQuiz, setShowQuiz] = useState(false)
  const [course, setCourse] = useState(null)
  const [topics, setTopics] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchCourseData = async () => {
      try {
        setLoading(true)
        setError(null)
        
        const token = localStorage.getItem('token')
        if (!token) {
          setError('Please login to view courses')
          setLoading(false)
          return
        }
        
        const response = await fetch('http://localhost:8000/mindmap/', {
          headers: { 'Authorization': `Bearer ${token}` }
        })
        
        if (!response.ok) {
          throw new Error('Failed to fetch course data')
        }
        
        const mindmapData = await response.json()
        console.log('Course page - Mindmap data:', mindmapData)
        
        if (mindmapData.mindmap && mindmapData.mindmap.nodes) {
          setCourse({
            id: mindmapData.course_id,
            title: mindmapData.course_title,
            description: `Master ${mindmapData.course_title} with hands-on projects and real-world applications.`,
            instructor: 'AI Instructor',
            rating: 4.8,
            students: 1000,
            duration: '8 weeks',
            level: 'Intermediate',
            progress: 0
          })
          
          setTopics(mindmapData.mindmap.nodes.map((node, idx) => ({
            id: node.id,
            title: node.label,
            description: `Learn about ${node.label} in depth`,
            progress: node.progress || 0,
            status: node.progress === 100 ? 'completed' : node.progress > 0 ? 'in-progress' : (idx === 0 ? 'in-progress' : 'locked'),
            difficulty: node.level === 1 ? 'Beginner' : node.level === 2 ? 'Intermediate' : 'Advanced',
            duration: `${30 + idx * 10} min`,
            lessons: 5 + idx,
            order: idx + 1
          })))
          console.log('Topics with status:', mindmapData.mindmap.nodes.map((n, i) => ({ id: n.id, title: n.label, status: i === 0 ? 'in-progress' : 'locked' })))
          console.log('Topics loaded:', mindmapData.mindmap.nodes.length)
        } else {
          console.log('No mindmap found:', mindmapData)
          if (mindmapData.learning_mode === 'online-courses') {
            setError('You are in online courses mode. Switch to AI-generated mode to see course content.')
          } else {
            setError('No course selected. Please select a course first.')
          }
        }
      } catch (error) {
        console.error('Failed to fetch course data:', error)
        setError('Failed to load course. Please try again.')
      } finally {
        setLoading(false)
      }
    }
    
    fetchCourseData()
  }, [id])



  const handleTopicClick = (topic) => {
    console.log('Topic clicked:', topic)
    console.log('Topic status:', topic.status)
    console.log('Navigating to:', `/topic/${topic.id}`)
    if (topic.status !== 'locked') {
      navigate(`/topic/${topic.id}`)
    } else {
      console.log('Topic is locked!')
    }
  }

  if (loading) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <div className="text-gray-400">Loading course...</div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-400 mb-4 text-xl">{error}</div>
          <button onClick={() => window.location.href = '/course-selection'} className="btn-primary px-6 py-3">
            Select a Course
          </button>
        </div>
      </div>
    )
  }

  if (!course) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-gray-400 mb-4">No course data available</div>
          <button onClick={() => window.location.href = '/dashboard'} className="btn-primary px-6 py-3">
            Go to Dashboard
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-16 min-h-screen">
      {/* Course Banner */}
      <div className="relative h-64 md:h-80 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-navy/80 to-primary/60"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-end pb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-white"
          >
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
              {course.title}
            </h1>
            <p className="text-xl mb-4 max-w-2xl">{course.description}</p>
            
            <div className="flex flex-wrap items-center gap-6 text-sm">
              <div className="flex items-center">
                <Users size={16} className="mr-2" />
                {course.students.toLocaleString()} students
              </div>
              <div className="flex items-center">
                <Star size={16} className="mr-2 text-warning" />
                {course.rating} rating
              </div>
              <div className="flex items-center">
                <Clock size={16} className="mr-2" />
                {course.duration}
              </div>
              <div className="flex items-center">
                <BookOpen size={16} className="mr-2" />
                {course.level}
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">Course Progress</span>
                <span className="text-sm font-medium">{course.progress}%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${course.progress}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="bg-gradient-to-r from-primary to-cyan h-2 rounded-full"
                ></motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Course Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-3xl font-display font-bold mb-8">Course Topics</h2>
          
          {/* Topics Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-cyan to-gray-600"></div>
            
            <div className="space-y-8">
              {topics.map((topic, index) => (
                <motion.div
                  key={topic.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="relative"
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-4 w-4 h-4 rounded-full border-4 border-navy bg-primary z-10"></div>
                  
                  {/* Topic Card */}
                  <div className="ml-16">
                    <motion.div
                      whileHover={topic.status !== 'locked' ? { scale: 1.02 } : {}}
                      onClick={() => handleTopicClick(topic)}
                      className={`card ${topic.status !== 'locked' ? 'cursor-pointer' : 'opacity-60'}`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 flex-1">
                          {/* Progress Ring */}
                          <div className="relative">
                            <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
                              <path
                                className="text-gray-700"
                                stroke="currentColor"
                                strokeWidth="2"
                                fill="transparent"
                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                              />
                              <path
                                className={topic.status === 'completed' ? 'text-success' : 'text-primary'}
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeDasharray={`${topic.progress}, 100`}
                                strokeLinecap="round"
                                fill="transparent"
                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                              />
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center">
                              {topic.status === 'completed' && <CheckCircle className="text-success" size={24} />}
                              {topic.status === 'in-progress' && <Play className="text-primary" size={24} />}
                              {topic.status === 'locked' && <Lock className="text-gray-500" size={24} />}
                            </div>
                          </div>

                          <div className="flex-1">
                            <h3 className="text-xl font-semibold mb-2">T{topic.id}: {topic.title}</h3>
                            <p className="text-gray-400 mb-3">{topic.description}</p>
                            <div className="flex items-center space-x-4 text-sm">
                              <span className={`px-3 py-1 rounded-full ${
                                topic.difficulty === 'Beginner' ? 'bg-success/20 text-success' :
                                topic.difficulty === 'Intermediate' ? 'bg-warning/20 text-warning' :
                                'bg-red-500/20 text-red-400'
                              }`}>
                                {topic.difficulty}
                              </span>
                              <span className="text-gray-400">{topic.duration}</span>
                              <span className="text-gray-400">{topic.lessons} lessons</span>
                              <span className="text-gray-400">{topic.progress}% complete</span>
                            </div>
                          </div>
                        </div>

                        {topic.status !== 'locked' && (
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={(e) => {
                              e.stopPropagation()
                              handleTopicClick(topic)
                            }}
                            className="btn-primary px-6 py-3"
                          >
                            {topic.status === 'completed' ? 'Review' : 'Start Learning'}
                          </motion.button>
                        )}
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Quiz Modal */}
      <QuizModal
        isOpen={showQuiz}
        onClose={() => setShowQuiz(false)}
        topic={selectedTopic}
      />
    </div>
  )
}

export default Course