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
        <div className="rounded-[20px] border border-[#20332D]/10 bg-white p-5 sm:p-7">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E9F7F0] text-[#15966B]">
              <FileCheck2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h1 className="text-xl font-bold text-[#20332D]">
                Periksa Ringkasan Laporan
              </h1>
              <p className="text-xs sm:text-sm text-[#20332D]/70">
                Pastikan seluruh informasi sudah sesuai sebelum dikirim ke simulasi RUANG AMAN.
              </p>
            </div>
          </div>

          <div className="mt-6 divide-y divide-[#20332D]/10 rounded-[16px] border border-[#20332D]/10 bg-[#F5F7F6]">
            <div className="grid grid-cols-1 gap-1 p-4 sm:grid-cols-3">
              <span className="text-xs font-semibold text-[#20332D]/65">
                Kategori Bullying
              </span>
              <span className="text-sm font-bold text-[#EF5B5B] sm:col-span-2">
                {category}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-1 p-4 sm:grid-cols-3">
              <span className="text-xs font-semibold text-[#20332D]/65">
                Waktu & Tanggal Kejadian
              </span>
              <span className="text-sm font-medium text-[#20332D] tabular-nums sm:col-span-2">
                {formatIndonesianDate(incidentDate)}
                {incidentTime ? ` · Pukul ${incidentTime}` : ' · Waktu tidak diisi'}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-1 p-4 sm:grid-cols-3">
              <span className="text-xs font-semibold text-[#20332D]/65">
                Lokasi Kejadian
              </span>
              <span className="text-sm font-medium text-[#20332D] sm:col-span-2">
                {location}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-1 p-4 sm:grid-cols-3">
              <span className="text-xs font-semibold text-[#20332D]/65">
                Kronologi Kejadian
              </span>
              <p className="whitespace-pre-line text-sm leading-relaxed text-[#20332D] sm:col-span-2">
                {chronology}
              </p>
            </div>

            {supportingInfo.trim() && (
              <div className="grid grid-cols-1 gap-1 p-4 sm:grid-cols-3">
                <span className="text-xs font-semibold text-[#20332D]/65">
                  Informasi Pendukung
                </span>
                <p className="whitespace-pre-line text-sm text-[#20332D]/85 sm:col-span-2">
                  {supportingInfo}
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 gap-1 p-4 sm:grid-cols-3">
              <span className="text-xs font-semibold text-[#20332D]/65">
                Pilihan Identitas
              </span>
              <div className="sm:col-span-2">
                <p className="text-sm font-semibold text-[#0B6249]">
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

          <div className="mt-5 rounded-[14px] border border-[#F5C451]/60 bg-[#FEF9E7] p-3.5 text-xs leading-relaxed text-[#684C04]">
            Setelah laporan dikirim, kamu akan diarahkan ke halaman{' '}
            <strong>Pilih Petugas</strong> untuk menentukan preferensi petugas pendamping
            dari lembaga RUANG AMAN.
          </div>

          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
            <button
              type="button"
              onClick={() => setStep('form')}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[14px] border border-[#20332D]/15 bg-white px-5 py-3 text-sm font-semibold text-[#20332D] hover:bg-[#F5F7F6] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Ubah Data Laporan</span>
            </button>

            <button
              type="button"
              onClick={handleFinalSubmit}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[14px] bg-[#15966B] px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#0B6249] whitespace-nowrap shrink-0 cursor-pointer"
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
      <div className="rounded-[20px] border border-[#20332D]/10 bg-white p-5 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-[#20332D] sm:text-2xl">
              Formulir Pelaporan Perundungan
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-[#20332D]/75">
              Ceritakan kejadian yang kamu alami atau saksikan. Laporan diterima oleh tim
              independen RUANG AMAN (simulasi lokal).
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#20332D]/10 px-3 py-1.5 text-xs font-semibold text-[#20332D]/75 hover:bg-[#F5F7F6] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Kembali</span>
          </button>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="mt-5 flex items-start gap-2.5 rounded-[14px] border border-[#EF5B5B]/40 bg-[#FEF2F2] p-3.5 text-sm text-[#9B2C2C]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleGoToReview} className="mt-6 space-y-6">
          {/* 1. Category */}
          <div>
            <label className="block text-sm font-bold text-[#20332D]">
              1. Kategori Bullying <span className="text-[#EF5B5B]">*</span>
            </label>
            <p className="mt-0.5 text-xs text-[#20332D]/65">
              Pilih kategori yang paling menggambarkan kejadian yang dilaporkan.
            </p>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {BULLYING_CATEGORIES.map((item) => {
                const isSelected = category === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setCategory(item.value)}
                    className={`flex min-h-[52px] flex-col items-start rounded-[14px] border p-3.5 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#EF5B5B] bg-[#FEF2F2] text-[#20332D]'
                        : 'border-[#20332D]/12 bg-white hover:border-[#20332D]/25 hover:bg-[#F5F7F6]'
                    }`}
                  >
                    <span
                      className={`text-sm font-bold ${
                        isSelected ? 'text-[#B91C1C]' : 'text-[#20332D]'
                      }`}
                    >
                      {item.value}
                    </span>
                    <span className="mt-0.5 text-xs leading-snug text-[#20332D]/70">
                      {item.description}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Chronology */}
          <div>
            <label
              htmlFor="chronology"
              className="block text-sm font-bold text-[#20332D]"
            >
              2. Kronologi Kejadian <span className="text-[#EF5B5B]">*</span>
            </label>
            <p className="mt-0.5 text-xs text-[#20332D]/65">
              Jelaskan apa yang terjadi, bagaimana peristiwanya berlangsung, dan dampaknya
              bagimu. Hindari mencantumkan data pribadi nyata orang lain saat mencoba prototipe.
            </p>
            <textarea
              id="chronology"
              rows={4}
              value={chronology}
              onChange={(e) => setChronology(e.target.value)}
              placeholder="Contoh: Saat jam istirahat, beberapa siswa berulang kali mengejek di koridor kelas sehingga saya merasa takut keluar kelas..."
              className="mt-2 w-full rounded-[14px] border border-[#20332D]/15 bg-[#F5F7F6] p-3.5 text-sm text-[#20332D] placeholder:text-[#20332D]/45 focus:border-[#15966B] focus:bg-white focus:outline-none"
            />
          </div>

          {/* 3. Location */}
          <div>
            <label
              htmlFor="location"
              className="block text-sm font-bold text-[#20332D]"
            >
              3. Lokasi Kejadian <span className="text-[#EF5B5B]">*</span>
            </label>
            <div className="relative mt-2">
              <MapPin
                className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#20332D]/45"
                aria-hidden="true"
              />
              <input
                id="location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Contoh: Koridor lantai 2, kantin, atau grup obrolan kelas"
                className="min-h-[46px] w-full rounded-[14px] border border-[#20332D]/15 bg-[#F5F7F6] py-2.5 pl-10 pr-4 text-sm text-[#20332D] placeholder:text-[#20332D]/45 focus:border-[#15966B] focus:bg-white focus:outline-none"
              />
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {LOCATION_SUGGESTIONS.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => setLocation(loc)}
                  className="rounded-lg border border-[#20332D]/10 bg-[#F5F7F6] px-2.5 py-1 text-xs font-medium text-[#20332D]/80 hover:border-[#15966B]/40 hover:bg-[#E9F7F0] whitespace-nowrap shrink-0 cursor-pointer"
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
                className="block text-sm font-bold text-[#20332D]"
              >
                4. Tanggal Kejadian <span className="text-[#EF5B5B]">*</span>
              </label>
              <input
                id="incidentDate"
                type="date"
                value={incidentDate}
                onChange={(e) => setIncidentDate(e.target.value)}
                className="mt-2 min-h-[46px] w-full rounded-[14px] border border-[#20332D]/15 bg-[#F5F7F6] px-3.5 py-2 text-sm text-[#20332D] tabular-nums focus:border-[#15966B] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="incidentTime"
                className="block text-sm font-bold text-[#20332D]"
              >
                5. Waktu Kejadian <span className="text-xs font-normal text-[#20332D]/60">(Opsional)</span>
              </label>
              <input
                id="incidentTime"
                type="time"
                value={incidentTime}
                onChange={(e) => setIncidentTime(e.target.value)}
                className="mt-2 min-h-[46px] w-full rounded-[14px] border border-[#20332D]/15 bg-[#F5F7F6] px-3.5 py-2 text-sm text-[#20332D] tabular-nums focus:border-[#15966B] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* 6. Supporting Info */}
          <div>
            <label
              htmlFor="supportingInfo"
              className="block text-sm font-bold text-[#20332D]"
            >
              6. Informasi Pendukung{' '}
              <span className="text-xs font-normal text-[#20332D]/60">(Opsional)</span>
            </label>
            <textarea
              id="supportingInfo"
              rows={2}
              value={supportingInfo}
              onChange={(e) => setSupportingInfo(e.target.value)}
              placeholder="Contoh: Ada saksi teman sekelas, atau memiliki catatan/tangkapan layar yang disimpan pribadi."
              className="mt-2 w-full rounded-[14px] border border-[#20332D]/15 bg-[#F5F7F6] p-3.5 text-sm text-[#20332D] placeholder:text-[#20332D]/45 focus:border-[#15966B] focus:bg-white focus:outline-none"
            />
          </div>

          {/* 7. Reporter Identity Options */}
          <div className="space-y-3 rounded-[16px] border border-[#20332D]/10 bg-[#F5F7F6] p-4">
            <div>
              <h2 className="text-sm font-bold text-[#20332D]">
                7. Pilihan Identitas Pelapor (Simulasi)
              </h2>
              <p className="mt-0.5 text-xs text-[#20332D]/70">
                Tentukan bagaimana identitasmu ditampilkan kepada petugas lembaga RUANG AMAN
                dalam prototipe ini.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setIdentityMode('terbuka')}
                className={`flex items-start gap-3 rounded-[14px] border p-3.5 text-left transition-colors cursor-pointer ${
                  identityMode === 'terbuka'
                    ? 'border-[#15966B] bg-white'
                    : 'border-[#20332D]/10 bg-white/60 hover:bg-white'
                }`}
              >
                <UserCheck
                  className={`mt-0.5 h-5 w-5 shrink-0 ${
                    identityMode === 'terbuka' ? 'text-[#15966B]' : 'text-[#20332D]/45'
                  }`}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-bold text-[#20332D]">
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
                className={`flex items-start gap-3 rounded-[14px] border p-3.5 text-left transition-colors cursor-pointer ${
                  identityMode === 'samaran'
                    ? 'border-[#15966B] bg-white'
                    : 'border-[#20332D]/10 bg-white/60 hover:bg-white'
                }`}
              >
                <EyeOff
                  className={`mt-0.5 h-5 w-5 shrink-0 ${
                    identityMode === 'samaran' ? 'text-[#15966B]' : 'text-[#20332D]/45'
                  }`}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-bold text-[#20332D]">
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
                  className="block text-xs font-semibold text-[#20332D]/80"
                >
                  Jenjang / Peran Pelapor
                </label>
                <select
                  id="schoolLevel"
                  value={schoolLevel}
                  onChange={(e) => setSchoolLevel(e.target.value as SchoolLevel)}
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#20332D]/15 bg-white px-3 text-sm text-[#20332D] focus:border-[#15966B] focus:outline-none"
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
                    className="block text-xs font-semibold text-[#20332D]/80"
                  >
                    Nama / Inisial Simulasi
                  </label>
                  <input
                    id="reporterName"
                    type="text"
                    value={customReporterName}
                    onChange={(e) => setCustomReporterName(e.target.value)}
                    placeholder="Contoh: Siswa Simulasi"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#20332D]/15 bg-white px-3 text-sm text-[#20332D] focus:border-[#15966B] focus:outline-none"
                  />
                </div>
              )}
            </div>

            <div className="flex items-start gap-2 rounded-xl border border-[#F5C451]/60 bg-[#FEF9E7] p-3 text-xs leading-relaxed text-[#684C04]">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                <strong>Catatan Penting:</strong> Pilihan identitas samaran dalam prototipe
                ini hanya untuk simulasi tampilan dan{' '}
                <strong>bukan jaminan anonimitas atau kerahasiaan pada layanan nyata</strong>.
                Jangan memasukkan data pribadi nyata.
              </span>
            </div>
          </div>

          {/* Submit to Review */}
          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[14px] bg-[#EF5B5B] px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#D94646] sm:w-auto whitespace-nowrap shrink-0 cursor-pointer"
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
