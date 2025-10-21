import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Menu, X, Bell, Sun, Moon, User, LogOut } from 'lucide-react'
import { useTheme, useAuth } from '../App'

const Navbar = ({ onNotificationClick }) => {
  const [isOpen, setIsOpen] = useState(false)
  const { darkMode, toggleTheme } = useTheme()
  const { user, logout } = useAuth()
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <nav className="glass fixed top-0 w-full z-50 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-primary to-cyan rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">AI</span>
            </div>
            <span className="text-xl font-display font-bold text-gradient">AI Learn</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {user && (
              <>
                <Link 
                  to="/dashboard" 
                  className={`transition-colors ${isActive('/dashboard') ? 'text-primary' : 'text-gray-300 hover:text-white'}`}
                >
                  Dashboard
                </Link>
                <Link 
                  to="/course/ml" 
                  className={`transition-colors ${isActive('/course/ml') ? 'text-primary' : 'text-gray-300 hover:text-white'}`}
                >
                  Courses
                </Link>
              </>
            )}
          </div>

          {/* Right Side */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg glass hover:bg-white/20 transition-colors"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {user ? (
              <>
                <button
                  onClick={onNotificationClick}
                  className="p-2 rounded-lg glass hover:bg-white/20 transition-colors relative"
                >
                  <Bell size={20} />
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-warning rounded-full animate-pulse"></span>
                </button>
                
                <div className="flex items-center space-x-3">
                  <img 
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`}
                    alt="Avatar"
                    className="w-8 h-8 rounded-full"
                  />
                  <span className="text-sm font-medium">{user.name}</span>
                  <button
                    onClick={logout}
                    className="p-2 rounded-lg glass hover:bg-white/20 transition-colors"
                  >
                    <LogOut size={16} />
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="text-gray-300 hover:text-white transition-colors">
                  Login
                </Link>
                <Link to="/register" className="btn-primary">
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg glass hover:bg-white/20 transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: isOpen ? 1 : 0, height: isOpen ? 'auto' : 0 }}
        className="md:hidden glass-dark border-t border-white/10 overflow-hidden"
      >
        <div className="px-4 py-4 space-y-4">
          {user && (
            <>
              <Link 
                to="/dashboard" 
                className="block py-2 text-gray-300 hover:text-white transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Dashboard
              </Link>
              <Link 
                to="/course/ml" 
                className="block py-2 text-gray-300 hover:text-white transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Courses
              </Link>
            </>
          )}
          
          <div className="flex items-center justify-between pt-4 border-t border-white/10">
            <button
              onClick={toggleTheme}
              className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              <span>Theme</span>
            </button>
            
            {user ? (
              <button
                onClick={logout}
                className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
              >
                <LogOut size={16} />
                <span>Logout</span>
              </button>
            ) : (
              <div className="flex space-x-4">
                <Link to="/login" className="text-gray-300 hover:text-white transition-colors">
                  Login
                </Link>
                <Link to="/register" className="btn-primary text-sm px-4 py-2">
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </nav>
  )
}

export default Navbar