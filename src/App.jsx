import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import StudentsPage from './pages/StudentsPage.jsx';
import TeachersPage from './pages/TeachersPage.jsx';
import CoursesPage from './pages/CoursesPage.jsx';
import SettingsPage from './pages/SettingsPage.jsx';
import LogoutPage from './pages/LogoutPage.jsx';
import Sidebar from './components/Sidebar.jsx';


function App() {
  const [count, setCount] = useState(0)

  return (
        <div className="flex h-screen">
  <Sidebar />

  <div className="flex-1">
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/students" element={<StudentsPage />} />
      <Route path="/teachers" element={<TeachersPage />} />
      <Route path="/courses" element={<CoursesPage />} />
      <Route path="/settings" element={<SettingsPage />} />
      <Route path="/logout" element={<LogoutPage />} />
    </Routes>
  </div>
</div>
  )
}

export default App
