import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ExternalLink, Star, Users, Clock, Award } from 'lucide-react'
import { api } from '../services/api'

const OnlineCourses = () => {
  const { category } = useParams()
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        // Convert URL back: ui-ux -> ui/ux
        const normalizedCategory = category.replace(/-/g, ' ')
        const data = await api.getOnlineCourses(normalizedCategory)
        setCourses(data.courses)
      } catch (error) {
        console.error('Failed to fetch courses')
      } finally {
        setLoading(false)
      }
    }
    fetchCourses()
  }, [category])

  if (loading) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <div className="text-gray-400">Loading courses...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-display font-bold mb-4">
            {category.charAt(0).toUpperCase() + category.slice(1)} Courses
          </h1>
          <p className="text-gray-400">Curated online courses from top platforms</p>
          <Link to="/course-selection" className="text-primary hover:text-cyan mt-2 inline-block">
            ← Change course or learning mode
          </Link>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="card hover:scale-105 transition-transform"
            >
              <div className="relative h-48 mb-4 rounded-xl overflow-hidden bg-gradient-to-br from-primary/20 to-cyan/20">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Award size={64} className="text-primary/40" />
                </div>
                <div className="absolute top-4 right-4 px-3 py-1 glass rounded-full text-sm font-medium">
                  {course.provider}
                </div>
              </div>

              <h3 className="text-xl font-semibold mb-2">{course.title}</h3>
              <p className="text-sm text-gray-400 mb-3">by {course.instructor}</p>

              <div className="flex items-center space-x-4 text-sm text-gray-400 mb-4">
                <div className="flex items-center">
                  <Star size={16} className="text-warning mr-1" />
                  {course.rating}
                </div>
                <div className="flex items-center">
                  <Users size={16} className="mr-1" />
                  {(course.students / 1000).toFixed(0)}K
                </div>
                <div className="flex items-center">
                  <Clock size={16} className="mr-1" />
                  {course.duration}
                </div>
              </div>

              <div className="flex items-center justify-between mb-4">
                <span className={`px-3 py-1 rounded-full text-sm ${
                  course.level === 'Beginner' ? 'bg-success/20 text-success' :
                  course.level === 'Intermediate' ? 'bg-warning/20 text-warning' :
                  'bg-red-500/20 text-red-400'
                }`}>
                  {course.level}
                </span>
                <span className="text-lg font-bold text-primary">{course.price}</span>
              </div>

              <a
                href={course.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full py-3 flex items-center justify-center"
              >
                View Course <ExternalLink size={16} className="ml-2" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default OnlineCourses
