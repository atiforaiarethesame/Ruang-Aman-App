import React from 'react';
import {
  ArrowRight,
  Building2,
  Compass,
  FilePlus2,
  HeartHandshake,
  History,
  MessageSquareHeart,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import {
  CategoryStickerIcon,
  ProtectionIllustration,
  RuangAmanLogoMark,
} from '../components/Logo';
import { SafetyNotice } from '../components/SafetyNotice';
import { StatusIndicator } from '../components/StatusIndicator';
import { HANDLERS } from '../data/seedData';
import {
  AppPage,
  CASE_STATUS_ORDER,
  CaseReport,
  ReporterProfile,
} from '../types/ruangAman';
import { formatIndonesianDate } from '../utils/storage';

interface HomePageProps {
  reports: CaseReport[];
  profile: ReporterProfile;
  onNavigate: (page: AppPage, reportId?: string) => void;
}

const HANDLER_CARD_COLORS = [
  { bg: 'bg-[#E9F7F0]', accent: '#15966B', text: 'text-[#0B6249]' },
  { bg: 'bg-[#FEF3C7]', accent: '#F5C451', text: 'text-[#684C04]' },
  { bg: 'bg-[#E0F2FE]', accent: '#0EA5E9', text: 'text-[#0C4A6E]' },
  { bg: 'bg-[#EDE9FE]', accent: '#6D5DF6', text: 'text-[#4C1D95]' },
];

export const HomePage: React.FC<HomePageProps> = ({
  reports,
  profile,
  onNavigate,
}) => {
  const activeReports = reports.filter((r) => r.status !== 'Laporan selesai');
  const completedCount = reports.filter((r) => r.status === 'Laporan selesai').length;
  const latestReport = reports[0];

  // Visual bar distribution across stage groups (inspired by Dribbble activity chart)
  const stageBars = [
    {
      label: 'Baru',
      count: reports.filter((r) => r.status === 'Laporan diterima').length,
      color: '#F5C451',
    },
    {
      label: 'Tinjau',
      count: reports.filter((r) => r.status === 'Sedang ditinjau admin').length,
      color: '#FB923C',
    },
    {
      label: 'Petugas',
      count: reports.filter((r) => r.status === 'Petugas telah ditugaskan').length,
      color: '#38BDF8',
    },
    {
      label: 'Proses',
      count: reports.filter(
        (r) =>
          r.status === 'Proses penanganan berlangsung' ||
          r.status === 'Evaluasi dan tindak lanjut'
      ).length,
      color: '#6D5DF6',
    },
    {
      label: 'Selesai',
      count: completedCount,
      color: '#15966B',
    },
  ];
  const maxBar = Math.max(1, ...stageBars.map((b) => b.count));

  return (
    <div className="space-y-6">
      {/* 1. Expressive Gen Z Hero Card */}
      <section className="relative overflow-hidden rounded-[26px] border-2 border-[#20332D] bg-white p-5 sm:p-8 shadow-[0_6px_0_rgba(32,51,45,0.08)]">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="inline-flex items-center gap-2.5 rounded-2xl border-2 border-[#20332D] bg-[#E9F7F0] px-3.5 py-1.5">
                <RuangAmanLogoMark size={24} />
                <span className="font-display text-xs font-extrabold tracking-tight text-[#0B6249] sm:text-sm">
                  RUANG AMAN · {profile.schoolLevel}
                </span>
              </div>

              <p className="mt-4 text-sm font-semibold text-[#15966B]">
                Halo, selamat datang di RUANG AMAN — Berani Melapor, Aman dalam Penanganan.
              </p>

              <h1 className="font-display mt-2 text-3xl font-extrabold leading-[1.1] tracking-tight text-[#20332D] sm:text-5xl [text-wrap:balance]">
                Kamu Tidak Sendirian.{' '}
                <span className="text-[#15966B]">Kami Siap Mendengarkan.</span>
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#20332D]/80 sm:text-base">
                Tempat aman buat siswa SMP dan SMA bercerita soal perundungan. Semua
                laporanmu ditangani langsung oleh{' '}
                <strong className="font-bold text-[#0B6249]">
                  tim independen RUANG AMAN
                </strong>{' '}
                (bukan petugas sekolah), biar kamu merasa lebih tenang, didengar, dan
                terlindungi.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('lapor')}
                className="genz-pop-btn inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl bg-[#EF5B5B] px-6 py-3 text-sm font-bold text-white hover:bg-[#E04848] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FilePlus2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Buat Laporan</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('pantau', latestReport?.id)}
                className="genz-pop-btn inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl bg-[#F5C451] px-5 py-3 text-sm font-bold text-[#20332D] hover:bg-[#EBB83D] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Pantau Laporan</span>
              </button>
            </div>
          </div>

          <div className="flex items-center justify-center lg:col-span-5">
            <ProtectionIllustration className="h-auto w-full max-w-[390px]" />
          </div>
        </div>
      </section>

      {/* 2. Dribbble-Inspired Dual Visual Panel: Activity Bars + Vibrant Active Reports Container */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Visual Case Stage Insights */}
        <div className="flex flex-col justify-between rounded-[24px] border-2 border-[#20332D] bg-white p-5 sm:p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-lg font-extrabold text-[#20332D]">
                  Aktivitas Laporanmu
                </h2>
                <p className="text-xs text-[#20332D]/65">
                  Ringkasan status penanganan simulasi saat ini
                </p>
              </div>
              <span className="font-mono-tabular rounded-xl border-2 border-[#20332D] bg-[#FEF3C7] px-3 py-1 text-xs font-bold text-[#20332D]">
                {reports.length} Total
              </span>
            </div>

            {/* Colorful Rounded Bar Chart */}
            <div className="mt-6 grid grid-cols-5 items-end gap-3 rounded-2xl bg-[#F5F7F6] p-4 border border-[#20332D]/10 h-[168px]">
              {stageBars.map((bar) => {
                const heightPct =
                  bar.count === 0 ? 14 : Math.max(26, Math.round((bar.count / maxBar) * 100));
                return (
                  <div
                    key={bar.label}
                    className="flex h-full flex-col items-center justify-end gap-1.5"
                  >
                    <span className="font-mono-tabular text-xs font-bold text-[#20332D]">
                      {bar.count}
                    </span>
                    <div
                      className="w-full max-w-[34px] rounded-t-xl rounded-b-md border-2 border-[#20332D] transition-all"
                      style={{
                        height: `${heightPct}%`,
                        backgroundColor: bar.color,
                      }}
                    />
                    <span className="text-[11px] font-semibold text-[#20332D]/75">
                      {bar.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3 Mini Metric Strip */}
          <div className="mt-4 grid grid-cols-3 gap-2.5">
            <div className="rounded-2xl border border-[#20332D]/15 bg-[#E9F7F0] p-3 text-center">
              <p className="text-[11px] font-semibold text-[#0B6249]">Total</p>
              <p className="font-display text-xl font-extrabold text-[#0B6249] tabular-nums">
                {reports.length}
              </p>
            </div>
            <div className="rounded-2xl border border-[#20332D]/15 bg-[#FEF3C7] p-3 text-center">
              <p className="text-[11px] font-semibold text-[#684C04]">Aktif</p>
              <p className="font-display text-xl font-extrabold text-[#684C04] tabular-nums">
                {activeReports.length}
              </p>
            </div>
            <div className="rounded-2xl border border-[#20332D]/15 bg-[#EDE9FE] p-3 text-center">
              <p className="text-[11px] font-semibold text-[#4C1D95]">Selesai</p>
              <p className="font-display text-xl font-extrabold text-[#4C1D95] tabular-nums">
                {completedCount}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Vibrant Emerald Container with Stacked White Goal-Like Case Cards */}
        <div className="flex flex-col justify-between rounded-[24px] border-2 border-[#20332D] bg-gradient-to-br from-[#15966B] to-[#0B6249] p-5 sm:p-6 text-white lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-xl font-extrabold tracking-tight text-white">
                Progres Laporan Aktif
              </h2>
              <p className="text-xs text-[#E9F7F0]/90">
                Ketuk kartu laporan untuk melihat timeline lengkapnya
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('riwayat')}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border-2 border-[#20332D] bg-white px-3.5 py-1.5 text-xs font-bold text-[#20332D] hover:bg-[#E9F7F0] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Semua Riwayat</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-4 space-y-3">
            {reports.slice(0, 3).map((rep) => {
              const stageIdx = CASE_STATUS_ORDER.indexOf(rep.status) + 1;
              const pct = Math.round((stageIdx / CASE_STATUS_ORDER.length) * 100);
              const assignedHandler = rep.assignedHandlerId
                ? HANDLERS.find((h) => h.id === rep.assignedHandlerId)
                : undefined;

              return (
                <button
                  key={rep.id}
                  type="button"
                  onClick={() => onNavigate('pantau', rep.id)}
                  className="flex w-full items-center gap-3.5 rounded-[18px] border-2 border-[#20332D] bg-white p-3.5 text-left text-[#20332D] transition-transform hover:-translate-y-0.5 cursor-pointer"
                >
                  <CategoryStickerIcon category={rep.category} />

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-mono-tabular font-bold text-[#20332D]">
                          {rep.id}
                        </span>
                        <span aria-hidden="true" className="text-[#20332D]/35">
                          ·
                        </span>
                        <span className="font-bold text-[#0B6249]">{rep.category}</span>
                      </div>
                      <span className="font-mono-tabular text-[11px] font-semibold text-[#20332D]/60">
                        {formatIndonesianDate(rep.createdAt)}
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-2 flex items-center gap-2.5">
                      <div className="h-2.5 flex-1 overflow-hidden rounded-full border border-[#20332D]/20 bg-[#F5F7F6]">
                        <div
                          className="h-full rounded-full bg-[#15966B] transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="font-mono-tabular text-[11px] font-bold text-[#20332D]">
                        {stageIdx}/6
                      </span>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                      <span className="truncate text-xs text-[#20332D]/70">
                        {assignedHandler
                          ? `Petugas: ${assignedHandler.name}`
                          : 'Menunggu penugasan admin'}
                      </span>
                      <StatusIndicator status={rep.status} compact />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Vibrant Officer Deck (Inspired by Dribbble Screen 3) + Quick Actions */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Expressive Lavender-Indigo Card Showcasing Handlers */}
        <div className="rounded-[24px] border-2 border-[#20332D] bg-[#5B4CF5] p-5 sm:p-6 text-white lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-extrabold text-white">
                Tim Pendamping RUANG AMAN
              </h2>
              <p className="mt-0.5 text-xs sm:text-sm text-white/85">
                Kenali petugas lembaga independen yang siap mendampingi ceritamu dengan
                empati dan tenang.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('petugas')}
              className="genz-pop-btn inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#F5C451] px-4 py-2 text-xs font-bold text-[#20332D] hover:bg-[#EBB83D] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <UserCheck className="h-4 w-4" aria-hidden="true" />
              <span>Pilih Petugas</span>
            </button>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {HANDLERS.map((handler, i) => {
              const palette = HANDLER_CARD_COLORS[i % HANDLER_CARD_COLORS.length];
              return (
                <button
                  key={handler.id}
                  type="button"
                  onClick={() => onNavigate('petugas')}
                  className={`flex items-center gap-3 rounded-[18px] border-2 border-[#20332D] p-3.5 text-left text-[#20332D] transition-transform hover:-translate-y-0.5 cursor-pointer ${palette.bg}`}
                >
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-2 border-[#20332D] text-xs font-extrabold text-white"
                    style={{ backgroundColor: handler.accentColor }}
                  >
                    {handler.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-extrabold text-[#20332D]">
                      {handler.name}
                    </p>
                    <p className={`truncate text-xs font-semibold ${palette.text}`}>
                      {handler.expertise}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium text-[#20332D]/70">
                      {handler.availability}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Quick Action Cards */}
        <div className="flex flex-col gap-4 lg:col-span-5">
          <button
            type="button"
            onClick={() => onNavigate('komunikasi')}
            className="flex flex-1 items-center justify-between gap-4 rounded-[22px] border-2 border-[#20332D] bg-[#E9F7F0] p-5 text-left transition-transform hover:-translate-y-0.5 cursor-pointer"
          >
            <div className="flex items-start gap-3.5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-[#20332D] bg-[#15966B] text-white">
                <MessageSquareHeart className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-base font-extrabold text-[#20332D]">
                  Komunikasi Aman
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#20332D]/80">
                  Ngobrol terarah dengan petugas pendamping yang sudah ditugaskan pada
                  kasusmu.
                </p>
              </div>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-[#0B6249]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('riwayat')}
            className="flex flex-1 items-center justify-between gap-4 rounded-[22px] border-2 border-[#20332D] bg-[#FEF3C7] p-5 text-left transition-transform hover:-translate-y-0.5 cursor-pointer"
          >
            <div className="flex items-start gap-3.5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-[#20332D] bg-[#F5C451] text-[#20332D]">
                <History className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-base font-extrabold text-[#20332D]">
                  Riwayat & Detail Laporan
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#20332D]/80">
                  Cari laporan lama, cek catatan admin, dan buka kembali detail kasusmu.
                </p>
              </div>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-[#684C04]" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* 4. How RUANG AMAN Works (3 Colorful Steps) + Independent Institution Card */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="rounded-[24px] border-2 border-[#20332D] bg-white p-5 sm:p-6 lg:col-span-8">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-[#15966B]" aria-hidden="true" />
            <h2 className="font-display text-lg font-extrabold text-[#20332D] sm:text-xl">
              Bagaimana RUANG AMAN Bekerja?
            </h2>
          </div>
          <p className="mt-1 text-xs sm:text-sm text-[#20332D]/70">
            Tiga langkah simpel supaya kamu merasa aman dari awal melapor hingga tuntas.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            <div className="rounded-[18px] border-2 border-[#20332D] bg-[#FFE4E6] p-4">
              <span className="font-display inline-flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#20332D] bg-[#EF5B5B] text-xs font-extrabold text-white">
                01
              </span>
              <h3 className="mt-3 text-sm font-extrabold text-[#20332D]">
                Ceritakan Kejadian
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#20332D]/80">
                Isi formulir singkat sesuai kenyamananmu, lalu tentukan preferensi
                petugas pendamping.
              </p>
            </div>

            <div className="rounded-[18px] border-2 border-[#20332D] bg-[#FEF3C7] p-4">
              <span className="font-display inline-flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#20332D] bg-[#F5C451] text-xs font-extrabold text-[#20332D]">
                02
              </span>
              <h3 className="mt-3 text-sm font-extrabold text-[#20332D]">
                Tinjauan Independen
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#20332D]/80">
                Admin RUANG AMAN meninjau dan mengonfirmasi petugas sesuai keahlian
                serta bebas konflik kepentingan.
              </p>
            </div>

            <div className="rounded-[18px] border-2 border-[#20332D] bg-[#E9F7F0] p-4">
              <span className="font-display inline-flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#20332D] bg-[#15966B] text-xs font-extrabold text-white">
                03
              </span>
              <h3 className="mt-3 text-sm font-extrabold text-[#20332D]">
                Pantau & Diskusi Aman
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#20332D]/80">
                Ikuti perkembangan 6 tahap penanganan secara transparan dan komunikasi
                langsung dengan petugas.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-[24px] border-2 border-[#20332D] bg-[#E9F7F0] p-5 sm:p-6 lg:col-span-4">
          <div>
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-[#20332D] bg-[#15966B] text-white">
              <Building2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="font-display mt-4 text-lg font-extrabold text-[#0B6249]">
              Dikelola Lembaga Independen
            </h2>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#20332D]/85">
              Seluruh petugas di sini adalah{' '}
              <strong>staf lembaga RUANG AMAN</strong>, bukan petugas sekolah. Koordinasi
              dengan pihak sekolah hanya dilakukan jika diperlukan demi perlindunganmu.
            </p>
          </div>

          <div className="mt-4 flex items-center gap-2 border-t border-[#20332D]/15 pt-3 text-xs font-bold text-[#0B6249]">
            <HeartHandshake className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Ramah Siswa SMP & SMA · Independen</span>
          </div>
        </div>
      </section>

      {/* 5. Safety & Prototype Notices */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <SafetyNotice variant="prototype" />
        <SafetyNotice variant="emergency" compact />
      </section>
    </div>
  );
};
