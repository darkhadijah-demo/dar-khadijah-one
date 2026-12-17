import { useState } from 'react'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RoleDashboard from './pages/RoleDashboard'

export default function App() {
  const [view, setView] = useState('home')
  const [role, setRole] = useState('')

  if (view === 'login') {
    return (
      <LoginPage
        onBack={() => setView('home')}
        onEnter={(r) => {
          setRole(r)
          setView('dashboard')
        }}
      />
    )
  }

  if (view === 'dashboard') {
    return <RoleDashboard role={role} onLogout={() => setView('home')} />
  }

  return <HomePage onLogin={() => setView('login')} />
}