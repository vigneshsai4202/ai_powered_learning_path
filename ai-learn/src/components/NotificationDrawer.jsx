import { motion, AnimatePresence } from 'framer-motion'
import { X, Flame, Trophy, Brain, Target } from 'lucide-react'

const NotificationDrawer = ({ isOpen, onClose }) => {
  const notifications = [
    {
      id: 1,
      type: 'streak',
      icon: Flame,
      title: 'Streak Reminder',
      message: "Don't break your 7-day streak! Complete today's lesson.",
      time: '2 hours ago',
      color: 'text-warning'
    },
    {
      id: 2,
      type: 'level',
      icon: Trophy,
      title: 'Level Up!',
      message: 'Congratulations! You reached Level 5.',
      time: '1 day ago',
      color: 'text-success'
    },
    {
      id: 3,
      type: 'recommendation',
      icon: Brain,
      title: 'New AI Recommendation',
      message: 'Based on your progress, try the Statistics module next.',
      time: '2 days ago',
      color: 'text-primary'
    },
    {
      id: 4,
      type: 'achievement',
      icon: Target,
      title: 'Achievement Unlocked',
      message: 'You earned the "Week Warrior" badge!',
      time: '3 days ago',
      color: 'text-cyan'
    }
  ]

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
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md glass-dark border-l border-white/20 z-50 overflow-y-auto"
          >
            <div className="p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-display font-bold">Notifications</h2>
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg glass hover:bg-white/20 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Notifications List */}
              <div className="space-y-4">
                {notifications.map((notification, index) => (
                  <motion.div
                    key={notification.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="glass rounded-2xl p-4 hover:bg-white/15 transition-colors cursor-pointer"
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`p-2 rounded-lg glass ${notification.color}`}>
                        <notification.icon size={16} />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-sm mb-1">
                          {notification.title}
                        </h3>
                        <p className="text-sm text-gray-400 mb-2">
                          {notification.message}
                        </p>
                        <span className="text-xs text-gray-500">
                          {notification.time}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Clear All Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full mt-6 btn-secondary py-3"
              >
                Mark All as Read
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default NotificationDrawer