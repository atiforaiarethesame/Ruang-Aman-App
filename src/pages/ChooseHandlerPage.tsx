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

const CARD_HEADER_THEMES = [
  { headerBg: '#15966B', softBg: '#E9F7F0', labelText: '#0B6249' },
  { headerBg: '#F5C451', softBg: '#FEF9E7', labelText: '#684C04' },
  { headerBg: '#38BDF8', softBg: '#E0F2FE', labelText: '#0C4A6E' },
  { headerBg: '#6D5DF6', softBg: '#EDE9FE', labelText: '#4C1D95' },
];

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
      <section className="rounded-[24px] border-2 border-[#20332D] bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-[#20332D] sm:text-3xl">
              Pilih Petugas Pendamping
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-[#20332D]/75">
              Kenali profil petugas lembaga independen RUANG AMAN dan pilih siapa yang
              paling membuatmu nyaman untuk mendampingi laporanmu.
            </p>
          </div>

          {reports.length > 0 && activeReport && (
            <div className="min-w-[250px]">
              <label
                htmlFor="target-report-select"
                className="block text-xs font-bold text-[#20332D]"
              >
                Untuk Nomor Laporan
              </label>
              <select
                id="target-report-select"
                value={activeReport.id}
                onChange={(e) => onSelectReportId(e.target.value)}
                className="mt-1 min-h-[44px] w-full rounded-xl border-2 border-[#20332D] bg-[#F5F7F6] px-3 text-sm font-semibold text-[#20332D] focus:bg-white focus:outline-none"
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
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#20332D]/15 bg-[#F5F7F6] px-4 py-3 text-xs">
            <div className="flex flex-wrap items-center gap-2 text-[#20332D]/80">
              <span className="font-mono-tabular font-bold text-[#20332D]">
                {activeReport.id}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[#B91C1C]">
                {activeReport.category}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeReport.location}</span>
            </div>
            <StatusIndicator status={activeReport.status} compact />
          </div>
        )}

        {/* Mandatory Preference Disclaimer */}
        <div className="mt-4 flex items-start gap-3 rounded-2xl border-2 border-[#20332D] bg-[#FEF3C7] p-3.5 text-xs sm:text-sm leading-relaxed text-[#684C04]">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>
            Pilihan petugas merupakan <strong>preferensi</strong>. Penugasan akhir akan
            dikonfirmasi oleh admin RUANG AMAN berdasarkan kebutuhan laporan, kompetensi,
            ketersediaan, dan potensi konflik kepentingan.
          </p>
        </div>
      </section>

      {/* Handler Cards Grid (Colorful Expressive Dribbble Style) */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {HANDLERS.map((handler, idx) => {
          const isSelected = chosenHandlerId === handler.id;
          const isAlreadyAssigned = activeReport?.assignedHandlerId === handler.id;
          const theme = CARD_HEADER_THEMES[idx % CARD_HEADER_THEMES.length];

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
              className={`flex flex-col justify-between overflow-hidden rounded-[24px] border-2 border-[#20332D] bg-white transition-transform cursor-pointer ${
                isSelected
                  ? '-translate-y-0.5 shadow-[0_6px_0_#20332D]'
                  : 'hover:-translate-y-0.5 shadow-[0_3px_0_rgba(32,51,45,0.12)]'
              }`}
            >
              {/* Colorful Top Banner */}
              <div
                className="flex items-center justify-between gap-3 border-b-2 border-[#20332D] px-5 py-4"
                style={{ backgroundColor: theme.softBg }}
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border-2 border-[#20332D] text-sm font-extrabold text-white"
                    style={{ backgroundColor: handler.accentColor }}
                  >
                    {handler.initials}
                  </div>
                  <div>
                    <h2 className="font-display text-base font-extrabold text-[#20332D]">
                      {handler.name}
                    </h2>
                    <p className="text-xs font-medium text-[#20332D]/75">
                      {handler.role}
                    </p>
                  </div>
                </div>

                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-[#20332D] ${
                    isSelected
                      ? 'bg-[#15966B] text-white'
                      : 'bg-white text-transparent'
                  }`}
                >
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span
                      className="inline-flex items-center gap-1 font-bold"
                      style={{ color: theme.labelText }}
                    >
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      {handler.expertise}
                    </span>
                    <span aria-hidden="true" className="text-[#20332D]/30">
                      ·
                    </span>
                    <span className="tabular-nums font-medium text-[#20332D]/70">
                      {handler.experienceYears} thn pengalaman
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm leading-relaxed text-[#20332D]/80">
                    {handler.description}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#20332D]/12 pt-3 text-xs">
                  <span
                    className={`inline-flex items-center gap-1.5 font-bold ${
                      handler.availability === 'Tersedia'
                        ? 'text-[#15966B]'
                        : 'text-[#8F6504]'
                    }`}
                  >
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Status: {handler.availability}</span>
                  </span>

                  {isAlreadyAssigned && (
                    <span className="inline-flex items-center gap-1 font-bold text-[#0B6249]">
                      <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Petugas aktif laporan ini</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Confirm Bar */}
      <section className="flex flex-col items-center justify-between gap-3 rounded-[22px] border-2 border-[#20332D] bg-[#E9F7F0] p-4 sm:flex-row sm:p-5">
        <div className="text-center sm:text-left">
          <p className="text-xs font-semibold text-[#0B6249]">
            Petugas preferensi pilihanmu:
          </p>
          <p className="font-display text-base font-extrabold text-[#20332D]">
            {HANDLERS.find((h) => h.id === chosenHandlerId)?.name}
          </p>
        </div>

        <button
          type="button"
          onClick={handleConfirm}
          disabled={!activeReport}
          className="genz-pop-btn inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-[#15966B] px-6 py-3 text-sm font-bold text-white hover:bg-[#0B6249] disabled:opacity-50 sm:w-auto whitespace-nowrap shrink-0 cursor-pointer"
        >
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          <span>Konfirmasi Pilihan</span>
        </button>
      </section>
    </div>
  );
};
