import { CaseReport, HandlerProfile, ReporterProfile } from '../types/ruangAman';

export const HANDLERS: HandlerProfile[] = [
  {
    id: 'h-1',
    name: 'Nadia Prameswari, M.Psi.',
    initials: 'NP',
    role: 'Psikolog Pendidikan · Lembaga RUANG AMAN',
    expertise: 'Konseling dan dukungan psikososial',
    description:
      'Mendampingi siswa SMP dan SMA dalam pemulihan rasa aman, regulasi emosi, dan penyusunan rencana perlindungan diri yang nyaman.',
    availability: 'Tersedia',
    experienceYears: 7,
    accentColor: '#15966B',
  },
  {
    id: 'h-2',
    name: 'Bagas Pratama, S.Sos.',
    initials: 'BP',
    role: 'Pendamping Kasus Anak · Lembaga RUANG AMAN',
    expertise: 'Pendampingan siswa',
    description:
      'Berpengalaman menjadi pendamping utama pelapor dari tahap penerimaan cerita hingga penyusunan langkah aman di lingkungan sekolah.',
    availability: 'Tersedia',
    experienceYears: 5,
    accentColor: '#0B6249',
  },
  {
    id: 'h-3',
    name: 'Raka Mahendra, S.Kom.',
    initials: 'RM',
    role: 'Spesialis Keamanan Digital · Lembaga RUANG AMAN',
    expertise: 'Penanganan perundungan digital',
    description:
      'Menangani kasus cyberbullying di grup kelas maupun media sosial, termasuk panduan pengamanan akun dan dokumentasi bukti digital.',
    availability: 'Tersedia',
    experienceYears: 6,
    accentColor: '#1B7F8C',
  },
  {
    id: 'h-4',
    name: 'Sinta Kusuma, S.H.',
    initials: 'SK',
    role: 'Koordinator Perlindungan · Lembaga RUANG AMAN',
    expertise: 'Mediasi dan koordinasi perlindungan',
    description:
      'Menyusun koordinasi terstruktur bersama wali atau pihak sekolah apabila diperlukan langkah perlindungan lanjutan bagi siswa.',
    availability: 'Jadwal Terbatas',
    experienceYears: 9,
    accentColor: '#20332D',
  },
];

export const INITIAL_REPORTER_PROFILE: ReporterProfile = {
  displayName: 'Siswa Simulasi',
  schoolLevel: 'SMA',
  defaultIdentityMode: 'samaran',
};

