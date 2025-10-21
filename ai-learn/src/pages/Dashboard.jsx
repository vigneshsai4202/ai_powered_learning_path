import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Flame, Star, Trophy, Brain, Target, Zap, ChevronRight } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts'
import { useAuth } from '../App'
import TopicCard from '../components/TopicCard'
import AchievementCard from '../components/AchievementCard'
import MindmapView from '../components/MindmapView'

const Dashboard = () => {
  const { user } = useAuth()
  const [animatedXP, setAnimatedXP] = useState(0)

  const [xpData, setXpData] = useState([])
  const [masteryData, setMasteryData] = useState([])
  const [overallProgress, setOverallProgress] = useState([])

  const [achievements, setAchievements] = useState([])

  // Animate XP counter
  useEffect(() => {
    const timer = setInterval(() => {
      setAnimatedXP(prev => {
        if (prev < user?.xp) {
          return prev + 25
        }
        clearInterval(timer)
        return user?.xp
      })
    }, 50)
    return () => clearInterval(timer)
  }, [user?.xp])

  const [userCourse, setUserCourse] = useState(null)
  const [learningPath, setLearningPath] = useState([])

  useEffect(() => {
    const fetchCourseData = async () => {
      try {
        const mindmapData = await fetch('http://localhost:8000/mindmap/', {
          headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        }).then(r => r.json())
        
        console.log('Mindmap data:', mindmapData)
        
        // Handle online-courses mode
        if (mindmapData.learning_mode === 'online-courses') {
          setUserCourse({
            name: 'Online Courses',
            mindmap: null,
            progress: 0,
            currentTopic: 'Browse curated courses'
          })
          setLearningPath([])
          return
        }
        
        if (mindmapData.mindmap) {
          setUserCourse({
            name: mindmapData.course_title,
            mindmap: mindmapData.mindmap,
            progress: 0,
            currentTopic: mindmapData.mindmap.nodes[0]?.label || 'Introduction'
          })
          
          setLearningPath(mindmapData.mindmap.nodes.map(node => ({
            id: node.id,
            title: node.label,
            progress: node.progress || 0,
            status: 'locked',
            difficulty: node.level === 1 ? 'Beginner' : node.level === 2 ? 'Intermediate' : 'Advanced'
          })))
          
          setMasteryData(mindmapData.mindmap.nodes.slice(0, 4).map((node, idx) => ({
            topic: node.label,
            mastery: node.progress || 0,
            color: ['#6366F1', '#22D3EE', '#10B981', '#FACC15'][idx]
          })))
          
          // Calculate overall progress
          const completed = mindmapData.mindmap.nodes.filter(n => n.progress === 100).length
          const inProgress = mindmapData.mindmap.nodes.filter(n => n.progress > 0 && n.progress < 100).length
          const notStarted = mindmapData.mindmap.nodes.filter(n => !n.progress || n.progress === 0).length
          const total = mindmapData.mindmap.nodes.length
          
          setOverallProgress([
            { name: 'Completed', value: Math.round((completed / total) * 100), color: '#10B981' },
            { name: 'In Progress', value: Math.round((inProgress / total) * 100), color: '#FACC15' },
            { name: 'Not Started', value: Math.round((notStarted / total) * 100), color: '#6B7280' }
          ])
          
          // Generate XP data based on user activity (mock for now, should come from backend)
          const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
          setXpData(days.map((day, idx) => ({
            day,
            xp: idx <= new Date().getDay() ? Math.floor(Math.random() * 100) + (user?.xp || 0) / 7 : 0
          })))
          
          // Calculate achievements based on user progress
          const completedTopics = mindmapData.mindmap.nodes.filter(n => n.progress === 100).length
          
          setAchievements([
            { id: 1, title: 'First Steps', description: 'Complete your first lesson', icon: '🎯', unlocked: completedTopics >= 1 },
            { id: 2, title: 'Week Warrior', description: '7-day learning streak', icon: '🔥', unlocked: (user?.streak || 0) >= 7 },
            { id: 3, title: 'Knowledge Seeker', description: 'Complete 10 topics', icon: '📚', unlocked: completedTopics >= 10 },
            { id: 4, title: 'Course Master', description: `Master ${mindmapData.course_title}`, icon: '🤖', unlocked: completedTopics === mindmapData.mindmap.nodes.length },
            { id: 5, title: 'Speed Learner', description: 'Complete 5 lessons in one day', icon: '⚡', unlocked: (user?.xp || 0) > 500 },
            { id: 6, title: 'Perfect Score', description: 'Get 100% on 3 quizzes', icon: '💯', unlocked: completedTopics >= 3 }
          ])
        } else {
          console.log('No mindmap found, user may not have selected course')
        }
      } catch (error) {
        console.error('Failed to fetch course data:', error)
      }
    }
    
    if (user) fetchCourseData()
  }, [user])

  if (!user) return null

  return (
    <div className="pt-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="flex items-center space-x-4 mb-4 md:mb-0">
              <img 
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`}
                alt="Avatar"
                className="w-16 h-16 rounded-full ring-4 ring-primary/20"
              />
              <div>
                <h1 className="text-3xl font-display font-bold">
                  Welcome back, {user?.name?.split(' ')[0] || 'User'} 👋
                </h1>
                <p className="text-gray-400">Ready to continue your learning journey?</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-gradient">{animatedXP}</div>
                <div className="text-sm text-gray-400">XP</div>
              </div>
              <div className="text-center">
                <div className="flex items-center text-2xl font-bold text-primary">
                  <Star className="mr-1" size={20} />
                  {user.level}
                </div>
                <div className="text-sm text-gray-400">Level</div>
              </div>
              <div className="text-center">
                <div className="flex items-center text-2xl font-bold text-warning">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Flame className="mr-1" size={20} />
                  </motion.div>
                  {user.streak}
                </div>
                <div className="text-sm text-gray-400">Streak</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Course Info */}
            {userCourse && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="card mb-6 bg-gradient-to-r from-primary/10 to-cyan/10"
              >
                <h3 className="text-xl font-semibold mb-2">Current Mode: {userCourse.name}</h3>
                <p className="text-gray-400">{userCourse.currentTopic}</p>
                {userCourse.name === 'Online Courses' ? (
                  <Link to="/course-selection" className="btn-primary mt-4 inline-block px-6 py-3">
                    Browse Online Courses
                  </Link>
                ) : (
                  <div className="mt-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span>Overall Progress</span>
                      <span>{userCourse.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-3">
                      <div 
                        className="bg-gradient-to-r from-primary to-cyan h-3 rounded-full"
                        style={{ width: `${userCourse.progress}%` }}
                      />
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* Mindmap */}
            {userCourse && (
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="mb-8"
              >
                <MindmapView mindmap={userCourse.mindmap} />
              </motion.section>
            )}

            {/* Learning Path */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-display font-bold">Learning Path</h2>
                {userCourse && (
                  <Link to="/course/view" className="text-primary hover:text-cyan transition-colors flex items-center">
                    View All <ChevronRight size={16} className="ml-1" />
                  </Link>
                )}
              </div>
              <div className="space-y-4">
                {learningPath.length > 0 ? learningPath.slice(0, 3).map((topic, index) => (
                  <motion.div
                    key={topic.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <TopicCard topic={topic} />
                  </motion.div>
                )) : (
                  <div className="text-center text-gray-400 py-8">
                    <p>No learning path available. Please select a course first.</p>
                  </div>
                )}
              </div>
            </motion.section>

            {/* Progress Analytics */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-2xl font-display font-bold mb-6">Progress Analytics</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {/* XP Over Time */}
                {xpData.length > 0 && (
                  <div className="card">
                    <h3 className="text-lg font-semibold mb-4">XP This Week</h3>
                    <ResponsiveContainer width="100%" height={200}>
                      <LineChart data={xpData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis dataKey="day" stroke="#9CA3AF" />
                        <YAxis stroke="#9CA3AF" />
                        <Line 
                          type="monotone" 
                          dataKey="xp" 
                          stroke="#6366F1" 
                          strokeWidth={3}
                          dot={{ fill: '#6366F1', strokeWidth: 2, r: 4 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                )}

                {/* Mastery by Topic */}
                {masteryData.length > 0 && (
                  <div className="card">
                    <h3 className="text-lg font-semibold mb-4">Topic Mastery</h3>
                    <ResponsiveContainer width="100%" height={200}>
                      <BarChart data={masteryData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis dataKey="topic" stroke="#9CA3AF" />
                        <YAxis stroke="#9CA3AF" />
                        <Bar dataKey="mastery" fill="#6366F1" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </div>
            </motion.section>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Overall Progress */}
            {overallProgress.length > 0 && (
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="card"
              >
                <h3 className="text-lg font-semibold mb-4">Overall Progress</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={overallProgress}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {overallProgress.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-2">
                  {overallProgress.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div 
                          className="w-3 h-3 rounded-full mr-2"
                          style={{ backgroundColor: item.color }}
                        ></div>
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <span className="text-sm font-medium">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </motion.section>
            )}

            {/* AI Recommendations */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="card glow"
            >
              <div className="flex items-center mb-4">
                <Brain className="text-primary mr-2" size={20} />
                <h3 className="text-lg font-semibold">AI Recommendations</h3>
              </div>
              <div className="space-y-3">
                {userCourse ? (
                  <>
                    <div className="p-3 glass-dark rounded-xl">
                      <p className="text-sm text-cyan mb-1">💡 Focus Area</p>
                      <p className="text-sm">Continue with {userCourse.currentTopic} to build your foundation</p>
                    </div>
                    <div className="p-3 glass-dark rounded-xl">
                      <p className="text-sm text-warning mb-1">⚡ Quick Win</p>
                      <p className="text-sm">You're making great progress in {userCourse.name}!</p>
                    </div>
                    <div className="p-3 glass-dark rounded-xl">
                      <p className="text-sm text-success mb-1">🎯 Next Goal</p>
                      <p className="text-sm">Complete current topics to unlock advanced modules</p>
                    </div>
                  </>
                ) : (
                  <div className="text-center text-gray-400 py-4">
                    <p>Select a course to get AI recommendations</p>
                  </div>
                )}
              </div>
            </motion.section>
          </div>
        </div>

        {/* Achievements */}
        {achievements.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-12"
          >
            <h2 className="text-2xl font-display font-bold mb-6">Achievements</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 * index }}
                >
                  <AchievementCard achievement={achievement} />
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}
      </div>
    </div>
  )
}

export default Dashboard