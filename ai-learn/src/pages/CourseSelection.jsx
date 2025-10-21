import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Brain, Code, Globe, Database, Sparkles } from 'lucide-react'
import { api } from '../services/api'

const CourseSelection = () => {
  const [courseName, setCourseName] = useState('')
  const [learningMode, setLearningMode] = useState('ai-generated')
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()

  const popularCourses = [
    { name: 'Machine Learning', icon: Brain, color: 'from-primary to-cyan' },
    { name: 'Python', icon: Code, color: 'from-success to-cyan' },
    { name: 'Web Development', icon: Globe, color: 'from-warning to-primary' },
    { name: 'Data Science', icon: Database, color: 'from-cyan to-primary' },
    { name: 'UI/UX', icon: Sparkles, color: 'from-primary to-warning' }
  ]

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    
    try {
      await api.selectCourse(courseName, learningMode)
      if (learningMode === 'online-courses') {
        // Store course name for later reference
        localStorage.setItem('selectedCourse', courseName)
        // Normalize URL: replace spaces and slashes with hyphens
        const urlSafe = courseName.toLowerCase().replace(/[\s\/]+/g, '-')
        navigate(`/online-courses/${urlSafe}`)
      } else {
        navigate('/dashboard')
      }
    } catch (error) {
      alert('Failed to setup course')
    }
    setIsLoading(false)
  }

  const handleQuickSelect = (course) => {
    setCourseName(course)
  }

  return (
    <div className="pt-16 min-h-screen flex items-center justify-center px-4">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-primary/10 to-cyan/10 rounded-full blur-3xl"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-2xl"
      >
        <div className="glass rounded-3xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-r from-primary to-cyan rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Sparkles className="text-white" size={32} />
            </div>
            <h1 className="text-3xl font-display font-bold mb-2">Choose Your Learning Path</h1>
            <p className="text-gray-400">What would you like to learn today?</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Choose Learning Mode</label>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setLearningMode('ai-generated')}
                  className={`p-4 glass rounded-2xl border-2 transition-all ${
                    learningMode === 'ai-generated'
                      ? 'border-primary bg-primary/10'
                      : 'border-white/20 hover:border-primary/50'
                  }`}
                >
                  <Sparkles className="mx-auto mb-2 text-primary" size={24} />
                  <p className="font-medium">AI-Generated Content</p>
                  <p className="text-xs text-gray-400 mt-1">Custom learning path</p>
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setLearningMode('online-courses')}
                  className={`p-4 glass rounded-2xl border-2 transition-all ${
                    learningMode === 'online-courses'
                      ? 'border-primary bg-primary/10'
                      : 'border-white/20 hover:border-primary/50'
                  }`}
                >
                  <Globe className="mx-auto mb-2 text-cyan" size={24} />
                  <p className="font-medium">Online Courses</p>
                  <p className="text-xs text-gray-400 mt-1">Curated from web</p>
                </motion.button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Enter Course Topic</label>
              <motion.input
                whileFocus={{ scale: 1.02 }}
                type="text"
                value={courseName}
                onChange={(e) => setCourseName(e.target.value)}
                className="w-full px-4 py-4 glass rounded-2xl border border-white/20 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-lg"
                placeholder="e.g., Machine Learning, Python, Web Development"
                required
              />
            </div>

            <div>
              <p className="text-sm text-gray-400 mb-4">Or choose from popular courses:</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {popularCourses.map((course, index) => (
                  <motion.button
                    key={index}
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleQuickSelect(course.name)}
                    className={`p-4 glass rounded-2xl border-2 transition-all ${
                      courseName === course.name 
                        ? 'border-primary bg-primary/10' 
                        : 'border-white/20 hover:border-primary/50'
                    }`}
                  >
                    <div className={`w-12 h-12 bg-gradient-to-r ${course.color} rounded-xl flex items-center justify-center mx-auto mb-3`}>
                      <course.icon className="text-white" size={24} />
                    </div>
                    <p className="font-medium">{course.name}</p>
                  </motion.button>
                ))}
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isLoading || !courseName}
              className="w-full btn-primary py-4 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  {learningMode === 'ai-generated' ? 'AI is generating your personalized learning path...' : 'Setting up online courses...'}
                </div>
              ) : (
                'Start Learning Journey'
              )}
            </motion.button>
          </form>
        </div>
      </motion.div>
    </div>
  )
}

export default CourseSelection