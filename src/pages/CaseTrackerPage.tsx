import React from 'react';
import {
  Calendar,
  CheckCircle2,
  CircleDot,
  Clock,
  MapPin,
  MessageSquareHeart,
  UserCheck,
} from 'lucide-react';
import { StatusIndicator } from '../components/StatusIndicator';
import { HANDLERS } from '../data/seedData';
import {
  AppPage,
  CASE_STATUS_ORDER,
  CaseReport,
} from '../types/ruangAman';
import { formatIndonesianDate, formatIndonesianDateTime } from '../utils/storage';

interface CaseTrackerPageProps {
  reports: CaseReport[];
  selectedReportId: string;
  onSelectReportId: (id: string) => void;
  onNavigate: (page: AppPage, reportId?: string) => void;
}

export const CaseTrackerPage: React.FC<CaseTrackerPageProps> = ({
  reports,
  selectedReportId,
  onSelectReportId,
  onNavigate,
}) => {
  const report = reports.find((r) => r.id === selectedReportId) || reports[0];

  if (!report) {
    return (
      <div className="rounded-[20px] border border-[#20332D]/10 bg-white p-8 text-center">
        <h1 className="text-lg font-bold text-[#20332D]">
          Belum Ada Laporan untuk Dipantau
        </h1>
        <p className="mt-1 text-sm text-[#20332D]/70">
          Buat laporan simulasi terlebih dahulu untuk melihat timeline perkembangannya.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('lapor')}
          className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-[14px] bg-[#EF5B5B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#D94646] cursor-pointer"
        >
          Buat Laporan
        </button>
      </div>
    );
  }

  const assignedHandler = report.assignedHandlerId
    ? HANDLERS.find((h) => h.id === report.assignedHandlerId)
    : undefined;
  const preferredHandler = report.preferredHandlerId
    ? HANDLERS.find((h) => h.id === report.preferredHandlerId)
    : undefined;

  const currentStageIndex = CASE_STATUS_ORDER.indexOf(report.status);

  return (
    <div className="space-y-5">
      {/* Header & Report Switcher */}
      <section className="rounded-[20px] border border-[#20332D]/10 bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#20332D] sm:text-2xl">
              Pantau Perkembangan Laporan
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-[#20332D]/75">
              Transparansi tahapan penanganan kasus oleh lembaga independen RUANG AMAN.
            </p>
          </div>

          <div className="min-w-[250px]">
            <label
              htmlFor="tracker-report-select"
              className="block text-xs font-semibold text-[#20332D]/70"
            >
              Pilih Nomor Laporan
            </label>
            <select
              id="tracker-report-select"
              value={report.id}
              onChange={(e) => onSelectReportId(e.target.value)}
              className="mt-1 min-h-[44px] w-full rounded-xl border border-[#20332D]/15 bg-[#F5F7F6] px-3 text-sm font-medium text-[#20332D] focus:border-[#15966B] focus:bg-white focus:outline-none"
            >
              {reports.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.id} · {item.category}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Summary Metadata Grid */}
        <div className="mt-5 grid grid-cols-1 gap-3 rounded-[16px] bg-[#F5F7F6] p-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-[#20332D]/60">Nomor Laporan</p>
            <p className="mt-1 font-mono-tabular text-base font-bold text-[#20332D]">
              {report.id}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-[#20332D]/60">Kategori Laporan</p>
            <p className="mt-1 text-sm font-bold text-[#B91C1C]">{report.category}</p>
          </div>

          <div>
            <p className="text-xs font-medium text-[#20332D]/60">Tanggal Laporan</p>
            <p className="mt-1 text-sm font-semibold text-[#20332D] tabular-nums">
              {formatIndonesianDate(report.createdAt)}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-[#20332D]/60">Status Terkini</p>
            <div className="mt-1">
              <StatusIndicator status={report.status} />
            </div>
          </div>
        </div>

        {/* Handler & Case Quick Info */}
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="rounded-[16px] border border-[#20332D]/10 bg-white p-4 lg:col-span-7">
            <h2 className="text-sm font-bold text-[#20332D]">Ringkasan Kejadian</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#20332D]/85">
              {report.chronology}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#20332D]/70">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#15966B]" aria-hidden="true" />
                <span>{report.location}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Calendar className="h-3.5 w-3.5 text-[#15966B]" aria-hidden="true" />
                <span>
                  Kejadian: {formatIndonesianDate(report.incidentDate)}
                  {report.incidentTime ? ` (${report.incidentTime})` : ''}
                </span>
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[16px] border border-[#15966B]/25 bg-[#E9F7F0]/55 p-4 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold text-[#0B6249]">
                Petugas Penanganan RUANG AMAN
              </p>
              {assignedHandler ? (
                <div className="mt-2.5 flex items-center gap-3">
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xs font-bold text-white"
                    style={{ backgroundColor: assignedHandler.accentColor }}
                  >
                    {assignedHandler.initials}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#20332D]">
                      {assignedHandler.name}
                    </p>
                    <p className="text-xs text-[#20332D]/75">
                      {assignedHandler.expertise}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="mt-2 space-y-1">
                  <p className="text-sm font-bold text-[#684C04]">
                    Menunggu Konfirmasi Admin RUANG AMAN
                  </p>
                  <p className="text-xs text-[#20332D]/75">
                    Preferensi pelapor:{' '}
                    <strong>
                      {preferredHandler ? preferredHandler.name : 'Belum dipilih'}
                    </strong>
                  </p>
                </div>
              )}
              {report.adminNote && (
                <p className="mt-3 rounded-xl bg-white/80 p-2.5 text-xs text-[#20332D]/80">
                  <strong>Catatan Admin:</strong> {report.adminNote}
                </p>
              )}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onNavigate('komunikasi', report.id)}
                className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#15966B] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0B6249] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <MessageSquareHeart className="h-4 w-4" aria-hidden="true" />
                <span>Komunikasi Aman</span>
              </button>

              {!assignedHandler && (
                <button
                  type="button"
                  onClick={() => onNavigate('petugas', report.id)}
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[#15966B]/30 bg-white px-3.5 py-2 text-xs font-semibold text-[#0B6249] hover:bg-[#E9F7F0] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <UserCheck className="h-4 w-4" aria-hidden="true" />
                  <span>{preferredHandler ? 'Ubah Preferensi' : 'Pilih Petugas'}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 6-Stage Timeline */}
      <section className="rounded-[20px] border border-[#20332D]/10 bg-white p-5 sm:p-6">
        <h2 className="text-base font-bold text-[#20332D] sm:text-lg">
          Timeline Perkembangan Laporan
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-[#20332D]/70">
          Setiap perubahan status dari admin lembaga RUANG AMAN akan tercatat secara
          otomatis di bawah ini.
        </p>

        <ol className="mt-6 space-y-4">
          {CASE_STATUS_ORDER.map((stage, idx) => {
            const isDone = idx < currentStageIndex || report.status === 'Laporan selesai';
            const isCurrent = idx === currentStageIndex && report.status !== 'Laporan selesai';
            const logEntry = [...report.timeline]
              .reverse()
              .find((entry) => entry.status === stage);

            return (
              <li
                key={stage}
                className={`relative flex gap-4 rounded-[16px] border p-4 ${
                  isCurrent
                    ? 'border-[#15966B] bg-[#E9F7F0]/45'
                    : isDone
                      ? 'border-[#20332D]/10 bg-white'
                      : 'border-[#20332D]/8 bg-[#F5F7F6]/65 opacity-75'
                }`}
              >
                <div className="mt-0.5 shrink-0">
                  {isDone ? (
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#15966B] text-white">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                  ) : isCurrent ? (
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5C451] text-[#20332D]">
                      <CircleDot className="h-4 w-4" aria-hidden="true" />
                    </span>
                  ) : (
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#20332D]/20 bg-white text-[#20332D]/40">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </span>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono-tabular text-xs font-semibold text-[#20332D]/55">
                        0{idx + 1}.
                      </span>
                      <h3 className="text-sm font-bold text-[#20332D]">{stage}</h3>
                    </div>

                    {logEntry ? (
                      <span className="font-mono-tabular text-xs text-[#20332D]/65">
                        {formatIndonesianDateTime(logEntry.timestamp)}
                      </span>
                    ) : (
                      <span className="text-xs text-[#20332D]/50">Belum dimulai</span>
                    )}
                  </div>

                  {logEntry && (
                    <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#20332D]/80">
                      {logEntry.note}{' '}
                      <span className="text-[#20332D]/55">· oleh {logEntry.actor}</span>
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
};
