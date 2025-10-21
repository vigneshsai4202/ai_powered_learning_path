import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Brain, Sparkles, TrendingUp } from 'lucide-react'

const AIFeedbackModal = ({ isOpen, onClose, score, topic }) => {
  const [showConfetti, setShowConfetti] = useState(false)

  useEffect(() => {
    if (isOpen && score >= 80) {
      setShowConfetti(true)
      setTimeout(() => setShowConfetti(false), 3000)
    }
  }, [isOpen, score])

  const getFeedbackMessage = () => {
    if (score >= 90) {
      return {
        title: "Outstanding Performance! 🎉",
        message: "You've demonstrated exceptional mastery of this topic. Your understanding of the core concepts is excellent, and you're ready to tackle more advanced challenges.",
        recommendation: "Consider exploring the next advanced topic in your learning path. You might also enjoy our bonus challenges to further deepen your expertise.",
        color: "text-success"
      }
    } else if (score >= 80) {
      return {
        title: "Great Job! 🌟",
        message: "You've shown solid understanding of the key concepts. Your performance indicates you're well-prepared to move forward in your learning journey.",
        recommendation: "Review the areas where you missed questions, then proceed to the next topic. Consider practicing with additional exercises to reinforce your knowledge.",
        color: "text-primary"
      }
    } else {
      return {
        title: "Keep Learning! 💪",
        message: "You're making progress, but there's room for improvement. Don't worry - learning is a journey, and every step counts!",
        recommendation: "I recommend reviewing the course materials and trying some practice exercises before retaking the quiz. Focus on the concepts you found challenging.",
        color: "text-warning"
      }
    }
  }

  const feedback = getFeedbackMessage()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-60"
          />

          {/* Confetti Effect */}
          {showConfetti && (
            <div className="fixed inset-0 pointer-events-none z-70">
              {[...Array(50)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{
                    opacity: 1,
                    y: -100,
                    x: Math.random() * window.innerWidth,
                    rotate: 0,
                    scale: Math.random() * 0.5 + 0.5
                  }}
                  animate={{
                    opacity: 0,
                    y: window.innerHeight + 100,
                    rotate: 360,
                  }}
                  transition={{
                    duration: Math.random() * 2 + 2,
                    delay: Math.random() * 2,
                    ease: "easeOut"
                  }}
                  className="absolute w-3 h-3 bg-gradient-to-r from-primary to-cyan rounded-full"
                />
              ))}
            </div>
          )}

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-2xl glass rounded-3xl z-60 overflow-hidden glow"
            style={{
              boxShadow: '0 0 50px rgba(99, 102, 241, 0.3), 0 0 100px rgba(34, 211, 238, 0.2)'
            }}
          >
            <div className="relative">
              {/* Glowing Border Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-cyan/20 to-primary/20 rounded-3xl blur-xl"></div>
              
              <div className="relative bg-navy/90 backdrop-blur-xl rounded-3xl border border-white/20">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-white/10">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary to-cyan rounded-2xl flex items-center justify-center">
                      <Brain className="text-white" size={24} />
                    </div>
                    <div>
                      <h2 className="text-xl font-display font-bold">AI Feedback</h2>
                      <p className="text-sm text-gray-400">Personalized insights for you</p>
                    </div>
                  </div>
                  <button
                    onClick={onClose}
                    className="p-2 rounded-lg glass hover:bg-white/20 transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Content */}
                <div className="p-6 space-y-6">
                  {/* Score Display */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", damping: 15 }}
                    className="text-center"
                  >
                    <div className={`text-4xl font-bold mb-2 ${feedback.color}`}>
                      {score}%
                    </div>
                    <h3 className="text-2xl font-display font-bold mb-2">
                      {feedback.title}
                    </h3>
                  </motion.div>

                  {/* Feedback Message */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="glass-dark rounded-2xl p-6"
                  >
                    <div className="flex items-start space-x-3">
                      <Sparkles className="text-cyan mt-1" size={20} />
                      <div>
                        <h4 className="font-semibold mb-2">Performance Analysis</h4>
                        <p className="text-gray-300 leading-relaxed">
                          {feedback.message}
                        </p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Recommendation */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="glass-dark rounded-2xl p-6"
                  >
                    <div className="flex items-start space-x-3">
                      <TrendingUp className="text-primary mt-1" size={20} />
                      <div>
                        <h4 className="font-semibold mb-2">Next Steps</h4>
                        <p className="text-gray-300 leading-relaxed">
                          {feedback.recommendation}
                        </p>
                      </div>
                    </div>
                  </motion.div>

                  {/* JSON-style Data Display */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="glass-dark rounded-2xl p-4 font-mono text-sm"
                  >
                    <div className="text-cyan mb-2">// AI Analysis Results</div>
                    <div className="space-y-1 text-gray-300">
                      <div><span className="text-primary">topic:</span> <span className="text-warning">"{topic?.title}"</span></div>
                      <div><span className="text-primary">mastery_level:</span> <span className="text-success">{score}%</span></div>
                      <div><span className="text-primary">confidence:</span> <span className="text-success">{score >= 80 ? 'high' : 'medium'}</span></div>
                      <div><span className="text-primary">next_recommendation:</span> <span className="text-warning">"{score >= 80 ? 'advance_to_next_topic' : 'review_and_practice'}"</span></div>
                    </div>
                  </motion.div>
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-white/10">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onClose}
                    className="w-full btn-primary py-4 text-lg font-semibold"
                  >
                    View Updated Learning Path
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default AIFeedbackModal