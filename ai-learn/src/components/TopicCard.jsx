import { motion } from 'framer-motion'
import { Lock, Play, CheckCircle, Clock } from 'lucide-react'

const TopicCard = ({ topic }) => {
  const getStatusIcon = () => {
    switch (topic.status) {
      case 'completed':
        return <CheckCircle className="text-success" size={20} />
      case 'in-progress':
        return <Play className="text-primary" size={20} />
      case 'locked':
        return <Lock className="text-gray-500" size={20} />
      default:
        return <Clock className="text-gray-400" size={20} />
    }
  }

  const getDifficultyColor = () => {
    switch (topic.difficulty) {
      case 'Beginner':
        return 'bg-success/20 text-success'
      case 'Intermediate':
        return 'bg-warning/20 text-warning'
      case 'Advanced':
        return 'bg-red-500/20 text-red-400'
      default:
        return 'bg-gray-500/20 text-gray-400'
    }
  }

  const isLocked = topic.status === 'locked'

  return (
    <motion.div
      whileHover={!isLocked ? { scale: 1.02 } : {}}
      className={`card ${isLocked ? 'opacity-60' : 'cursor-pointer'}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4 flex-1">
          <div className="relative">
            {/* Progress Ring */}
            <svg className="w-12 h-12 transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-gray-700"
                stroke="currentColor"
                strokeWidth="3"
                fill="transparent"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className={topic.status === 'completed' ? 'text-success' : 'text-primary'}
                stroke="currentColor"
                strokeWidth="3"
                strokeDasharray={`${topic.progress}, 100`}
                strokeLinecap="round"
                fill="transparent"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              {getStatusIcon()}
            </div>
          </div>

          <div className="flex-1">
            <h3 className="font-semibold text-lg mb-1">{topic.title}</h3>
            <div className="flex items-center space-x-3">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor()}`}>
                {topic.difficulty}
              </span>
              <span className="text-sm text-gray-400">
                {topic.progress}% Complete
              </span>
            </div>
          </div>
        </div>

        {!isLocked && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary px-4 py-2 text-sm"
          >
            {topic.status === 'completed' ? 'Review' : 'Continue'}
          </motion.button>
        )}
      </div>
    </motion.div>
  )
}

export default TopicCard