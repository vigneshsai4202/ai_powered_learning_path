import { motion } from 'framer-motion'
import { Users, BookOpen, TrendingUp, Award, Edit, Trash2, Plus } from 'lucide-react'

const Admin = () => {
  // Mock admin data
  const stats = [
    { title: 'Total Users', value: '12,543', change: '+12%', icon: Users, color: 'text-primary' },
    { title: 'Active Courses', value: '47', change: '+3', icon: BookOpen, color: 'text-success' },
    { title: 'Completion Rate', value: '87%', change: '+5%', icon: TrendingUp, color: 'text-warning' },
    { title: 'Achievements Earned', value: '8,921', change: '+18%', icon: Award, color: 'text-cyan' }
  ]

  const courses = [
    {
      id: 1,
      title: 'Machine Learning Fundamentals',
      topics: 7,
      students: 2543,
      completion: 78,
      status: 'active'
    },
    {
      id: 2,
      title: 'Python for Data Science',
      topics: 12,
      students: 3421,
      completion: 85,
      status: 'active'
    },
    {
      id: 3,
      title: 'Deep Learning Basics',
      topics: 9,
      students: 1876,
      completion: 72,
      status: 'active'
    },
    {
      id: 4,
      title: 'Statistics for ML',
      topics: 8,
      students: 1234,
      completion: 91,
      status: 'draft'
    }
  ]

  const dependencies = [
    { from: 'Python Basics', to: 'Data Structures', type: 'prerequisite' },
    { from: 'Statistics', to: 'Machine Learning', type: 'prerequisite' },
    { from: 'ML Fundamentals', to: 'Deep Learning', type: 'prerequisite' },
    { from: 'Data Preprocessing', to: 'Model Training', type: 'sequence' }
  ]

  return (
    <div className="pt-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-display font-bold mb-2">Admin Dashboard</h1>
          <p className="text-gray-400">Manage courses, topics, and learning paths</p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 * index }}
              className="card"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400 mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className={`text-sm ${stat.color}`}>{stat.change}</p>
                </div>
                <div className={`p-3 rounded-2xl glass ${stat.color}`}>
                  <stat.icon size={24} />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Courses Management */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-display font-bold">Courses</h2>
              <button className="btn-primary px-4 py-2 text-sm flex items-center">
                <Plus size={16} className="mr-2" />
                Add Course
              </button>
            </div>

            <div className="card p-0 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-white/5">
                    <tr>
                      <th className="text-left p-4 font-semibold">Course</th>
                      <th className="text-left p-4 font-semibold">Topics</th>
                      <th className="text-left p-4 font-semibold">Students</th>
                      <th className="text-left p-4 font-semibold">Completion</th>
                      <th className="text-left p-4 font-semibold">Status</th>
                      <th className="text-left p-4 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courses.map((course, index) => (
                      <motion.tr
                        key={course.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 * index }}
                        className="border-t border-white/10 hover:bg-white/5 transition-colors"
                      >
                        <td className="p-4">
                          <div className="font-medium">{course.title}</div>
                        </td>
                        <td className="p-4 text-gray-400">{course.topics}</td>
                        <td className="p-4 text-gray-400">{course.students.toLocaleString()}</td>
                        <td className="p-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-16 bg-gray-700 rounded-full h-2">
                              <div 
                                className="bg-primary h-2 rounded-full"
                                style={{ width: `${course.completion}%` }}
                              ></div>
                            </div>
                            <span className="text-sm text-gray-400">{course.completion}%</span>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            course.status === 'active' 
                              ? 'bg-success/20 text-success' 
                              : 'bg-warning/20 text-warning'
                          }`}>
                            {course.status}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex space-x-2">
                            <button className="p-2 rounded-lg glass hover:bg-white/20 transition-colors">
                              <Edit size={16} />
                            </button>
                            <button className="p-2 rounded-lg glass hover:bg-red-500/20 transition-colors text-red-400">
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.section>

          {/* Dependencies Management */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-display font-bold">Topic Dependencies</h2>
              <button className="btn-primary px-4 py-2 text-sm flex items-center">
                <Plus size={16} className="mr-2" />
                Add Dependency
              </button>
            </div>

            <div className="card p-0 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-white/5">
                    <tr>
                      <th className="text-left p-4 font-semibold">From Topic</th>
                      <th className="text-left p-4 font-semibold">To Topic</th>
                      <th className="text-left p-4 font-semibold">Type</th>
                      <th className="text-left p-4 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dependencies.map((dep, index) => (
                      <motion.tr
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 * index }}
                        className="border-t border-white/10 hover:bg-white/5 transition-colors"
                      >
                        <td className="p-4 font-medium">{dep.from}</td>
                        <td className="p-4 text-gray-400">{dep.to}</td>
                        <td className="p-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            dep.type === 'prerequisite' 
                              ? 'bg-primary/20 text-primary' 
                              : 'bg-cyan/20 text-cyan'
                          }`}>
                            {dep.type}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex space-x-2">
                            <button className="p-2 rounded-lg glass hover:bg-white/20 transition-colors">
                              <Edit size={16} />
                            </button>
                            <button className="p-2 rounded-lg glass hover:bg-red-500/20 transition-colors text-red-400">
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Dependency Visualization */}
            <div className="mt-8 card">
              <h3 className="text-lg font-semibold mb-4">Learning Path Visualization</h3>
              <div className="flex items-center justify-center py-8">
                <div className="text-center text-gray-400">
                  <BookOpen size={48} className="mx-auto mb-4 opacity-50" />
                  <p>Interactive dependency graph would be displayed here</p>
                  <p className="text-sm mt-2">Showing topic relationships and learning paths</p>
                </div>
              </div>
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  )
}

export default Admin