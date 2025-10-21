const API_URL = 'http://localhost:8000'

const getToken = () => localStorage.getItem('token')

export const api = {
  register: async (data) => {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    return res.json()
  },

  login: async (data) => {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    return res.json()
  },

  getMe: async () => {
    const res = await fetch(`${API_URL}/auth/me`, {
      headers: { 'Authorization': `Bearer ${getToken()}` }
    })
    return res.json()
  },

  selectCourse: async (courseName, learningMode = 'ai-generated') => {
    const res = await fetch(`${API_URL}/auth/select-course`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getToken()}`
      },
      body: JSON.stringify({ course_name: courseName, learning_mode: learningMode })
    })
    return res.json()
  },

  getOnlineCourses: async (category) => {
    const res = await fetch(`${API_URL}/auth/online-courses/${category}`, {
      headers: { 'Authorization': `Bearer ${getToken()}` }
    })
    return res.json()
  },

  getProgress: async () => {
    const res = await fetch(`${API_URL}/progress/`, {
      headers: { 'Authorization': `Bearer ${getToken()}` }
    })
    return res.json()
  },

  submitQuiz: async (data) => {
    const res = await fetch(`${API_URL}/quiz/submit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getToken()}`
      },
      body: JSON.stringify(data)
    })
    return res.json()
  },

  getMindmap: async () => {
    const res = await fetch(`${API_URL}/mindmap/`, {
      headers: { 'Authorization': `Bearer ${getToken()}` }
    })
    return res.json()
  }
}
