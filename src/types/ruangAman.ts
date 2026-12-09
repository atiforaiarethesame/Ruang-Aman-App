export type UserRole = 'pelapor' | 'admin';

export type AppPage =
  | 'home'
  | 'lapor'
  | 'petugas'
  | 'pantau'
  | 'komunikasi'
  | 'riwayat'
  | 'profil'
  | 'admin';

export type BullyingCategory =
  | 'Bullying verbal'
  | 'Bullying fisik'
  | 'Bullying sosial'
  | 'Cyberbullying'
  | 'Bullying lainnya';

export type CaseStatus =
  | 'Laporan diterima'
  | 'Sedang ditinjau admin'
  | 'Petugas telah ditugaskan'
  | 'Proses penanganan berlangsung'
  | 'Evaluasi dan tindak lanjut'
  | 'Laporan selesai';

export const CASE_STATUS_ORDER: CaseStatus[] = [
  'Laporan diterima',
  'Sedang ditinjau admin',
  'Petugas telah ditugaskan',
  'Proses penanganan berlangsung',
  'Evaluasi dan tindak lanjut',
  'Laporan selesai',
];

export const BULLYING_CATEGORIES: {
  value: BullyingCategory;
  description: string;
}[] = [
  {
    value: 'Bullying verbal',
    description: 'Ejekan, hinaan, julukan merendahkan, atau ancaman lisan.',
  },
  {
    value: 'Bullying fisik',
    description: 'Mendorong, memukul, menendang, atau merusak barang milik pribadi.',
  },
  {
    value: 'Bullying sosial',
    description: 'Pengucilan sengaja, menyebar rumor, atau memutus pertemanan.',
  },
  {
    value: 'Cyberbullying',
    description: 'Perundungan di grup chat, media sosial, atau penyebaran konten tanpa izin.',
  },
  {
    value: 'Bullying lainnya',
    description: 'Bentuk intimidasi atau perlakuan tidak aman lain di lingkungan sekolah.',
  },
];

export type IdentityMode = 'terbuka' | 'samaran';

export type SchoolLevel = 'SMP' | 'SMA' | 'Pendidik / Warga Sekolah';

export interface HandlerProfile {
  id: string;
  name: string;
  initials: string;
  role: string;
  expertise: string;
  description: string;
  availability: 'Tersedia' | 'Jadwal Terbatas';
  experienceYears: number;
  accentColor: string;
}

export interface ChatMessage {
  id: string;
  senderRole: 'pelapor' | 'petugas';
  senderName: string;
  text: string;
  timestamp: string;
}

export interface TimelineEntry {
  status: CaseStatus;
  timestamp: string;
  note: string;
  actor: string;
}

export interface CaseReport {
  id: string;
  category: BullyingCategory;
  chronology: string;
  location: string;
  incidentDate: string;
  incidentTime?: string;
  supportingInfo?: string;
  identityMode: IdentityMode;
  reporterLabel: string;
  schoolLevel: SchoolLevel;
  preferredHandlerId?: string;
  assignedHandlerId?: string;
  status: CaseStatus;
  createdAt: string;
  updatedAt: string;
  timeline: TimelineEntry[];
  messages: ChatMessage[];
  adminNote?: string;
}

export interface ReporterProfile {
  displayName: string;
  schoolLevel: SchoolLevel;
  defaultIdentityMode: IdentityMode;
}
