import { useState } from 'react'

const roles = ['Admin Sekolah', 'Guru', 'Kepala Sekolah', 'Siswa', 'Orang Tua/Wali']

// Sandi ini HANYA untuk demo tampilan dan sengaja ditampilkan di layar.
// Nanti diganti login sungguhan lewat Supabase Auth.
const DEMO_PASSWORD = 'demo2026'

export default function LoginPage({ onBack, onEnter }) {
  const [role, setRole] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!role) {
      setError('Pilih peran terlebih dahulu.')
      return
    }
    if (password !== DEMO_PASSWORD) {
      setError('Sandi salah. Gunakan sandi demo yang tertera di atas.')
      return
    }
    setError('')
    onEnter(role)
  }

  return (
    <div className="login-page">
      <form className="login-box" onSubmit={handleSubmit}>
        <div className="logo-card login-logo">
          <img src="/branding/logo.png" alt="Logo Dar Khadijah ONE" />
        </div>

        <h2>Masuk ke DAR KHADIJAH ONE</h2>

        <div className="login-demo">
          Mode demo untuk semua peran<br />
          Sandi: <strong>{DEMO_PASSWORD}</strong>
        </div>

        <label className="login-label">1. Pilih peran</label>
        {roles.map((r) => (
          <button
            type="button"
            key={r}
            className={role === r ? 'role-btn selected' : 'role-btn'}
            onClick={() => setRole(r)}
          >
            {r}
          </button>
        ))}

        <label className="login-label">2. Masukkan sandi</label>
        <input
          className="login-input"
          type="password"
          placeholder="Ketik sandi demo"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className="login-error">{error}</p>}

        <button type="submit" className="login-submit">Masuk</button>
        <button type="button" className="back-link" onClick={onBack}>
          ← Kembali ke halaman depan
        </button>
      </form>
    </div>
  )
}