export const INITIAL_REPORTS: CaseReport[] = [
  {
    id: 'RA-2026-001',
    category: 'Bullying verbal',
    chronology:
      'Selama dua minggu terakhir saat jam istirahat di area koridor lantai dua, beberapa teman dari kelas paralel berulang kali melontarkan ejekan terkait logat bicara dan penampilan. Kejadian membuat pelapor merasa cemas setiap kali hendak keluar kelas.',
    location: 'Koridor Lantai 2 Dekat Ruang Perpustakaan',
    incidentDate: '2026-12-03',
    incidentTime: '10:15',
    supportingInfo: 'Disaksikan oleh dua teman sekelas saat pergantian jam pelajaran.',
    identityMode: 'samaran',
    reporterLabel: 'Pelapor Samaran #01',
    schoolLevel: 'SMP',
    preferredHandlerId: 'h-1',
    assignedHandlerId: undefined,
    status: 'Sedang ditinjau admin',
    createdAt: '2026-12-04T09:10:00.000Z',
    updatedAt: '2026-12-04T11:30:00.000Z',
    adminNote: 'Laporan sedang ditelaah untuk memastikan kecocokan bidang konseling psikososial.',
    timeline: [
      {
        status: 'Laporan diterima',
        timestamp: '2026-12-04T09:10:00.000Z',
        note: 'Laporan berhasil dicatat oleh sistem simulasi RUANG AMAN.',
        actor: 'Sistem RUANG AMAN',
      },
      {
        status: 'Sedang ditinjau admin',
        timestamp: '2026-12-04T11:30:00.000Z',
        note: 'Admin lembaga independen sedang meninjau kronologi dan preferensi petugas.',
        actor: 'Admin RUANG AMAN',
      },
    ],
    messages: [],
  },
  {
    id: 'RA-2026-002',
    category: 'Cyberbullying',
    chronology:
      'Foto aktivitas kegiatan ekstrakurikuler diedit dengan teks bernada merendahkan lalu disebarkan ke grup obrolan angkatan tanpa izin. Setelah diminta menghapus, pelaku justru menambah komentar ejekan.',
    location: 'Grup Obrolan Angkatan & Media Sosial',
    incidentDate: '2026-12-01',
    incidentTime: '19:40',
    supportingInfo: 'Pelapor telah menyimpan tangkapan layar percakapan secara pribadi.',
    identityMode: 'terbuka',
    reporterLabel: 'Pelapor Terdaftar (Siswa SMA)',
    schoolLevel: 'SMA',
    preferredHandlerId: 'h-3',
    assignedHandlerId: 'h-3',
    status: 'Petugas telah ditugaskan',
    createdAt: '2026-12-02T08:20:00.000Z',
    updatedAt: '2026-12-02T14:05:00.000Z',
    adminNote: 'Ditugaskan kepada Spesialis Penanganan Perundungan Digital sesuai kebutuhan laporan.',
    timeline: [
      {
        status: 'Laporan diterima',
        timestamp: '2026-12-02T08:20:00.000Z',
        note: 'Laporan tercatat oleh sistem simulasi RUANG AMAN.',
        actor: 'Sistem RUANG AMAN',
      },
      {
        status: 'Sedang ditinjau admin',
        timestamp: '2026-12-02T10:00:00.000Z',
        note: 'Admin memverifikasi kategori perundungan digital.',
        actor: 'Admin RUANG AMAN',
      },
      {
        status: 'Petugas telah ditugaskan',
        timestamp: '2026-12-02T14:05:00.000Z',
        note: 'Raka Mahendra, S.Kom. dikonfirmasi sebagai petugas pendamping kasus.',
        actor: 'Admin RUANG AMAN',
      },
    ],
    messages: [
      {
        id: 'm-201',
        senderRole: 'petugas',
        senderName: 'Raka Mahendra, S.Kom.',
        text: 'Halo, terima kasih sudah berani bercerita di RUANG AMAN. Saya Raka dari tim penanganan perundungan digital. Untuk langkah awal, jangan membalas pesan di grup tersebut ya. Apakah tangkapan layar masih tersimpan aman?',
        timestamp: '2026-12-02T14:20:00.000Z',
      },
      {
        id: 'm-202',
        senderRole: 'pelapor',
        senderName: 'Pelapor (Simulasi)',
        text: 'Halo Kak Raka, masih tersimpan di galeri HP saya. Saya takut kalau nanti akun saya ikut diserang atau disebar lagi.',
        timestamp: '2026-12-02T15:02:00.000Z',
      },
      {
        id: 'm-203',
        senderRole: 'petugas',
        senderName: 'Raka Mahendra, S.Kom.',
        text: 'Kekhawatiranmu sangat wajar. Mari kita amankan pengaturan privasi akunmu terlebih dahulu, dan kami akan mendampingi penyusunan laporan pencegahan penyebaran ulang tanpa mengekspos identitasmu.',
        timestamp: '2026-12-02T15:18:00.000Z',
      },
    ],
  },
  {
    id: 'RA-2026-003',
    category: 'Bullying sosial',
    chronology:
      'Dalam tugas kelompok mata pelajaran IPS, pelapor sengaja dikeluarkan dari daftar kelompok dan siswa lain diminta tidak duduk berdekatan saat makan siang di kantin selama lebih dari satu pekan.',
    location: 'Ruang Kelas & Kantin Sekolah',
    incidentDate: '2026-11-26',
    incidentTime: '12:00',
    supportingInfo: 'Sudah berlangsung sejak pembagian kelompok semester ini.',
    identityMode: 'samaran',
    reporterLabel: 'Pelapor Samaran #03',
    schoolLevel: 'SMP',
    preferredHandlerId: 'h-2',
    assignedHandlerId: 'h-1',
    status: 'Proses penanganan berlangsung',
    createdAt: '2026-11-27T13:00:00.000Z',
    updatedAt: '2026-12-01T09:45:00.000Z',
    adminNote:
      'Petugas disesuaikan ke Nadia Prameswari, M.Psi. untuk fokus dukungan psikososial karena Bagas sedang menangani kasus penuh pada minggu tersebut.',
    timeline: [
      {
        status: 'Laporan diterima',
        timestamp: '2026-11-27T13:00:00.000Z',
        note: 'Laporan berhasil masuk ke sistem RUANG AMAN.',
        actor: 'Sistem RUANG AMAN',
      },
      {
        status: 'Sedang ditinjau admin',
        timestamp: '2026-11-27T16:10:00.000Z',
        note: 'Admin meninjau dampak sosial dan emosional pada pelapor.',
        actor: 'Admin RUANG AMAN',
      },
      {
        status: 'Petugas telah ditugaskan',
        timestamp: '2026-11-28T09:30:00.000Z',
        note: 'Nadia Prameswari, M.Psi. ditugaskan mendampingi berdasarkan kebutuhan dukungan psikososial.',
        actor: 'Admin RUANG AMAN',
      },
      {
        status: 'Proses penanganan berlangsung',
        timestamp: '2026-12-01T09:45:00.000Z',
        note: 'Sesi pendampingan awal dan penyusunan opsi koordinasi aman sedang berjalan.',
        actor: 'Nadia Prameswari, M.Psi.',
      },
    ],
    messages: [
      {
        id: 'm-301',
        senderRole: 'petugas',
        senderName: 'Nadia Prameswari, M.Psi.',
        text: 'Halo, saya Nadia dari RUANG AMAN. Kamu berhak merasa diterima dan aman di sekolah. Bagaimana perasaanmu hari ini setelah kemarin kita menyusun strategi menghadapi jam istirahat?',
        timestamp: '2026-12-01T10:00:00.000Z',
      },
      {
        id: 'm-302',
        senderRole: 'pelapor',
        senderName: 'Pelapor Samaran #03',
        text: 'Hari ini sedikit lebih tenang Kak, saya coba istirahat di perpustakaan bersama satu teman yang netral. Apakah pihak sekolah perlu langsung tahu?',
        timestamp: '2026-12-01T12:40:00.000Z',
      },
      {
        id: 'm-303',
        senderRole: 'petugas',
        senderName: 'Nadia Prameswari, M.Psi.',
        text: 'Langkah koordinasi dengan sekolah hanya akan dilakukan setelah kita berdiskusi bersama dan kamu merasa siap serta aman. Fokus utama kita sekarang adalah kenyamanan dan keselamatanmu.',
        timestamp: '2026-12-01T13:05:00.000Z',
      },
    ],
  },
];
