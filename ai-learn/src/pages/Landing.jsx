import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Brain, Target, Trophy, BarChart3, Sparkles, Zap, Users, Award } from 'lucide-react'

const Landing = () => {
  const features = [
    {
      icon: Brain,
      title: 'Personalized Learning',
      description: 'AI adapts to your learning style and pace for optimal knowledge retention'
    },
    {
      icon: Trophy,
      title: 'Gamification',
      description: 'Earn XP, unlock achievements, and compete with friends to stay motivated'
    },
    {
      icon: BarChart3,
      title: 'Real-time Analytics',
      description: 'Track your progress with detailed insights and performance metrics'
    },
    {
      icon: Sparkles,
      title: 'AI Feedback',
      description: 'Get instant, personalized feedback to improve your learning outcomes'
    }
  ]

  const stats = [
    { number: '50K+', label: 'Active Learners' },
    { number: '95%', label: 'Success Rate' },
    { number: '200+', label: 'Courses' },
    { number: '4.9★', label: 'User Rating' }
  ]

  return (
    <div className="pt-16 min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-primary/20 to-cyan/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-r from-cyan/20 to-primary/20 rounded-full blur-3xl"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">
                Learn Smarter with{' '}
                <span className="text-gradient">AI</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mb-4">
                Your Personalized Learning Path Awaits
              </p>
              <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
                Experience the future of education with AI-powered adaptive learning that evolves with you
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
            >
              <Link to="/register" className="btn-primary text-lg px-8 py-4">
                <Zap className="inline mr-2" size={20} />
                Start Learning
              </Link>
              <Link to="/login" className="btn-secondary text-lg px-8 py-4">
                Login
              </Link>
            </motion.div>

            {/* Floating Cards Animation */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="relative"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-1/4 top-10 glass rounded-2xl p-4 hidden lg:block"
              >
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-success rounded-full animate-pulse"></div>
                  <span className="text-sm">+50 XP Earned!</span>
                </div>
              </motion.div>
              
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute right-1/4 top-20 glass rounded-2xl p-4 hidden lg:block"
              >
                <div className="flex items-center space-x-2">
                  <Trophy className="text-warning" size={16} />
                  <span className="text-sm">Level Up!</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Why Choose <span className="text-gradient">AI Learn</span>?
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Discover the power of AI-driven education that adapts to your unique learning journey
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="card group"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-primary to-cyan rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-cyan/10"></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Ready to Transform Your Learning?
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Join thousands of learners who are already experiencing the future of education
            </p>
            <Link to="/register" className="btn-primary text-lg px-8 py-4 inline-flex items-center">
              <Users className="mr-2" size={20} />
              Join AI Learn Today
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Landing