// Data contoh (fiktif) untuk tampilan lima peran. Nanti diganti data dari database.
const page = (title, desc, rows) => ({ title, desc, rows })

const news = [
  ['📢 Pembagian Rapor Semester Ganjil', '18 Des 2026 • Wali Kelas'],
  ['📢 Pembayaran SPP Januari 2027', '15 Des 2026 • Bendahara'],
  ['📢 Libur Akhir Semester', '21 Des 2026 - 3 Jan 2027 • Admin'],
]

const notifBase = [
  ['📢 Pembagian Rapor Semester Ganjil dijadwalkan 18 Des 2026', 'Hari ini, 08.15'],
  ['🗓️ Jadwal ujian akhir sudah diperbarui', 'Kemarin, 10.05'],
  ['🎉 Libur akhir semester mulai 21 Des 2026', '15 Des 2026, 14.30'],
]

const notifFinance = ['💳 Pengingat: tagihan SPP Januari 2027 jatuh tempo 10 Jan 2027', '14 Des 2026, 16.40']

const sandboxNote = 'Pembayaran hanya sandbox, bukan uang sungguhan. (data contoh)'

export const roleData = {
  Siswa: {
    user: { name: 'Salsabila Azzahra', sub: 'Siswa Kelas 5A', avatar: '/mascots/maskot-perempuan.png' },
    greeting: { name: 'Salsabila Azzahra', text: 'Semangat belajar, raih prestasi dan berakhlak mulia! ✨' },
    menu: [
      { id: 'beranda', icon: '🏠', label: 'Beranda' },
      { id: 'akademik', icon: '📘', label: 'Akademik' },
      { id: 'keuangan', icon: '💰', label: 'Keuangan' },
      { id: 'presensi', icon: '🗓️', label: 'Presensi' },
      { id: 'informasi', icon: '📢', label: 'Informasi' },
      { id: 'laporan', icon: '📄', label: 'Laporan' },
    ],
    stats: [
      { icon: '🗓️', label: 'Kehadiran Bulan Ini', value: '95%', color: '#fde9b8' },
      { icon: '📝', label: 'Tugas Belum Selesai', value: '3', color: '#dbe8ff' },
      { icon: '⭐', label: 'Rata-rata Nilai', value: '86', color: '#d9f2e3' },
      { icon: '💳', label: 'Tagihan Bulan Ini', value: 'Rp 450.000', color: '#ece1fb' },
    ],
    panels: [
      { title: 'Jadwal Pelajaran Hari Ini', rows: [['1. Matematika', '07.00 - 08.30'], ['2. Bahasa Indonesia', '08.30 - 10.00'], ['3. Pendidikan Agama Islam', '10.15 - 11.45']] },
      { title: 'Pengumuman Terbaru', stacked: true, rows: news.slice(0, 2) },
    ],
    quick: [
      { icon: '📝', label: 'Tugas Saya', go: 'akademik' },
      { icon: '✅', label: 'Nilai', go: 'akademik' },
      { icon: '💳', label: 'Bayar SPP', go: 'keuangan' },
      { icon: '📚', label: 'Materi', go: 'akademik' },
      { icon: '👤', label: 'Profil Saya', go: 'profil' },
    ],
    promo: { title: 'Belajar, Berakhlak, Meraih Masa Depan', text: 'Bersama Dar Khadijah ONE' },
    notifications: [notifFinance, ...notifBase],
    profile: [['Nama', 'Salsabila Azzahra'], ['Peran', 'Siswa'], ['Kelas', '5A'], ['NIS', '2026-0142 (contoh)'], ['Surel demo', 'salsabila@contoh.sch.id']],
    pages: {
      akademik: page('Akademik', 'Mata pelajaran, tugas, dan nilai Anda (data contoh).', [['Matematika', 'Nilai 88'], ['Bahasa Indonesia', 'Nilai 85'], ['Pendidikan Agama Islam', 'Nilai 90'], ['IPA', 'Nilai 82']]),
      keuangan: page('Keuangan', sandboxNote, [['SPP Januari 2027', 'Rp 450.000 • Belum dibayar'], ['Uang Kegiatan Desember 2026', 'Rp 150.000 • Lunas']]),
      presensi: page('Presensi', 'Riwayat kehadiran bulan ini (data contoh).', [['Senin, 14 Des 2026', 'Hadir'], ['Selasa, 15 Des 2026', 'Hadir'], ['Rabu, 16 Des 2026', 'Izin'], ['Kamis, 17 Des 2026', 'Hadir']]),
      informasi: page('Informasi', 'Pengumuman dari sekolah.', news),
      laporan: page('Laporan', 'Rapor dan ringkasan belajar (data contoh).', [['Rapor Semester Ganjil 2026/2027', 'Menunggu dibagikan'], ['Ringkasan kehadiran', '95%']]),
    },
  },

  Guru: {
    user: { name: 'Ustazah Nur Aini, S.Pd', sub: 'Guru Matematika • Wali Kelas 5A', avatar: '' },
    greeting: { name: 'Ustazah Nur Aini', text: 'Terima kasih sudah menginspirasi murid-murid hari ini. ✨' },
    menu: [
      { id: 'beranda', icon: '🏠', label: 'Beranda' },
      { id: 'presensi', icon: '🗓️', label: 'Presensi' },
      { id: 'nilai', icon: '⭐', label: 'Nilai' },
      { id: 'tugas', icon: '📝', label: 'Tugas & Materi' },
      { id: 'rapor', icon: '📄', label: 'Rapor' },
      { id: 'informasi', icon: '📢', label: 'Informasi' },
    ],
    stats: [
      { icon: '🏫', label: 'Kelas Diampu', value: '4', color: '#dbe8ff' },
      { icon: '📝', label: 'Tugas Perlu Dinilai', value: '12', color: '#fde9b8' },
      { icon: '🗓️', label: 'Kehadiran Kelas 5A', value: '96%', color: '#d9f2e3' },
      { icon: '⏰', label: 'Jam Mengajar Hari Ini', value: '3', color: '#ece1fb' },
    ],
    panels: [
      { title: 'Jadwal Mengajar Hari Ini', rows: [['Matematika • 5A', '07.00 - 08.30'], ['Matematika • 5B', '08.30 - 10.00'], ['Matematika • 4A', '10.15 - 11.45']] },
      { title: 'Tugas Perlu Dinilai', stacked: true, rows: [['📝 Latihan Pecahan • 5A', '8 belum dinilai'], ['📝 Kuis Perkalian • 5B', '4 belum dinilai']] },
    ],
    quick: [
      { icon: '🗓️', label: 'Isi Presensi', go: 'presensi' },
      { icon: '⭐', label: 'Input Nilai', go: 'nilai' },
      { icon: '📝', label: 'Buat Tugas', go: 'tugas' },
      { icon: '📚', label: 'Unggah Materi', go: 'tugas' },
      { icon: '📢', label: 'Pengumuman', go: 'informasi' },
    ],
    promo: { title: 'Mendidik dengan Hati', text: 'Bersama Dar Khadijah ONE' },
    notifications: notifBase,
    profile: [['Nama', 'Ustazah Nur Aini, S.Pd'], ['Peran', 'Guru Mata Pelajaran & Wali Kelas'], ['Mengampu', 'Matematika'], ['Wali kelas', '5A'], ['Surel demo', 'nuraini@contoh.sch.id']],
    pages: {
      presensi: page('Presensi', 'Isi presensi kelas yang Anda ampu (data contoh).', [['5A • Matematika', '28 hadir, 1 izin'], ['5B • Matematika', '27 hadir']]),
      nilai: page('Nilai', 'Input dan rekap nilai (data contoh).', [['Latihan Pecahan • 5A', 'Rata-rata 84'], ['Kuis Perkalian • 5B', 'Rata-rata 88']]),
      tugas: page('Tugas & Materi', 'Tugas dan materi yang Anda bagikan (data contoh).', [['Latihan Pecahan', 'Tenggat 19 Des 2026'], ['Materi: Bilangan Pecahan', 'Diunggah 14 Des 2026']]),
      rapor: page('Rapor', 'Rapor kelas 5A sebagai wali kelas (data contoh).', [['Rapor kelas 5A', 'Draf • 29 siswa'], ['Status', 'Belum diajukan ke Kepala Sekolah']]),
      informasi: page('Informasi', 'Pengumuman dari sekolah.', news),
    },
  },

  'Kepala Sekolah': {
    user: { name: 'Hj. Rahmah Hidayati, M.Pd', sub: 'Kepala Sekolah', avatar: '' },
    greeting: { name: 'Ibu Rahmah', text: 'Pantau perkembangan sekolah dengan mudah. ✨' },
    menu: [
      { id: 'beranda', icon: '🏠', label: 'Beranda' },
      { id: 'monitoring', icon: '📊', label: 'Monitoring' },
      { id: 'rapor', icon: '📄', label: 'Persetujuan Rapor' },
      { id: 'laporan', icon: '📑', label: 'Laporan' },
      { id: 'informasi', icon: '📢', label: 'Informasi' },
    ],
    stats: [
      { icon: '🗓️', label: 'Kehadiran Siswa', value: '95%', color: '#fde9b8' },
      { icon: '👩‍🏫', label: 'Kehadiran Guru', value: '98%', color: '#d9f2e3' },
      { icon: '💳', label: 'Tagihan Terbayar', value: '87%', color: '#ece1fb' },
      { icon: '📄', label: 'Rapor Menunggu', value: '6', color: '#dbe8ff' },
    ],
    panels: [
      { title: 'Rapor Menunggu Persetujuan', rows: [['Kelas 5A', '29 siswa'], ['Kelas 5B', '28 siswa'], ['Kelas 4A', '30 siswa']] },
      { title: 'Pengumuman Terbaru', stacked: true, rows: news.slice(0, 2) },
    ],
    quick: [
      { icon: '📊', label: 'Monitoring', go: 'monitoring' },
      { icon: '✅', label: 'Setujui Rapor', go: 'rapor' },
      { icon: '💰', label: 'Laporan Keuangan', go: 'laporan' },
      { icon: '🗓️', label: 'Laporan Presensi', go: 'laporan' },
      { icon: '📢', label: 'Pengumuman', go: 'informasi' },
    ],
    promo: { title: 'Sekolah Terpantau, Mutu Terjaga', text: 'Bersama Dar Khadijah ONE' },
    notifications: [['📄 6 rapor menunggu persetujuan Anda', 'Hari ini, 07.50'], ...notifBase],
    profile: [['Nama', 'Hj. Rahmah Hidayati, M.Pd'], ['Peran', 'Kepala Sekolah'], ['Surel demo', 'kepsek@contoh.sch.id']],
    pages: {
      monitoring: page('Monitoring', 'Ringkasan kondisi sekolah hari ini (data contoh).', [['Kehadiran siswa', '95%'], ['Kehadiran guru', '98%'], ['Tagihan terbayar bulan ini', '87%']]),
      rapor: page('Persetujuan Rapor', 'Rapor yang menunggu persetujuan (data contoh).', [['Kelas 5A', 'Menunggu'], ['Kelas 5B', 'Menunggu'], ['Kelas 4A', 'Menunggu']]),
      laporan: page('Laporan', 'Laporan sekolah (data contoh).', [['Laporan akademik Semester Ganjil', 'Tersedia'], ['Laporan keuangan Desember 2026', 'Tersedia'], ['Laporan presensi bulanan', 'Tersedia']]),
      informasi: page('Informasi', 'Pengumuman dari sekolah.', news),
    },
  },

  'Admin Sekolah': {
    user: { name: 'Ahmad Fauzi', sub: 'Admin Sekolah', avatar: '' },
    greeting: { name: 'Ahmad Fauzi', text: 'Kelola data sekolah dengan rapi dan tepercaya. ✨' },
    menu: [
      { id: 'beranda', icon: '🏠', label: 'Beranda' },
      { id: 'datasekolah', icon: '🏫', label: 'Data Sekolah' },
      { id: 'akademik', icon: '📘', label: 'Akademik' },
      { id: 'keuangan', icon: '💰', label: 'Keuangan' },
      { id: 'presensi', icon: '🗓️', label: 'Presensi' },
      { id: 'informasi', icon: '📢', label: 'Informasi' },
    ],
    stats: [
      { icon: '👥', label: 'Jumlah Siswa', value: '842', color: '#dbe8ff' },
      { icon: '👩‍🏫', label: 'Jumlah Guru', value: '78', color: '#d9f2e3' },
      { icon: '🏫', label: 'Jumlah Kelas', value: '24', color: '#fde9b8' },
      { icon: '💳', label: 'Tagihan Belum Lunas', value: '37', color: '#ece1fb' },
    ],
    panels: [
      { title: 'Aktivitas Terbaru', stacked: true, rows: [['Data siswa baru ditambahkan', 'Hari ini, 09.10'], ['Kelas 5A diperbarui', 'Kemarin, 13.20'], ['Tagihan SPP Januari dibuat', '15 Des 2026']] },
      { title: 'Pengumuman Terbaru', stacked: true, rows: news.slice(0, 2) },
    ],
    quick: [
      { icon: '👥', label: 'Data Siswa', go: 'datasekolah' },
      { icon: '👩‍🏫', label: 'Data Guru', go: 'datasekolah' },
      { icon: '🏫', label: 'Kelas', go: 'akademik' },
      { icon: '💳', label: 'Tagihan', go: 'keuangan' },
      { icon: '📢', label: 'Pengumuman', go: 'informasi' },
    ],
    promo: { title: 'Satu Sekolah, Satu Ekosistem Digital', text: 'Bersama Dar Khadijah ONE' },
    notifications: [['💳 5 bukti pembayaran menunggu verifikasi', 'Hari ini, 09.30'], ...notifBase],
    profile: [['Nama', 'Ahmad Fauzi'], ['Peran', 'Admin Sekolah'], ['Surel demo', 'admin@contoh.sch.id']],
    pages: {
      datasekolah: page('Data Sekolah', 'Siswa, guru, kelas, dan tahun ajaran (data contoh).', [['Tahun ajaran aktif', '2026/2027'], ['Semester aktif', 'Ganjil'], ['Jumlah siswa aktif', '842'], ['Jumlah guru', '78']]),
      akademik: page('Akademik', 'Kelas, mata pelajaran, dan jadwal (data contoh).', [['Rombongan belajar', '24 kelas'], ['Mata pelajaran', '14 mapel'], ['Jadwal pelajaran', 'Terbit']]),
      keuangan: page('Keuangan', sandboxNote, [['SPP Januari 2027', '37 belum lunas'], ['Bukti pembayaran menunggu verifikasi', '5 bukti'], ['Terbayar bulan ini', 'Rp 312.000.000']]),
      presensi: page('Presensi', 'Pantauan presensi seluruh kelas (data contoh).', [['Kehadiran siswa hari ini', '95%'], ['Kelas belum mengisi presensi', '2 kelas']]),
      informasi: page('Informasi', 'Pengumuman dari sekolah.', news),
    },
  },

  'Orang Tua/Wali': {
    user: { name: 'Bapak Hasan Azzahra', sub: 'Wali dari Salsabila Azzahra (5A)', avatar: '' },
    greeting: { name: 'Bapak Hasan', text: 'Dampingi ananda belajar dengan tenang bersama sekolah. ✨' },
    menu: [
      { id: 'beranda', icon: '🏠', label: 'Beranda' },
      { id: 'anak', icon: '🧒', label: 'Perkembangan Anak' },
      { id: 'keuangan', icon: '💰', label: 'Keuangan' },
      { id: 'presensi', icon: '🗓️', label: 'Presensi' },
      { id: 'informasi', icon: '📢', label: 'Informasi' },
      { id: 'laporan', icon: '📄', label: 'Laporan' },
    ],
    stats: [
      { icon: '🗓️', label: 'Kehadiran Ananda', value: '95%', color: '#fde9b8' },
      { icon: '⭐', label: 'Rata-rata Nilai', value: '86', color: '#d9f2e3' },
      { icon: '💳', label: 'Tagihan Bulan Ini', value: 'Rp 450.000', color: '#ece1fb' },
      { icon: '📢', label: 'Pengumuman Baru', value: '2', color: '#dbe8ff' },
    ],
    panels: [
      { title: 'Tagihan Ananda', stacked: true, rows: [['SPP Januari 2027', 'Rp 450.000 • Belum dibayar'], ['Uang Kegiatan Desember 2026', 'Rp 150.000 • Lunas']] },
      { title: 'Pengumuman Terbaru', stacked: true, rows: news.slice(0, 2) },
    ],
    quick: [
      { icon: '💳', label: 'Bayar Tagihan', go: 'keuangan' },
      { icon: '⭐', label: 'Lihat Nilai', go: 'anak' },
      { icon: '🗓️', label: 'Presensi Ananda', go: 'presensi' },
      { icon: '📄', label: 'Rapor', go: 'laporan' },
      { icon: '📢', label: 'Pengumuman', go: 'informasi' },
    ],
    promo: { title: 'Tumbuh Bersama, Sekolah dan Keluarga', text: 'Bersama Dar Khadijah ONE' },
    notifications: [notifFinance, ...notifBase],
    profile: [['Nama', 'Bapak Hasan Azzahra'], ['Peran', 'Orang Tua/Wali'], ['Ananda', 'Salsabila Azzahra (5A)'], ['Surel demo', 'hasan@contoh.sch.id']],
    pages: {
      anak: page('Perkembangan Anak', 'Nilai ananda (data contoh).', [['Matematika', 'Nilai 88'], ['Bahasa Indonesia', 'Nilai 85'], ['Pendidikan Agama Islam', 'Nilai 90']]),
      keuangan: page('Keuangan', sandboxNote, [['SPP Januari 2027', 'Rp 450.000 • Belum dibayar'], ['Uang Kegiatan Desember 2026', 'Rp 150.000 • Lunas']]),
      presensi: page('Presensi Ananda', 'Riwayat kehadiran bulan ini (data contoh).', [['Senin, 14 Des 2026', 'Hadir'], ['Selasa, 15 Des 2026', 'Hadir'], ['Rabu, 16 Des 2026', 'Izin'], ['Kamis, 17 Des 2026', 'Hadir']]),
      informasi: page('Informasi', 'Pengumuman dari sekolah.', news),
      laporan: page('Laporan', 'Rapor ananda (data contoh).', [['Rapor Semester Ganjil 2026/2027', 'Menunggu dibagikan']]),
    },
  },
}