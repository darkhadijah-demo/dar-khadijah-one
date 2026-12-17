import { useState } from 'react'
import { supabase } from '../services/supabaseClient'

const DEMO_PASSWORD = 'demo2026'

const ROLES = [
  { label: 'Siswa', email: 'siswa@contoh.sch.id', dbRole: 'siswa' },
  { label: 'Guru', email: 'guru@contoh.sch.id', dbRole: 'guru' },
  { label: 'Kepala Sekolah', email: 'kepsek@contoh.sch.id', dbRole: 'kepala_sekolah' },
  { label: 'Admin Sekolah', email: 'admin@contoh.sch.id', dbRole: 'admin' },
  { label: 'Orang Tua/Wali', email: 'ortu@contoh.sch.id', dbRole: 'orang_tua' },
]

export default function LoginPage({ onBack, onEnter }) {
  const [role, setRole] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    const chosen = ROLES.find((r) => r.label === role)
    if (!chosen) {
      setError('Pilih peran terlebih dahulu.')
      return
    }
    setLoading(true)
    setError('')
    const { data, error: authError } = await supabase.auth.signInWithPassword({
      email: chosen.email,
      password,
    })
    if (authError) {
      setLoading(false)
      setError('Sandi salah. Gunakan sandi demo yang tertera di atas.')
      return
    }
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('role, is_active')
      .eq('id', data.user.id)
      .single()
    setLoading(false)
    if (profileError || !profile || !profile.is_active) {
      await supabase.auth.signOut()
      setError('Profil akun tidak ditemukan atau tidak aktif.')
      return
    }
    const found = ROLES.find((r) => r.dbRole === profile.role)
    onEnter(found ? found.label : chosen.label)
  }

  return (
    <div className="login-page">
      <div className="login-box">
        <h2>Masuk ke DAR KHADIJAH ONE</h2>
        <p>Pilih peran Anda, lalu masukkan sandi.</p>
        <div className="login-demo">
          Sandi demo: <strong>{DEMO_PASSWORD}</strong> (berlaku untuk semua peran)
        </div>
        <form onSubmit={handleSubmit}>
          <div className="login-label">Peran</div>
          {ROLES.map((r) => (
            <button
              type="button"
              key={r.label}
              className={'role-btn' + (role === r.label ? ' selected' : '')}
              onClick={() => setRole(r.label)}
            >
              {r.label}
            </button>
          ))}
          <label className="login-label" htmlFor="pw">Sandi</label>
          <input
            id="pw"
            type="password"
            className="login-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Ketik sandi"
          />
          {error && <div className="login-error">{error}</div>}
          <button type="submit" className="login-submit" disabled={loading}>
            {loading ? 'Memeriksa...' : 'Masuk'}
          </button>
        </form>
        <button type="button" className="back-link" onClick={onBack}>
          ← Kembali
        </button>
      </div>
    </div>
  )
}