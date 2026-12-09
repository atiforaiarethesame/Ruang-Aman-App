import React, { useEffect, useState } from 'react';
import {
  Award,
  Check,
  CheckCircle2,
  Info,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { StatusIndicator } from '../components/StatusIndicator';
import { HANDLERS } from '../data/seedData';
import { CaseReport } from '../types/ruangAman';

interface ChooseHandlerPageProps {
  reports: CaseReport[];
  selectedReportId: string;
  onSelectReportId: (id: string) => void;
  onConfirmPreference: (reportId: string, handlerId: string) => void;
}

export const ChooseHandlerPage: React.FC<ChooseHandlerPageProps> = ({
  reports,
  selectedReportId,
  onSelectReportId,
  onConfirmPreference,
}) => {
  const activeReport =
    reports.find((r) => r.id === selectedReportId) || reports[0];

  const [chosenHandlerId, setChosenHandlerId] = useState<string>(
    activeReport?.preferredHandlerId || HANDLERS[0].id
  );

  useEffect(() => {
    if (activeReport?.preferredHandlerId) {
      setChosenHandlerId(activeReport.preferredHandlerId);
    } else {
      setChosenHandlerId(HANDLERS[0].id);
    }
  }, [activeReport?.id, activeReport?.preferredHandlerId]);

  const handleConfirm = () => {
    if (!activeReport) return;
    onConfirmPreference(activeReport.id, chosenHandlerId);
  };

  return (
    <div className="space-y-5">
      {/* Header & Target Report Selector */}
      <section className="rounded-[20px] border border-[#20332D]/10 bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#20332D] sm:text-2xl">
              Pilih Petugas Pendamping (Preferensi)
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-[#20332D]/75">
              Seluruh petugas merupakan anggota lembaga independen RUANG AMAN yang siap
              mendampingi laporanmu secara profesional.
            </p>
          </div>

          {reports.length > 0 && activeReport && (
            <div className="min-w-[240px]">
              <label
                htmlFor="target-report-select"
                className="block text-xs font-semibold text-[#20332D]/70"
              >
                Untuk Nomor Laporan
              </label>
              <select
                id="target-report-select"
                value={activeReport.id}
                onChange={(e) => onSelectReportId(e.target.value)}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-[#20332D]/15 bg-[#F5F7F6] px-3 text-sm font-medium text-[#20332D] focus:border-[#15966B] focus:bg-white focus:outline-none"
              >
                {reports.map((rep) => (
                  <option key={rep.id} value={rep.id}>
                    {rep.id} · {rep.category}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {activeReport && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-[14px] bg-[#F5F7F6] px-4 py-3 text-xs">
            <div className="flex flex-wrap items-center gap-2 text-[#20332D]/80">
              <span className="font-mono-tabular font-bold text-[#20332D]">
                {activeReport.id}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeReport.category}</span>
              <span aria-hidden="true">·</span>
              <span>{activeReport.location}</span>
            </div>
            <StatusIndicator status={activeReport.status} compact />
          </div>
        )}

        {/* Mandatory Preference Disclaimer */}
        <div className="mt-4 flex items-start gap-3 rounded-[14px] border border-[#F5C451]/60 bg-[#FEF9E7] p-3.5 text-xs sm:text-sm leading-relaxed text-[#684C04]">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>
            Pilihan petugas merupakan <strong>preferensi</strong>. Penugasan akhir akan
            dikonfirmasi oleh admin RUANG AMAN berdasarkan kebutuhan laporan, kompetensi,
            ketersediaan, dan potensi konflik kepentingan.
          </p>
        </div>
      </section>

      {/* Handler Cards Grid */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {HANDLERS.map((handler) => {
          const isSelected = chosenHandlerId === handler.id;
          const isAlreadyAssigned = activeReport?.assignedHandlerId === handler.id;

          return (
            <div
              key={handler.id}
              onClick={() => setChosenHandlerId(handler.id)}
              role="radio"
              aria-checked={isSelected}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setChosenHandlerId(handler.id);
                }
              }}
              className={`flex flex-col justify-between rounded-[18px] border p-5 transition-colors cursor-pointer ${
                isSelected
                  ? 'border-[#15966B] bg-[#E9F7F0]/55 shadow-xs'
                  : 'border-[#20332D]/10 bg-white hover:border-[#15966B]/40'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    {/* Custom Vector Avatar / Initials */}
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-sm font-bold text-white"
                      style={{ backgroundColor: handler.accentColor }}
                    >
                      {handler.initials}
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-[#20332D]">
                        {handler.name}
                      </h2>
                      <p className="text-xs text-[#20332D]/70">{handler.role}</p>
                    </div>
                  </div>

                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                      isSelected
                        ? 'border-[#15966B] bg-[#15966B] text-white'
                        : 'border-[#20332D]/20 bg-white'
                    }`}
                  >
                    {isSelected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                  </span>
                </div>

                <div className="mt-4 space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="inline-flex items-center gap-1 font-semibold text-[#0B6249]">
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      {handler.expertise}
                    </span>
                    <span aria-hidden="true" className="text-[#20332D]/30">
                      ·
                    </span>
                    <span className="tabular-nums text-[#20332D]/70">
                      {handler.experienceYears} tahun pendampingan
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm leading-relaxed text-[#20332D]/80">
                    {handler.description}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#20332D]/10 pt-3 text-xs">
                <span
                  className={`inline-flex items-center gap-1.5 font-semibold ${
                    handler.availability === 'Tersedia'
                      ? 'text-[#15966B]'
                      : 'text-[#8F6504]'
                  }`}
                >
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Status: {handler.availability}</span>
                </span>

                {isAlreadyAssigned && (
                  <span className="inline-flex items-center gap-1 font-semibold text-[#0B6249]">
                    <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Ditugaskan pada laporan ini</span>
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </section>

      {/* Confirm Bar */}
      <section className="flex flex-col items-center justify-between gap-3 rounded-[18px] border border-[#20332D]/10 bg-white p-4 sm:flex-row sm:p-5">
        <div className="text-center sm:text-left">
          <p className="text-xs text-[#20332D]/65">Petugas pilihanmu saat ini:</p>
          <p className="text-sm font-bold text-[#20332D]">
            {HANDLERS.find((h) => h.id === chosenHandlerId)?.name}
          </p>
        </div>

        <button
          type="button"
          onClick={handleConfirm}
          disabled={!activeReport}
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[14px] bg-[#15966B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0B6249] disabled:opacity-50 sm:w-auto whitespace-nowrap shrink-0 cursor-pointer"
        >
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          <span>Konfirmasi Pilihan</span>
        </button>
      </section>
    </div>
  );
};
