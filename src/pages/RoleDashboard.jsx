import { useEffect } from 'react'
import { supabase } from '../services/supabaseClient'
import { useState } from 'react'
import './dashboard.css'
import { roleData } from '../config/roleData'

function Avatar({ user }) {
  if (user.avatar) return <img src={user.avatar} alt="Foto profil" />
  const initial = user.name.replace(/^(Ustazah|Hj\.|Bapak)\s+/, '').charAt(0)
  return <div className="avatar-initial">{initial}</div>
}

function Panel({ p }) {
  return (
    <div className="panel">
      <h3>{p.title}</h3>
      {p.rows.map((r, i) => (
        <div className={p.stacked ? 'row news' : 'row'} key={i}>
          <span>{r[0]}</span>
          <small>{r[1]}</small>
        </div>
      ))}
    </div>
  )
}

function Home({ cfg, go }) {
  return (
    <>
      <section className="dash-banner">
        <div className="banner-mascots">
          <img src="/mascots/maskot-laki.png" alt="" />
          <img src="/mascots/maskot-perempuan.png" alt="" />
        </div>
        <div className="banner-text">
          <p>Assalamu'alaikum,</p>
          <h2>{cfg.greeting.name}! 👋</h2>
          <p>{cfg.greeting.text}</p>
        </div>
        <img className="banner-building" src="/branding/gedung-sekolah.png" alt="" />
      </section>

      <section className="dash-stats">
        {cfg.stats.map((s) => (
          <div className="stat" key={s.label}>
            <div className="stat-icon" style={{ background: s.color }}>{s.icon}</div>
            <div>
              <small>{s.label}</small>
              <strong>{s.value}</strong>
            </div>
          </div>
        ))}
      </section>

      <section className="dash-row">
        {cfg.panels.map((p) => (
          <Panel key={p.title} p={p} />
        ))}
      </section>

      <section className="dash-row">
        <div className="panel">
          <h3>Menu Cepat</h3>
          <div className="quick">
            {cfg.quick.map((q) => (
              <button key={q.label} onClick={() => go(q.go)}>
                <span>{q.icon}</span>
                {q.label}
              </button>
            ))}
          </div>
        </div>
        <div className="promo">
          <span>⭐</span>
          <div>
            <h3>{cfg.promo.title}</h3>
            <p>{cfg.promo.text}</p>
          </div>
        </div>
      </section>
    </>
  )
}

function NotificationsPage({ items }) {
  const [rows, setRows] = useState(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let active = true
    supabase
      .from('notifications')
      .select('id, title, body, is_read, created_at')
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (!active) return
        if (error) setFailed(true)
        else setRows(data)
      })
    return () => {
      active = false
    }
  }, [])

  return (
    <div className="page-box">
      <h2>Notifikasi</h2>
      <p className="page-desc">
        {failed
          ? 'Pemberitahuan terbaru untuk Anda (data contoh).'
          : 'Pemberitahuan terbaru untuk Anda.'}
      </p>
      <div className="panel">
        {failed &&
          items.map((n, i) => (
            <div className="row news" key={i}>
              <span>{n[0]}</span>
              <small>{n[1]}</small>
            </div>
          ))}
        {!failed && rows === null && <div className="row">Memuat...</div>}
        {!failed && rows && rows.length === 0 && (
          <div className="row">Belum ada notifikasi.</div>
        )}
        {!failed &&
          rows &&
          rows.map((n) => (
            <div className="row news" key={n.id}>
              <span>{n.title}</span>
              <small>
                {new Date(n.created_at).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </small>
            </div>
          ))}
      </div>
    </div>
  )
}
function ProfilePage({ cfg }) {
  return (
    <div className="page-box">
      <h2>Profil Saya</h2>
      <p className="page-desc">Data fiktif untuk demo.</p>
      <div className="panel">
        {cfg.profile.map((r) => (
          <div className="row" key={r[0]}>
            <span>{r[0]}</span>
            <small>{r[1]}</small>
          </div>
        ))}
      </div>
    </div>
  )
}

function SamplePage({ info }) {
  if (!info) {
    return (
      <div className="page-box">
        <h2>Segera hadir</h2>
        <p className="page-desc">Halaman ini sedang disiapkan.</p>
      </div>
    )
  }
  return (
    <div className="page-box">
      <h2>{info.title}</h2>
      <p className="page-desc">{info.desc}</p>
      <div className="panel">
        {info.rows.map((r, i) => (
          <div className="row news" key={i}>
            <span>{r[0]}</span>
            <small>{r[1]}</small>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function RoleDashboard({ role, onLogout }) {
  const cfg = roleData[role]
  const [page, setPage] = useState('beranda')
  if (!cfg) return null

  const go = (id) => {
    setPage(id)
    window.scrollTo(0, 0)
  }

  let content
  if (page === 'beranda') content = <Home cfg={cfg} go={go} />
  else if (page === 'notifikasi') content = <NotificationsPage items={cfg.notifications} />
  else if (page === 'profil') content = <ProfilePage cfg={cfg} />
  else content = <SamplePage info={cfg.pages[page]} />

  return (
    <div className="dash">
      {/* Menu samping (laptop) */}
      <aside className="dash-side">
        <div className="dash-logo">
          <img src="/branding/logo.png" alt="Dar Khadijah ONE" />
        </div>
        <ul className="dash-menu">
          {cfg.menu.map((m) => (
            <li key={m.id}>
              <button className={page === m.id ? 'active' : ''} onClick={() => go(m.id)}>
                <span>{m.icon}</span> {m.label}
              </button>
            </li>
          ))}
        </ul>
        <button className="dash-logout" onClick={onLogout}>← Keluar</button>
      </aside>

      <main className="dash-main">
        <div className="dash-top">
          <input className="dash-search" placeholder="Cari informasi di Dar Khadijah ONE..." />
          <button className="dash-bell" onClick={() => go('notifikasi')}>
            🔔<span className="badge">{cfg.notifications.length}</span>
          </button>
          <div className="dash-user" onClick={() => go('profil')}>
            <Avatar user={cfg.user} />
            <div>
              <strong>{cfg.user.name}</strong>
              <small>{cfg.user.sub}</small>
            </div>
          </div>
          <button className="dash-logout-top" onClick={onLogout}>Keluar</button>
        </div>

        <p className="dash-demo">Tampilan contoh • data fiktif, belum terhubung database</p>

        {/* Menu geser (HP) */}
        <nav className="dash-chips">
          {cfg.menu.map((m) => (
            <button key={m.id} className={page === m.id ? 'active' : ''} onClick={() => go(m.id)}>
              {m.icon} {m.label}
            </button>
          ))}
        </nav>

        {content}
      </main>

      {/* Menu bawah (HP) */}
      <nav className="dash-bottom">
        <button className={page === 'beranda' ? 'active' : ''} onClick={() => go('beranda')}>🏠<small>Beranda</small></button>
        <button className={page === 'notifikasi' ? 'active' : ''} onClick={() => go('notifikasi')}>🔔<small>Notifikasi</small></button>
        <button className={page === 'profil' ? 'active' : ''} onClick={() => go('profil')}>👤<small>Profil</small></button>
        <button onClick={onLogout}>🚪<small>Keluar</small></button>
      </nav>
    </div>
  )
}