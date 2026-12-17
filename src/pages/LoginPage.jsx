const roles = ['Admin Sekolah', 'Guru', 'Kepala Sekolah', 'Siswa', 'Orang Tua/Wali']

export default function LoginPage({ onBack, onEnter }) {
  return (
    <div className="login-page">
      <div className="login-box">
        <div className="logo-card login-logo">
          <img src="/branding/logo.png" alt="Logo Dar Khadijah ONE" />
        </div>

        <h2>Masuk ke DAR KHADIJAH ONE</h2>
        <p className="login-note">
          Mode contoh: belum terhubung ke database. Pilih peran untuk melihat tampilannya.
        </p>

        {roles.map((r) => (
          <button className="role-btn" key={r} onClick={() => onEnter(r)}>
            Masuk sebagai {r}
          </button>
        ))}

        <button className="back-link" onClick={onBack}>← Kembali ke halaman depan</button>
      </div>
    </div>
  )
}