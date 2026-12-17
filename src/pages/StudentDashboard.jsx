import './dashboard.css'

const menu = [
  { icon: '🏠', label: 'Beranda', active: true },
  { icon: '📘', label: 'Akademik' },
  { icon: '💰', label: 'Keuangan' },
  { icon: '🗓️', label: 'Presensi' },
  { icon: '📢', label: 'Informasi' },
  { icon: '📄', label: 'Laporan' },
  { icon: '⚙️', label: 'Pengaturan' },
]

const stats = [
  { icon: '🗓️', label: 'Kehadiran Bulan Ini', value: '95%', color: '#fde9b8' },
  { icon: '📝', label: 'Tugas Belum Selesai', value: '3', color: '#dbe8ff' },
  { icon: '⭐', label: 'Rata-rata Nilai', value: '86', color: '#d9f2e3' },
  { icon: '💳', label: 'Tagihan Bulan Ini', value: 'Rp 450.000', color: '#ece1fb' },
]

const schedule = [
  { no: 1, name: 'Matematika', time: '07.00 - 08.30' },
  { no: 2, name: 'Bahasa Indonesia', time: '08.30 - 10.00' },
  { no: 3, name: 'Pendidikan Agama Islam', time: '10.15 - 11.45' },
]

const news = [
  { title: 'Pembagian Rapor Semester Ganjil', meta: '18 Des 2026 • Wali Kelas' },
  { title: 'Pembayaran SPP Januari 2027', meta: '15 Des 2026 • Bendahara' },
]

const quick = [
  { icon: '📝', label: 'Tugas Saya' },
  { icon: '✅', label: 'Nilai' },
  { icon: '💳', label: 'Bayar SPP' },
  { icon: '📚', label: 'Materi' },
  { icon: '👤', label: 'Profil Saya' },
]

export default function StudentDashboard({ onLogout }) {
  return (
    <div className="dash">
      {/* Menu samping (laptop) */}
      <aside className="dash-side">
        <div className="dash-logo">
          <img src="/branding/logo.png" alt="Dar Khadijah ONE" />
        </div>
        <ul className="dash-menu">
          {menu.map((m) => (
            <li key={m.label}>
              <button className={m.active ? 'active' : ''}>
                <span>{m.icon}</span> {m.label}
              </button>
            </li>
          ))}
        </ul>
        <button className="dash-logout" onClick={onLogout}>← Keluar</button>
      </aside>

      <main className="dash-main">
        {/* Bar atas */}
        <div className="dash-top">
          <input className="dash-search" placeholder="Cari informasi di Dar Khadijah ONE..." />
          <div className="dash-bell">🔔<span className="badge">3</span></div>
          <div className="dash-user">
            <img src="/mascots/maskot-perempuan.png" alt="Foto profil" />
            <div>
              <strong>Salsabila Azzahra</strong>
              <small>Siswa Kelas 5A</small>
            </div>
          </div>
          <button className="dash-logout-top" onClick={onLogout}>Keluar</button>
        </div>

        <p className="dash-demo">Tampilan contoh • data fiktif, belum terhubung database</p>

        {/* Banner sapaan */}
        <section className="dash-banner">
          <div className="banner-mascots">
            <img src="/mascots/maskot-laki.png" alt="" />
            <img src="/mascots/maskot-perempuan.png" alt="" />
          </div>
          <div className="banner-text">
            <p>Assalamu'alaikum,</p>
            <h2>Salsabila Azzahra! 👋</h2>
            <p>Semangat belajar, raih prestasi dan berakhlak mulia! ✨</p>
          </div>
          <img className="banner-building" src="/branding/gedung-sekolah.png" alt="" />
        </section>

        {/* Kartu angka */}
        <section className="dash-stats">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <div className="stat-icon" style={{ background: s.color }}>{s.icon}</div>
              <div>
                <small>{s.label}</small>
                <strong>{s.value}</strong>
              </div>
            </div>
          ))}
        </section>

        {/* Jadwal dan pengumuman */}
        <section className="dash-row">
          <div className="panel">
            <h3>Jadwal Pelajaran Hari Ini</h3>
            {schedule.map((s) => (
              <div className="row" key={s.no}>
                <span>{s.no}. {s.name}</span>
                <small>{s.time}</small>
              </div>
            ))}
          </div>
          <div className="panel">
            <h3>Pengumuman Terbaru</h3>
            {news.map((n) => (
              <div className="row news" key={n.title}>
                <span>📢 {n.title}</span>
                <small>{n.meta}</small>
              </div>
            ))}
          </div>
        </section>

        {/* Menu cepat dan ajakan */}
        <section className="dash-row">
          <div className="panel">
            <h3>Menu Cepat</h3>
            <div className="quick">
              {quick.map((q) => (
                <button key={q.label}>
                  <span>{q.icon}</span>
                  {q.label}
                </button>
              ))}
            </div>
          </div>
          <div className="promo">
            <span>⭐</span>
            <div>
              <h3>Belajar, Berakhlak, Meraih Masa Depan</h3>
              <p>Bersama Dar Khadijah ONE</p>
            </div>
          </div>
        </section>
      </main>

      {/* Menu bawah (HP) */}
      <nav className="dash-bottom">
        <button className="active">🏠<small>Beranda</small></button>
        <button>🔔<small>Notifikasi</small></button>
        <button onClick={onLogout}>👤<small>Keluar</small></button>
      </nav>
    </div>
  )
}