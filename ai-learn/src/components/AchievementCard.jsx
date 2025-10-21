import { motion } from 'framer-motion'
import { useState } from 'react'

const AchievementCard = ({ achievement }) => {
  const [showConfetti, setShowConfetti] = useState(false)

  const handleClick = () => {
    if (achievement.unlocked) {
      setShowConfetti(true)
      setTimeout(() => setShowConfetti(false), 1000)
    }
  }

  return (
    <motion.div
      whileHover={achievement.unlocked ? { scale: 1.05, rotateY: 5 } : {}}
      whileTap={achievement.unlocked ? { scale: 0.95 } : {}}
      onClick={handleClick}
      className={`relative card cursor-pointer ${
        achievement.unlocked 
          ? 'glow hover:shadow-warning/25' 
          : 'opacity-50 grayscale'
      }`}
    >
      {/* Confetti Effect */}
      {showConfetti && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <div className="text-4xl animate-confetti">🎉</div>
        </motion.div>
      )}

      <div className="text-center">
        <div className="text-3xl mb-2">{achievement.icon}</div>
        <h3 className="font-semibold text-sm mb-1">{achievement.title}</h3>
        <p className="text-xs text-gray-400 leading-tight">
          {achievement.description}
        </p>
      </div>

      {/* Shine Effect for Unlocked */}
      {achievement.unlocked && (
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: '100%' }}
          transition={{ 
            duration: 2, 
            repeat: Infinity, 
            repeatDelay: 3,
            ease: "easeInOut" 
          }}
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform skew-x-12"
        />
      )}
    </motion.div>
  )
}

export default AchievementCard