const modules = [
  { icon: '🏫', title: 'School Administration', desc: 'Data sekolah, siswa, guru, kelas, dan tahun ajaran.' },
  { icon: '📚', title: 'Academic Management', desc: 'Mata pelajaran, jadwal, nilai, dan rapor.' },
  { icon: '💳', title: 'Financial Management', desc: 'Tagihan dan pembayaran (sandbox) serta laporan keuangan.' },
  { icon: '✅', title: 'Attendance Management', desc: 'Pencatatan kehadiran siswa dan guru.' },
  { icon: '💬', title: 'Communication Center', desc: 'Pengumuman dan notifikasi dalam aplikasi untuk seluruh warga sekolah.' },
  { icon: '📊', title: 'Monitoring & Reporting', desc: 'Pemantauan dan laporan untuk pimpinan sekolah.' },
]

const roles = ['Admin Sekolah', 'Guru', 'Kepala Sekolah', 'Siswa', 'Orang Tua/Wali']

export default function HomePage({ onLogin }) {
  return (
    <div className="page">
      <header className="hero">
        <div className="ground" />

        <div className="logo-card">
          <img src="/branding/logo.png" alt="Logo Dar Khadijah ONE" />
        </div>

        <div className="hero-center">
          <p className="school">SD Islam Dar Khadijah</p>
          <h1>DAR KHADIJAH ONE</h1>
          <p className="tagline">One School, One Digital Ecosystem</p>
          <p className="subtitle">Integrated School Management Platform</p>
          <button className="login-btn" onClick={onLogin}>Masuk</button>
        </div>

        <div className="stage">
          <img
            className="building"
            src="/branding/gedung-sekolah.png"
            alt="Gedung SD Islam Dar Khadijah"
          />
          <img
            className="mascot mascot-left"
            src="/mascots/maskot-laki.png"
            alt="Maskot siswa laki-laki"
          />
          <img
            className="mascot mascot-right"
            src="/mascots/maskot-perempuan.png"
            alt="Maskot siswi perempuan"
          />
        </div>
      </header>

      <section className="section">
        <h2>Enam Modul Utama</h2>
        <div className="grid">
          {modules.map((m) => (
            <div className="card" key={m.title}>
              <div className="icon">{m.icon}</div>
              <h3>{m.title}</h3>
              <p>{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Lima Peran Pengguna</h2>
        <div className="roles">
          {roles.map((r) => (
            <span className="role" key={r}>{r}</span>
          ))}
        </div>
      </section>

      <footer className="footer">
        Aplikasi demo untuk keperluan perkuliahan. Pembayaran hanya sandbox, bukan transaksi uang sungguhan.
      </footer>
    </div>
  )
}