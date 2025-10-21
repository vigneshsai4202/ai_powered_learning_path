// Utility functions for the AI Learning Platform

export const formatNumber = (num) => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M'
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K'
  }
  return num.toString()
}

export const calculateLevel = (xp) => {
  // Each level requires 500 XP
  return Math.floor(xp / 500) + 1
}

export const getXPForNextLevel = (xp) => {
  const currentLevel = calculateLevel(xp)
  const xpForNextLevel = currentLevel * 500
  return xpForNextLevel - xp
}

export const getProgressToNextLevel = (xp) => {
  const currentLevel = calculateLevel(xp)
  const xpForCurrentLevel = (currentLevel - 1) * 500
  const xpForNextLevel = currentLevel * 500
  const progressXP = xp - xpForCurrentLevel
  const totalXPNeeded = xpForNextLevel - xpForCurrentLevel
  return (progressXP / totalXPNeeded) * 100
}

export const getDifficultyColor = (difficulty) => {
  switch (difficulty?.toLowerCase()) {
    case 'beginner':
      return 'bg-success/20 text-success border-success/30'
    case 'intermediate':
      return 'bg-warning/20 text-warning border-warning/30'
    case 'advanced':
      return 'bg-red-500/20 text-red-400 border-red-500/30'
    default:
      return 'bg-gray-500/20 text-gray-400 border-gray-500/30'
  }
}

export const getStatusColor = (status) => {
  switch (status?.toLowerCase()) {
    case 'completed':
      return 'text-success'
    case 'in-progress':
      return 'text-primary'
    case 'locked':
      return 'text-gray-500'
    default:
      return 'text-gray-400'
  }
}

export const formatTime = (minutes) => {
  if (minutes < 60) {
    return `${minutes} min`
  }
  const hours = Math.floor(minutes / 60)
  const remainingMinutes = minutes % 60
  return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours}h`
}

export const generateAvatar = (name) => {
  return `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`
}

export const calculateMastery = (completedTopics, totalTopics, averageScore = 0) => {
  const completionRate = (completedTopics / totalTopics) * 100
  const scoreWeight = averageScore * 0.3
  const completionWeight = completionRate * 0.7
  return Math.round(completionWeight + scoreWeight)
}

export const getStreakMessage = (streak) => {
  if (streak === 0) return "Start your learning streak today!"
  if (streak === 1) return "Great start! Keep it going!"
  if (streak < 7) return `${streak} days strong! 🔥`
  if (streak < 30) return `Amazing ${streak}-day streak! 🚀`
  return `Incredible ${streak}-day streak! You're unstoppable! ⭐`
}

export const getTimeOfDayGreeting = () => {
  const hour = new Date().getHours()
  if (hour < 12) return "Good morning"
  if (hour < 17) return "Good afternoon"
  return "Good evening"
}

export const debounce = (func, wait) => {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

export const throttle = (func, limit) => {
  let inThrottle
  return function() {
    const args = arguments
    const context = this
    if (!inThrottle) {
      func.apply(context, args)
      inThrottle = true
      setTimeout(() => inThrottle = false, limit)
    }
  }
}