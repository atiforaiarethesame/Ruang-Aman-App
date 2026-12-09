import React from 'react';
import {
  ArrowRight,
  Building2,
  ClipboardList,
  Compass,
  FilePlus2,
  History,
  MessageSquareHeart,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { ProtectionIllustration, RuangAmanLogoMark } from '../components/Logo';
import { SafetyNotice } from '../components/SafetyNotice';
import { StatusIndicator } from '../components/StatusIndicator';
import { HANDLERS } from '../data/seedData';
import { AppPage, CaseReport, ReporterProfile } from '../types/ruangAman';
import { formatIndonesianDate } from '../utils/storage';

interface HomePageProps {
  reports: CaseReport[];
  profile: ReporterProfile;
  onNavigate: (page: AppPage, reportId?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  reports,
  profile,
  onNavigate,
}) => {
  const activeReports = reports.filter((r) => r.status !== 'Laporan selesai');
  const completedCount = reports.filter((r) => r.status === 'Laporan selesai').length;
  const latestReport = reports[0];
  const latestHandler = latestReport?.assignedHandlerId
    ? HANDLERS.find((h) => h.id === latestReport.assignedHandlerId)
    : undefined;

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <section className="rounded-[20px] border border-[#20332D]/10 bg-white p-5 sm:p-8 shadow-xs">
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="flex items-center gap-3">
                <RuangAmanLogoMark size={34} />
                <div>
                  <p className="text-sm font-bold tracking-tight text-[#0B6249]">
                    RUANG AMAN
                  </p>
                  <p className="text-xs text-[#20332D]/70">
                    Berani Melapor, Aman dalam Penanganan
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm font-medium text-[#15966B]">
                Halo, selamat datang di RUANG AMAN ({profile.schoolLevel})
              </p>

              <h1 className="mt-2 text-2xl font-bold leading-tight tracking-tight text-[#20332D] sm:text-4xl [text-wrap:balance]">
                Kamu Tidak Sendirian. Kami Siap Mendengarkan.
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#20332D]/80 sm:text-base">
                Layanan pelaporan dan pendampingan perundungan untuk siswa SMP dan SMA.
                Laporanmu diterima dan ditangani oleh{' '}
                <strong className="font-semibold text-[#0B6249]">
                  petugas lembaga independen RUANG AMAN
                </strong>
                , bukan petugas sekolah, sehingga proses berjalan lebih objektif dan
                terarah.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('lapor')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[14px] bg-[#EF5B5B] px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#D94646] active:scale-[0.99] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FilePlus2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Buat Laporan</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('pantau', latestReport?.id)}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[14px] border border-[#15966B]/30 bg-[#E9F7F0] px-5 py-3 text-sm font-semibold text-[#0B6249] transition-colors hover:bg-[#D9EFE4] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Pantau Laporan</span>
              </button>
            </div>
          </div>

          <div className="flex items-center justify-center lg:col-span-5">
            <ProtectionIllustration className="h-full max-h-[250px] w-full rounded-[16px]" />
          </div>
        </div>
      </section>

      {/* Summary KPI Row + Active Case Highlight */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="grid grid-cols-3 gap-3 lg:col-span-5">
          <div className="rounded-[16px] border border-[#20332D]/10 bg-white p-4">
            <p className="text-xs font-medium text-[#20332D]/65">Total Laporan</p>
            <p className="mt-2 text-2xl font-bold text-[#20332D] tabular-nums sm:text-3xl">
              {reports.length}
            </p>
            <p className="mt-1 text-xs text-[#20332D]/60">Tercatat lokal</p>
          </div>

          <div className="rounded-[16px] border border-[#F5C451]/60 bg-[#FEF9E7] p-4">
            <p className="text-xs font-medium text-[#684C04]">Laporan Aktif</p>
            <p className="mt-2 text-2xl font-bold text-[#684C04] tabular-nums sm:text-3xl">
              {activeReports.length}
            </p>
            <p className="mt-1 text-xs text-[#684C04]/80">Dalam proses</p>
          </div>

          <div className="rounded-[16px] border border-[#15966B]/25 bg-[#E9F7F0] p-4">
            <p className="text-xs font-medium text-[#0B6249]">Selesai</p>
            <p className="mt-2 text-2xl font-bold text-[#0B6249] tabular-nums sm:text-3xl">
              {completedCount}
            </p>
            <p className="mt-1 text-xs text-[#0B6249]/80">Tuntas ditangani</p>
          </div>
        </div>

        {/* Latest Active Report Summary */}
        <div className="rounded-[16px] border border-[#20332D]/10 bg-white p-4 sm:p-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-[#20332D]">
              Ringkasan Status Laporan Terkini
            </h2>
            {latestReport && (
              <button
                type="button"
                onClick={() => onNavigate('pantau', latestReport.id)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#15966B] hover:text-[#0B6249] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Buka Pelacakan</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          {latestReport ? (
            <div className="mt-3 flex flex-col justify-between gap-3 rounded-[14px] bg-[#F5F7F6] p-3.5 sm:flex-row sm:items-center">
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#20332D]/70">
                  <span className="font-mono-tabular font-semibold text-[#20332D]">
                    {latestReport.id}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{latestReport.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {formatIndonesianDate(latestReport.createdAt)}
                  </span>
                </div>
                <p className="truncate text-sm font-medium text-[#20332D]">
                  {latestHandler
                    ? `Petugas ditugaskan: ${latestHandler.name}`
                    : 'Menunggu konfirmasi penugasan petugas oleh admin RUANG AMAN'}
                </p>
              </div>
              <StatusIndicator status={latestReport.status} />
            </div>
          ) : (
            <p className="mt-3 text-sm text-[#20332D]/70">
              Belum ada laporan yang dibuat. Tekan tombol Buat Laporan untuk memulai simulasi.
            </p>
          )}
        </div>
      </section>

      {/* Main Feature Navigation Shortcuts */}
      <section aria-labelledby="fitur-utama-heading">
        <div className="mb-3 flex items-center justify-between">
          <h2 id="fitur-utama-heading" className="text-base font-bold text-[#20332D]">
            Akses Cepat Layanan
          </h2>
          <span className="text-xs text-[#20332D]/60">Navigasi Pelapor</span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <button
            type="button"
            onClick={() => onNavigate('petugas')}
            className="flex min-h-[48px] flex-col justify-between rounded-[16px] border border-[#20332D]/10 bg-white p-4 text-left transition-colors hover:border-[#15966B]/40 hover:bg-[#E9F7F0]/40 cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E9F7F0] text-[#15966B]">
                <UserCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <ArrowRight className="h-4 w-4 text-[#20332D]/40" aria-hidden="true" />
            </div>
            <div className="mt-3">
              <p className="text-sm font-bold text-[#20332D]">Pilih Petugas</p>
              <p className="mt-0.5 text-xs text-[#20332D]/70">
                Kenali dan pilih preferensi petugas pendamping RUANG AMAN.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('pantau', latestReport?.id)}
            className="flex min-h-[48px] flex-col justify-between rounded-[16px] border border-[#20332D]/10 bg-white p-4 text-left transition-colors hover:border-[#15966B]/40 hover:bg-[#E9F7F0]/40 cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E9F7F0] text-[#15966B]">
                <ClipboardList className="h-5 w-5" aria-hidden="true" />
              </span>
              <ArrowRight className="h-4 w-4 text-[#20332D]/40" aria-hidden="true" />
            </div>
            <div className="mt-3">
              <p className="text-sm font-bold text-[#20332D]">Pantau Laporan</p>
              <p className="mt-0.5 text-xs text-[#20332D]/70">
                Lihat tahapan progres penanganan secara transparan.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('komunikasi')}
            className="flex min-h-[48px] flex-col justify-between rounded-[16px] border border-[#20332D]/10 bg-white p-4 text-left transition-colors hover:border-[#15966B]/40 hover:bg-[#E9F7F0]/40 cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E9F7F0] text-[#15966B]">
                <MessageSquareHeart className="h-5 w-5" aria-hidden="true" />
              </span>
              <ArrowRight className="h-4 w-4 text-[#20332D]/40" aria-hidden="true" />
            </div>
            <div className="mt-3">
              <p className="text-sm font-bold text-[#20332D]">Komunikasi Aman</p>
              <p className="mt-0.5 text-xs text-[#20332D]/70">
                Ruang pesan terarah bersama petugas yang telah ditugaskan.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('riwayat')}
            className="flex min-h-[48px] flex-col justify-between rounded-[16px] border border-[#20332D]/10 bg-white p-4 text-left transition-colors hover:border-[#15966B]/40 hover:bg-[#E9F7F0]/40 cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E9F7F0] text-[#15966B]">
                <History className="h-5 w-5" aria-hidden="true" />
              </span>
              <ArrowRight className="h-4 w-4 text-[#20332D]/40" aria-hidden="true" />
            </div>
            <div className="mt-3">
              <p className="text-sm font-bold text-[#20332D]">Riwayat Laporan</p>
              <p className="mt-0.5 text-xs text-[#20332D]/70">
                Cari, saring, dan baca kembali detail laporan yang tercatat.
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* How It Works + Independent Institution Clarity */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="rounded-[18px] border border-[#20332D]/10 bg-white p-5 sm:p-6 lg:col-span-8">
          <h2 className="text-base font-bold text-[#20332D] sm:text-lg">
            Bagaimana RUANG AMAN Bekerja?
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-[#20332D]/70">
            Tiga langkah terstruktur agar kamu mendapat pendampingan yang jelas dan aman.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-[14px] bg-[#F5F7F6] p-4">
              <p className="font-mono-tabular text-xs font-semibold text-[#15966B]">
                01. Lapor Kejadian
              </p>
              <h3 className="mt-1.5 text-sm font-bold text-[#20332D]">
                Isi Formulir dengan Nyaman
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#20332D]/75">
                Pilih kategori perundungan, ceritakan kronologi, dan tentukan preferensi
                petugas yang membuatmu paling nyaman.
              </p>
            </div>

            <div className="rounded-[14px] bg-[#F5F7F6] p-4">
              <p className="font-mono-tabular text-xs font-semibold text-[#15966B]">
                02. Tinjauan Independen
              </p>
              <h3 className="mt-1.5 text-sm font-bold text-[#20332D]">
                Konfirmasi Petugas RUANG AMAN
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#20332D]/75">
                Admin lembaga RUANG AMAN meninjau laporan serta menetapkan petugas
                sesuai keahlian dan bebas konflik kepentingan.
              </p>
            </div>

            <div className="rounded-[14px] bg-[#F5F7F6] p-4">
              <p className="font-mono-tabular text-xs font-semibold text-[#15966B]">
                03. Pendampingan & Pantau
              </p>
              <h3 className="mt-1.5 text-sm font-bold text-[#20332D]">
                Komunikasi & Transparansi
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#20332D]/75">
                Pantau setiap tahap penanganan dari awal hingga selesai dan diskusikan
                langkah aman melalui ruang komunikasi.
              </p>
            </div>
          </div>
        </div>

        {/* Independent Institution Notice */}
        <div className="flex flex-col justify-between rounded-[18px] border border-[#15966B]/25 bg-[#E9F7F0] p-5 sm:p-6 lg:col-span-4">
          <div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#15966B] text-white">
              <Building2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-base font-bold text-[#0B6249]">
              Dikelola Lembaga Independen
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#20332D]/85 sm:text-sm">
              Petugas yang membaca dan menangani laporan adalah{' '}
              <strong>staf profesional lembaga RUANG AMAN</strong>, bukan petugas atau guru
              dari sekolah.
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#20332D]/75">
              Sekolah hanya dapat dilibatkan dalam koordinasi perlindungan apabila
              dibutuhkan dan disepakati demi keselamatan siswa.
            </p>
          </div>

          <div className="mt-4 flex items-center gap-2 border-t border-[#15966B]/15 pt-3 text-xs font-medium text-[#0B6249]">
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Terarah · Independen · Transparan</span>
          </div>
        </div>
      </section>

      {/* Safety & Prototype Disclaimers */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <SafetyNotice variant="prototype" />
        <SafetyNotice variant="emergency" compact />
      </section>
    </div>
  );
};
