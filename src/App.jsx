import { useState } from 'react'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import StudentDashboard from './pages/StudentDashboard'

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
    if (role === 'Siswa') {
      return <StudentDashboard onLogout={() => setView('home')} />
    }
    return (
      <div className="placeholder-page">
        <div>
          <h2>Tampilan {role}</h2>
          <p>Tampilan untuk peran ini sedang disiapkan.</p>
          <button className="back-link" onClick={() => setView('home')}>← Kembali ke halaman depan</button>
        </div>
      </div>
    )
  }

  return <HomePage onLogin={() => setView('login')} />
}