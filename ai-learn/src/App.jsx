import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useState, createContext, useContext } from 'react'
import { AnimatePresence } from 'framer-motion'

// Pages
import Landing from './pages/Landing'
import Login from './pages/Login'
import Register from './pages/Register'
import CourseSelection from './pages/CourseSelection'
import Dashboard from './pages/Dashboard'
import Course from './pages/Course'
import TopicContent from './pages/TopicContent'
import OnlineCourses from './pages/OnlineCourses'
import Admin from './pages/Admin'

// Components
import Navbar from './components/Navbar'
import NotificationDrawer from './components/NotificationDrawer'

// Context
const ThemeContext = createContext()
const AuthContext = createContext()

export const useTheme = () => useContext(ThemeContext)
export const useAuth = () => useContext(AuthContext)

function App() {
  const [darkMode, setDarkMode] = useState(true)
  const [user, setUser] = useState(null)
  const [showNotifications, setShowNotifications] = useState(false)

  const toggleTheme = () => setDarkMode(!darkMode)
  
  const login = (userData) => setUser(userData)
  const logout = () => setUser(null)

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
      <AuthContext.Provider value={{ user, login, logout }}>
        <div className={darkMode ? 'dark' : ''}>
          <div className="min-h-screen bg-navy dark:bg-slate-900 transition-colors duration-300">
            <Router>
              <Navbar onNotificationClick={() => setShowNotifications(true)} />
              <AnimatePresence mode="wait">
                <Routes>
                  <Route path="/" element={<Landing />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/course-selection" element={<CourseSelection />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/course/view" element={<Course />} />
                  <Route path="/topic/:topicId" element={<TopicContent />} />
                  <Route path="/online-courses/:category" element={<OnlineCourses />} />
                  <Route path="/admin" element={<Admin />} />
                </Routes>
              </AnimatePresence>
              <NotificationDrawer 
                isOpen={showNotifications} 
                onClose={() => setShowNotifications(false)} 
              />
            </Router>
          </div>
        </div>
      </AuthContext.Provider>
    </ThemeContext.Provider>
  )
}

export default App