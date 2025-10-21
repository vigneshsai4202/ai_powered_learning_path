import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, BookOpen, Target, Code, Lightbulb, ExternalLink } from 'lucide-react'

const TopicContent = () => {
  const { topicId } = useParams()
  const navigate = useNavigate()
  const [content, setContent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [loadingMessage, setLoadingMessage] = useState('Loading content...')

  useEffect(() => {
    const fetchContent = async () => {
      try {
        console.log('Fetching content for topic ID:', topicId)
        setLoadingMessage('Generating AI content... This may take 10-15 seconds')
        
        const response = await fetch(`http://localhost:8000/topic/${topicId}/content`, {
          headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        })
        const data = await response.json()
        console.log('Received content:', data)
        console.log('Topic title:', data.topic_title)
        setContent(data)
      } catch (error) {
        console.error('Failed to fetch content:', error)
        setLoadingMessage('Failed to load content')
      } finally {
        setLoading(false)
      }
    }
    fetchContent()
  }, [topicId])

  if (loading) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-400 text-lg">{loadingMessage}</p>
          <p className="text-gray-500 text-sm mt-2">AI is generating detailed, comprehensive content for you...</p>
        </div>
      </div>
    )
  }

  if (!content) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400 mb-4">Content not found</p>
          <button onClick={() => navigate(-1)} className="btn-primary px-6 py-3">
            Go Back
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-16 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-gray-400 hover:text-white mb-4 transition-colors"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Course
          </button>
          
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-4xl font-display font-bold">{content.topic_title}</h1>
            <span className={`px-4 py-2 rounded-full ${
              content.difficulty === 'Beginner' ? 'bg-success/20 text-success' :
              content.difficulty === 'Intermediate' ? 'bg-warning/20 text-warning' :
              'bg-red-500/20 text-red-400'
            }`}>
              {content.difficulty}
            </span>
          </div>
          
          <p className="text-xl text-gray-400 mb-4">{content.content.overview}</p>
          <div className="flex items-center text-sm text-gray-400">
            <BookOpen size={16} className="mr-2" />
            {content.duration}
          </div>
        </motion.div>

        {/* Learning Objectives */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card mb-8"
        >
          <div className="flex items-center mb-4">
            <Target className="text-primary mr-3" size={24} />
            <h2 className="text-2xl font-bold">Learning Objectives</h2>
          </div>
          <ul className="space-y-2">
            {content.content.learning_objectives.map((obj, idx) => (
              <li key={idx} className="flex items-start">
                <span className="text-primary mr-3">✓</span>
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </motion.section>

        {/* Content Sections */}
        {content.content.content_sections.map((section, idx) => (
          <motion.section
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + idx * 0.1 }}
            className="card mb-8"
          >
            <h2 className="text-2xl font-bold mb-4">{section.title}</h2>
            <p className="text-gray-300 whitespace-pre-line">{section.content}</p>
          </motion.section>
        ))}

        {/* Examples */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card mb-8"
        >
          <div className="flex items-center mb-4">
            <Code className="text-cyan mr-3" size={24} />
            <h2 className="text-2xl font-bold">Code Examples</h2>
          </div>
          <div className="space-y-6">
            {content.content.examples.map((example, idx) => (
              <div key={idx} className="glass-dark rounded-xl p-4">
                <h3 className="text-lg font-semibold mb-2">{example.title}</h3>
                <p className="text-gray-400 text-sm mb-3">{example.description}</p>
                <pre className="bg-black/50 rounded-lg p-4 overflow-x-auto">
                  <code className="text-sm text-cyan">{example.code}</code>
                </pre>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Practice Exercises */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="card mb-8"
        >
          <div className="flex items-center mb-4">
            <Lightbulb className="text-warning mr-3" size={24} />
            <h2 className="text-2xl font-bold">Practice Exercises</h2>
          </div>
          <div className="space-y-4">
            {content.content.practice_exercises.map((exercise, idx) => (
              <div key={idx} className="glass-dark rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold">{exercise.question}</h3>
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    exercise.difficulty === 'Beginner' ? 'bg-success/20 text-success' :
                    exercise.difficulty === 'Intermediate' ? 'bg-warning/20 text-warning' :
                    'bg-red-500/20 text-red-400'
                  }`}>
                    {exercise.difficulty}
                  </span>
                </div>
                <div className="mt-3">
                  <p className="text-sm text-gray-400 mb-2">Hints:</p>
                  <ul className="space-y-1">
                    {exercise.hints.map((hint, hintIdx) => (
                      <li key={hintIdx} className="text-sm text-gray-400 ml-4">• {hint}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Resources */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="card mb-8"
        >
          <h2 className="text-2xl font-bold mb-4">Additional Resources</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {content.content.resources.map((resource, idx) => (
              <a
                key={idx}
                href={resource.url}
                className="glass-dark rounded-xl p-4 hover:bg-white/10 transition-colors flex items-center justify-between"
              >
                <div>
                  <p className="text-sm text-primary mb-1">{resource.type}</p>
                  <p className="font-medium">{resource.title}</p>
                </div>
                <ExternalLink size={20} className="text-gray-400" />
              </a>
            ))}
          </div>
        </motion.section>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex gap-4"
        >
          <button
            onClick={() => navigate(-1)}
            className="btn-secondary px-8 py-4 flex-1"
          >
            Back to Course
          </button>
          <button
            onClick={() => navigate(`/quiz/${topicId}`)}
            className="btn-primary px-8 py-4 flex-1"
          >
            Take Quiz
          </button>
        </motion.div>
      </div>
    </div>
  )
}

export default TopicContent
