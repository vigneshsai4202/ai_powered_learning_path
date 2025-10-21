# AI Learn - AI-Powered Adaptive Learning Platform

A modern, premium frontend for an AI-powered adaptive learning platform built with React, Vite, Tailwind CSS, Framer Motion, and Recharts.

## 🚀 Features

### Core Pages
- **Landing Page**: Hero section with animated elements, feature cards, and CTAs
- **Authentication**: Login/Register pages with glassmorphism design
- **Dashboard**: Comprehensive learning dashboard with analytics and progress tracking
- **Course Page**: Interactive course timeline with topic cards and progress rings
- **Admin Panel**: Course and dependency management interface

### Key Components
- **Responsive Design**: Mobile-first approach with tablet and desktop breakpoints
- **Dark/Light Mode**: Theme toggle with smooth transitions
- **Glassmorphism UI**: Modern glass-effect cards with backdrop blur
- **Animations**: Framer Motion animations throughout the interface
- **Charts & Analytics**: Recharts integration for progress visualization
- **Gamification**: XP system, levels, streaks, and achievements
- **AI Feedback**: Personalized recommendations and feedback modals

### Interactive Elements
- **Quiz System**: Multi-step quiz modal with progress tracking
- **Achievement System**: Unlockable badges with confetti animations
- **Notification Drawer**: Slide-in notifications panel
- **Progress Tracking**: Animated progress rings and bars
- **AI Recommendations**: JSON-style AI feedback display

## 🎨 Design System

### Color Palette
- **Navy Background**: `#0F172A`
- **Primary**: `#6366F1` (Indigo)
- **Accent**: `#22D3EE` (Cyan)
- **Success**: `#10B981`
- **Warning**: `#FACC15`

### Typography
- **Display Font**: Poppins
- **Body Font**: Inter

### UI Elements
- **Glassmorphism**: Backdrop blur with semi-transparent backgrounds
- **Rounded Corners**: `rounded-2xl` for cards and buttons
- **Gradients**: Primary to cyan gradients for CTAs and accents
- **Animations**: Smooth transitions and micro-interactions

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Recharts** - Chart library for analytics
- **React Router DOM** - Client-side routing
- **Lucide React** - Icon library
- **Headless UI** - Unstyled UI components

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-learn
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 🎯 Usage

### Authentication
- Use any email/password combination to login (mock authentication)
- Registration creates a new user profile with Level 1, 0 XP

### Navigation
- **Landing**: Marketing page with features and CTAs
- **Dashboard**: Main learning interface after login
- **Courses**: Course details with topic timeline
- **Admin**: Management interface for courses and dependencies

### Interactive Features
- **Theme Toggle**: Switch between light/dark modes
- **Notifications**: Click bell icon to view notifications
- **Quiz System**: Click "Take Quiz" on any unlocked topic
- **Achievements**: Hover over achievement badges for animations
- **Progress Tracking**: All progress is animated and responsive

## 🎮 Gamification Features

### XP System
- Earn XP by completing lessons and quizzes
- Animated XP counter on dashboard
- Level progression based on total XP

### Streak System
- Daily learning streak tracking
- Pulsing flame icon for active streaks
- Streak reminders in notifications

### Achievement System
- 6 different achievement categories
- Unlock animations with confetti effects
- Shine effects on unlocked badges

### AI Feedback
- Personalized recommendations based on performance
- JSON-style data display for technical feel
- Glowing modal effects for premium experience

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Mobile Features
- Hamburger navigation menu
- Collapsible sections
- Touch-friendly interactions
- Optimized card layouts

## 🎨 Customization

### Theme Colors
Edit `tailwind.config.js` to customize the color palette:

```javascript
theme: {
  extend: {
    colors: {
      navy: '#0F172A',
      primary: '#6366F1',
      cyan: '#22D3EE',
      // Add your custom colors
    }
  }
}
```

### Animations
Customize animations in `src/index.css`:

```css
@layer components {
  .custom-animation {
    @apply animate-pulse hover:scale-105 transition-all duration-300;
  }
}
```

## 🔧 Development

### Project Structure
```
src/
├── components/          # Reusable UI components
├── pages/              # Page components
├── data/               # Mock data and constants
├── utils/              # Helper functions
├── App.jsx             # Main app component with routing
├── main.jsx            # App entry point
└── index.css           # Global styles and Tailwind imports
```

### Adding New Features
1. Create component in `src/components/`
2. Add routing in `App.jsx`
3. Update mock data in `src/data/mockData.js`
4. Add animations with Framer Motion
5. Ensure responsive design

## 🚀 Deployment

The app is built with Vite and can be deployed to any static hosting service:

```bash
npm run build
# Deploy the 'dist' folder to your hosting service
```

## 📄 License

This project is for educational and demonstration purposes.

---

**AI Learn** - Learn Smarter with AI 🚀