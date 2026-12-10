import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  EyeOff,
  FileCheck2,
  MapPin,
  ShieldAlert,
  UserCheck,
} from 'lucide-react';
import { CategoryStickerIcon } from '../components/Logo';
import {
  BULLYING_CATEGORIES,
  BullyingCategory,
  CaseReport,
  IdentityMode,
  ReporterProfile,
  SchoolLevel,
} from '../types/ruangAman';
import { formatIndonesianDate, generateNextReportId } from '../utils/storage';

interface ReportFormPageProps {
  existingReports: CaseReport[];
  profile: ReporterProfile;
  onCreateReport: (newReport: CaseReport) => void;
  onCancel: () => void;
}

const LOCATION_SUGGESTIONS = [
  'Ruang Kelas',
  'Koridor / Kantin Sekolah',
  'Lapangan / Area Olahraga',
  'Grup Chat / Media Sosial',
  'Area Gerbang / Luar Sekolah',
];

export const ReportFormPage: React.FC<ReportFormPageProps> = ({
  existingReports,
  profile,
  onCreateReport,
  onCancel,
}) => {
  const [step, setStep] = useState<'form' | 'review'>('form');
  const [category, setCategory] = useState<BullyingCategory>('Bullying verbal');
  const [chronology, setChronology] = useState('');
  const [location, setLocation] = useState('');
  const [incidentDate, setIncidentDate] = useState('2026-12-08');
  const [incidentTime, setIncidentTime] = useState('');
  const [supportingInfo, setSupportingInfo] = useState('');
  const [identityMode, setIdentityMode] = useState<IdentityMode>(
    profile.defaultIdentityMode
  );
  const [schoolLevel, setSchoolLevel] = useState<SchoolLevel>(profile.schoolLevel);
  const [customReporterName, setCustomReporterName] = useState(profile.displayName);
  const [errorMsg, setErrorMsg] = useState('');

  const handleGoToReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chronology.trim() || chronology.trim().length < 20) {
      setErrorMsg(
        'Mohon tuliskan kronologi kejadian minimal 20 karakter agar petugas dapat memahami situasi dengan jelas.'
      );
      return;
    }
    if (!location.trim()) {
      setErrorMsg('Mohon isi lokasi kejadian atau pilih salah satu saran lokasi.');
      return;
    }
    if (!incidentDate) {
      setErrorMsg('Mohon tentukan tanggal kejadian.');
      return;
    }
    setErrorMsg('');
    setStep('review');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinalSubmit = () => {
    const newId = generateNextReportId(existingReports);
    const nowIso = new Date().toISOString();
    const numericSuffix = newId.split('-')[2] || '00';
    const reporterLabel =
      identityMode === 'samaran'
        ? `Pelapor Samaran #${numericSuffix}`
        : `${customReporterName.trim() || 'Pelapor Terdaftar'} (${schoolLevel})`;

    const newReport: CaseReport = {
      id: newId,
      category,
      chronology: chronology.trim(),
      location: location.trim(),
      incidentDate,
      incidentTime: incidentTime.trim() || undefined,
      supportingInfo: supportingInfo.trim() || undefined,
      identityMode,
      reporterLabel,
      schoolLevel,
      status: 'Laporan diterima',
      createdAt: nowIso,
      updatedAt: nowIso,
      timeline: [
        {
          status: 'Laporan diterima',
          timestamp: nowIso,
          note: 'Laporan baru berhasil dicatat oleh sistem simulasi RUANG AMAN.',
          actor: 'Sistem RUANG AMAN',
        },
      ],
      messages: [],
    };

    onCreateReport(newReport);
  };

  if (step === 'review') {
    return (
      <div className="mx-auto max-w-3xl space-y-5">
        <div className="rounded-[24px] border-2 border-[#20332D] bg-white p-5 sm:p-7">
          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-[#20332D] bg-[#E9F7F0] text-[#0B6249]">
              <FileCheck2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h1 className="font-display text-xl font-extrabold text-[#20332D] sm:text-2xl">
                Periksa Ringkasan Laporan
              </h1>
              <p className="text-xs sm:text-sm text-[#20332D]/70">
                Cek sekali lagi sebelum dikirim ke simulasi lembaga independen RUANG AMAN.
              </p>
            </div>
          </div>

          <div className="mt-6 divide-y-2 divide-[#20332D]/10 overflow-hidden rounded-[18px] border-2 border-[#20332D] bg-[#F5F7F6]">
            <div className="grid grid-cols-1 gap-1 p-4 sm:grid-cols-3">
              <span className="text-xs font-bold text-[#20332D]/70">
                Kategori Bullying
              </span>
              <span className="text-sm font-extrabold text-[#B91C1C] sm:col-span-2">
                {category}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-1 p-4 sm:grid-cols-3">
              <span className="text-xs font-bold text-[#20332D]/70">
                Waktu & Tanggal Kejadian
              </span>
              <span className="text-sm font-semibold text-[#20332D] tabular-nums sm:col-span-2">
                {formatIndonesianDate(incidentDate)}
                {incidentTime ? ` · Pukul ${incidentTime}` : ' · Waktu tidak diisi'}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-1 p-4 sm:grid-cols-3">
              <span className="text-xs font-bold text-[#20332D]/70">
                Lokasi Kejadian
              </span>
              <span className="text-sm font-semibold text-[#20332D] sm:col-span-2">
                {location}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-1 p-4 sm:grid-cols-3">
              <span className="text-xs font-bold text-[#20332D]/70">
                Kronologi Kejadian
              </span>
              <p className="whitespace-pre-line text-sm leading-relaxed text-[#20332D] sm:col-span-2">
                {chronology}
              </p>
            </div>

            {supportingInfo.trim() && (
              <div className="grid grid-cols-1 gap-1 p-4 sm:grid-cols-3">
                <span className="text-xs font-bold text-[#20332D]/70">
                  Informasi Pendukung
                </span>
                <p className="whitespace-pre-line text-sm text-[#20332D]/85 sm:col-span-2">
                  {supportingInfo}
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 gap-1 p-4 sm:grid-cols-3">
              <span className="text-xs font-bold text-[#20332D]/70">
                Pilihan Identitas
              </span>
              <div className="sm:col-span-2">
                <p className="text-sm font-bold text-[#0B6249]">
                  {identityMode === 'samaran'
                    ? 'Identitas Samaran pada Tampilan Prototipe'
                    : `Menampilkan Identitas (${customReporterName || 'Pelapor'} · ${schoolLevel})`}
                </p>
                <p className="mt-0.5 text-xs text-[#20332D]/65">
                  Jenjang pelapor: {schoolLevel}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 rounded-2xl border-2 border-[#20332D] bg-[#FEF3C7] p-3.5 text-xs sm:text-sm leading-relaxed text-[#684C04]">
            Setelah menekan <strong>Kirim Laporan</strong>, kamu akan langsung diarahkan
            ke halaman <strong>Pilih Petugas</strong> untuk menentukan preferensi
            petugas pendamping.
          </div>

          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
            <button
              type="button"
              onClick={() => setStep('form')}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border-2 border-[#20332D] bg-white px-5 py-3 text-sm font-bold text-[#20332D] hover:bg-[#F5F7F6] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Ubah Data Laporan</span>
            </button>

            <button
              type="button"
              onClick={handleFinalSubmit}
              className="genz-pop-btn inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-[#15966B] px-6 py-3 text-sm font-bold text-white hover:bg-[#0B6249] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Kirim Laporan</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="rounded-[24px] border-2 border-[#20332D] bg-white p-5 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-[#20332D] sm:text-3xl">
              Buat Laporan Perundungan
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-[#20332D]/75">
              Ceritakan dengan tenang. Laporan diterima oleh petugas lembaga independen
              RUANG AMAN (simulasi lokal).
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border-2 border-[#20332D] bg-[#F5F7F6] px-3.5 py-1.5 text-xs font-bold text-[#20332D] hover:bg-[#E9F7F0] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Kembali</span>
          </button>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="mt-5 flex items-start gap-2.5 rounded-2xl border-2 border-[#20332D] bg-[#FFE4E6] p-3.5 text-sm font-medium text-[#9B1C1C]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleGoToReview} className="mt-6 space-y-6">
          {/* 1. Category with Sticker Icons */}
          <div>
            <label className="font-display block text-base font-extrabold text-[#20332D]">
              1. Kategori Bullying <span className="text-[#EF5B5B]">*</span>
            </label>
            <p className="mt-0.5 text-xs text-[#20332D]/65">
              Pilih kategori yang paling sesuai dengan kejadian yang kamu laporkan.
            </p>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {BULLYING_CATEGORIES.map((item) => {
                const isSelected = category === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setCategory(item.value)}
                    className={`flex min-h-[60px] items-center gap-3.5 rounded-[18px] border-2 p-3.5 text-left transition-transform cursor-pointer ${
                      isSelected
                        ? 'border-[#20332D] bg-[#FFE4E6] -translate-y-0.5 shadow-[0_4px_0_#20332D]'
                        : 'border-[#20332D]/20 bg-white hover:border-[#20332D] hover:bg-[#F5F7F6]'
                    }`}
                  >
                    <CategoryStickerIcon category={item.value} />
                    <div>
                      <span className="block text-sm font-extrabold text-[#20332D]">
                        {item.value}
                      </span>
                      <span className="mt-0.5 block text-xs leading-snug text-[#20332D]/75">
                        {item.description}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Chronology */}
          <div>
            <label
              htmlFor="chronology"
              className="font-display block text-base font-extrabold text-[#20332D]"
            >
              2. Kronologi Kejadian <span className="text-[#EF5B5B]">*</span>
            </label>
            <p className="mt-0.5 text-xs text-[#20332D]/65">
              Ceritakan apa yang terjadi dan apa yang kamu rasakan. Gunakan skenario
              simulasi tanpa mencantumkan nama atau kontak pribadi nyata.
            </p>
            <textarea
              id="chronology"
              rows={4}
              value={chronology}
              onChange={(e) => setChronology(e.target.value)}
              placeholder="Contoh: Saat jam istirahat, beberapa siswa berulang kali mengejek di koridor kelas sehingga saya merasa takut keluar kelas..."
              className="mt-2 w-full rounded-[16px] border-2 border-[#20332D]/20 bg-[#F5F7F6] p-3.5 text-sm text-[#20332D] placeholder:text-[#20332D]/45 focus:border-[#20332D] focus:bg-white focus:outline-none"
            />
          </div>

          {/* 3. Location */}
          <div>
            <label
              htmlFor="location"
              className="font-display block text-base font-extrabold text-[#20332D]"
            >
              3. Lokasi Kejadian <span className="text-[#EF5B5B]">*</span>
            </label>
            <div className="relative mt-2">
              <MapPin
                className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#15966B]"
                aria-hidden="true"
              />
              <input
                id="location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Contoh: Koridor lantai 2, kantin, atau grup obrolan kelas"
                className="min-h-[46px] w-full rounded-[16px] border-2 border-[#20332D]/20 bg-[#F5F7F6] py-2.5 pl-10 pr-4 text-sm text-[#20332D] placeholder:text-[#20332D]/45 focus:border-[#20332D] focus:bg-white focus:outline-none"
              />
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {LOCATION_SUGGESTIONS.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => setLocation(loc)}
                  className="rounded-xl border border-[#20332D]/25 bg-[#E9F7F0] px-3 py-1.5 text-xs font-bold text-[#0B6249] hover:border-[#20332D] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {loc}
                </button>
              ))}
            </div>
          </div>

          {/* 4. Date & Optional Time */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="incidentDate"
                className="font-display block text-sm font-extrabold text-[#20332D]"
              >
                4. Tanggal Kejadian <span className="text-[#EF5B5B]">*</span>
              </label>
              <input
                id="incidentDate"
                type="date"
                value={incidentDate}
                onChange={(e) => setIncidentDate(e.target.value)}
                className="mt-2 min-h-[46px] w-full rounded-[14px] border-2 border-[#20332D]/20 bg-[#F5F7F6] px-3.5 py-2 text-sm font-medium text-[#20332D] tabular-nums focus:border-[#20332D] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="incidentTime"
                className="font-display block text-sm font-extrabold text-[#20332D]"
              >
                5. Waktu Kejadian{' '}
                <span className="font-sans text-xs font-medium text-[#20332D]/60">
                  (Opsional)
                </span>
              </label>
              <input
                id="incidentTime"
                type="time"
                value={incidentTime}
                onChange={(e) => setIncidentTime(e.target.value)}
                className="mt-2 min-h-[46px] w-full rounded-[14px] border-2 border-[#20332D]/20 bg-[#F5F7F6] px-3.5 py-2 text-sm font-medium text-[#20332D] tabular-nums focus:border-[#20332D] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* 6. Supporting Info */}
          <div>
            <label
              htmlFor="supportingInfo"
              className="font-display block text-sm font-extrabold text-[#20332D]"
            >
              6. Informasi Pendukung{' '}
              <span className="font-sans text-xs font-medium text-[#20332D]/60">
                (Opsional)
              </span>
            </label>
            <textarea
              id="supportingInfo"
              rows={2}
              value={supportingInfo}
              onChange={(e) => setSupportingInfo(e.target.value)}
              placeholder="Contoh: Ada saksi teman sekelas, atau memiliki catatan/tangkapan layar yang disimpan pribadi."
              className="mt-2 w-full rounded-[16px] border-2 border-[#20332D]/20 bg-[#F5F7F6] p-3.5 text-sm text-[#20332D] placeholder:text-[#20332D]/45 focus:border-[#20332D] focus:bg-white focus:outline-none"
            />
          </div>

          {/* 7. Reporter Identity Options */}
          <div className="space-y-3 rounded-[20px] border-2 border-[#20332D] bg-[#EDE9FE]/55 p-4 sm:p-5">
            <div>
              <h2 className="font-display text-base font-extrabold text-[#20332D]">
                7. Pilihan Identitas Pelapor (Simulasi)
              </h2>
              <p className="mt-0.5 text-xs text-[#20332D]/75">
                Tentukan bagaimana identitasmu ditampilkan kepada petugas lembaga RUANG AMAN
                dalam prototipe ini.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setIdentityMode('terbuka')}
                className={`flex items-start gap-3 rounded-2xl border-2 p-3.5 text-left transition-all cursor-pointer ${
                  identityMode === 'terbuka'
                    ? 'border-[#20332D] bg-white shadow-[0_3px_0_#20332D]'
                    : 'border-[#20332D]/20 bg-white/70 hover:bg-white'
                }`}
              >
                <UserCheck
                  className={`mt-0.5 h-5 w-5 shrink-0 ${
                    identityMode === 'terbuka' ? 'text-[#15966B]' : 'text-[#20332D]/45'
                  }`}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-extrabold text-[#20332D]">
                    Tampilkan Identitas ke Petugas
                  </p>
                  <p className="mt-0.5 text-xs text-[#20332D]/70">
                    Menampilkan nama/peran simulasi kepada petugas berwenang.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setIdentityMode('samaran')}
                className={`flex items-start gap-3 rounded-2xl border-2 p-3.5 text-left transition-all cursor-pointer ${
                  identityMode === 'samaran'
                    ? 'border-[#20332D] bg-white shadow-[0_3px_0_#20332D]'
                    : 'border-[#20332D]/20 bg-white/70 hover:bg-white'
                }`}
              >
                <EyeOff
                  className={`mt-0.5 h-5 w-5 shrink-0 ${
                    identityMode === 'samaran' ? 'text-[#5B4CF5]' : 'text-[#20332D]/45'
                  }`}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-extrabold text-[#20332D]">
                    Gunakan Identitas Samaran
                  </p>
                  <p className="mt-0.5 text-xs text-[#20332D]/70">
                    Menampilkan kode pelapor samaran pada tampilan prototipe.
                  </p>
                </div>
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="schoolLevel"
                  className="block text-xs font-bold text-[#20332D]/85"
                >
                  Jenjang / Peran Pelapor
                </label>
                <select
                  id="schoolLevel"
                  value={schoolLevel}
                  onChange={(e) => setSchoolLevel(e.target.value as SchoolLevel)}
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border-2 border-[#20332D]/20 bg-white px-3 text-sm font-medium text-[#20332D] focus:border-[#20332D] focus:outline-none"
                >
                  <option value="SMP">Siswa SMP</option>
                  <option value="SMA">Siswa SMA</option>
                  <option value="Pendidik / Warga Sekolah">
                    Guru / Tenaga Kependidikan / Warga Sekolah
                  </option>
                </select>
              </div>

              {identityMode === 'terbuka' && (
                <div>
                  <label
                    htmlFor="reporterName"
                    className="block text-xs font-bold text-[#20332D]/85"
                  >
                    Nama / Inisial Simulasi
                  </label>
                  <input
                    id="reporterName"
                    type="text"
                    value={customReporterName}
                    onChange={(e) => setCustomReporterName(e.target.value)}
                    placeholder="Contoh: Siswa Simulasi"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border-2 border-[#20332D]/20 bg-white px-3 text-sm font-medium text-[#20332D] focus:border-[#20332D] focus:outline-none"
                  />
                </div>
              )}
            </div>

            <div className="flex items-start gap-2.5 rounded-2xl border-2 border-[#20332D] bg-[#FEF3C7] p-3 text-xs leading-relaxed text-[#684C04]">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                <strong>Catatan Penting:</strong> Pilihan identitas samaran dalam prototipe
                ini hanya simulasi tampilan dan{' '}
                <strong>bukan jaminan anonimitas atau kerahasiaan pada layanan nyata</strong>.
              </span>
            </div>
          </div>

          {/* Submit to Review */}
          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="genz-pop-btn inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl bg-[#EF5B5B] px-6 py-3 text-sm font-bold text-white hover:bg-[#E04848] sm:w-auto whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Periksa Ringkasan Laporan</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
