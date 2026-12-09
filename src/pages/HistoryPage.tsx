import React, { useMemo, useState } from 'react';
import {
  Calendar,
  Compass,
  Eye,
  MapPin,
  MessageSquareHeart,
  Search,
  X,
} from 'lucide-react';
import { StatusIndicator } from '../components/StatusIndicator';
import { HANDLERS } from '../data/seedData';
import { AppPage, CASE_STATUS_ORDER, CaseReport, CaseStatus } from '../types/ruangAman';
import { formatIndonesianDate } from '../utils/storage';

interface HistoryPageProps {
  reports: CaseReport[];
  onNavigate: (page: AppPage, reportId?: string) => void;
}

export const HistoryPage: React.FC<HistoryPageProps> = ({
  reports,
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'Semua' | CaseStatus>('Semua');
  const [detailReport, setDetailReport] = useState<CaseReport | null>(null);

  const filteredReports = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return reports.filter((rep) => {
      const matchesStatus =
        statusFilter === 'Semua' || rep.status === statusFilter;
      const matchesQuery =
        !q ||
        rep.id.toLowerCase().includes(q) ||
        rep.category.toLowerCase().includes(q) ||
        rep.location.toLowerCase().includes(q) ||
        rep.chronology.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [reports, searchQuery, statusFilter]);

  return (
    <div className="space-y-5">
      {/* Header + Search & Filter */}
      <section className="rounded-[20px] border border-[#20332D]/10 bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#20332D] sm:text-2xl">
              Riwayat Laporan
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-[#20332D]/75">
              Daftar seluruh laporan simulasi yang pernah dicatat beserta status
              penanganan terakhirnya.
            </p>
          </div>
          <span className="text-xs font-semibold text-[#0B6249] tabular-nums">
            Menampilkan {filteredReports.length} dari {reports.length} laporan
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="relative md:col-span-7">
            <Search
              className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#20332D]/45"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nomor laporan (RA-2026-...), kategori, atau lokasi..."
              aria-label="Cari riwayat laporan"
              className="min-h-[44px] w-full rounded-[14px] border border-[#20332D]/15 bg-[#F5F7F6] py-2 pl-10 pr-4 text-sm text-[#20332D] placeholder:text-[#20332D]/45 focus:border-[#15966B] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="md:col-span-5">
            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as 'Semua' | CaseStatus)
              }
              aria-label="Filter status laporan"
              className="min-h-[44px] w-full rounded-[14px] border border-[#20332D]/15 bg-[#F5F7F6] px-3.5 text-sm font-medium text-[#20332D] focus:border-[#15966B] focus:bg-white focus:outline-none"
            >
              <option value="Semua">Semua Status</option>
              {CASE_STATUS_ORDER.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Report List */}
      {filteredReports.length === 0 ? (
        <div className="rounded-[20px] border border-[#20332D]/10 bg-white p-8 text-center">
          <p className="text-base font-bold text-[#20332D]">
            Tidak Ada Laporan yang Cocok
          </p>
          <p className="mt-1 text-sm text-[#20332D]/70">
            Coba ubah kata kunci pencarian atau pilih filter "Semua Status".
          </p>
        </div>
      ) : (
        <section className="space-y-3">
          {filteredReports.map((rep) => {
            const assignedHandler = rep.assignedHandlerId
              ? HANDLERS.find((h) => h.id === rep.assignedHandlerId)
              : undefined;

            return (
              <article
                key={rep.id}
                className="flex flex-col justify-between gap-4 rounded-[18px] border border-[#20332D]/10 bg-white p-4 sm:flex-row sm:items-center sm:p-5"
              >
                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#20332D]/70">
                    <span className="font-mono-tabular font-bold text-[#20332D]">
                      {rep.id}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#B91C1C]">{rep.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {formatIndonesianDate(rep.createdAt)}
                    </span>
                  </div>

                  <p className="line-clamp-2 text-sm text-[#20332D]/85">
                    {rep.chronology}
                  </p>

                  <p className="text-xs text-[#20332D]/65">
                    Petugas:{' '}
                    <strong className="font-semibold text-[#20332D]">
                      {assignedHandler
                        ? assignedHandler.name
                        : 'Menunggu penugasan admin'}
                    </strong>
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 sm:flex-col sm:items-end shrink-0">
                  <StatusIndicator status={rep.status} />
                  <button
                    type="button"
                    onClick={() => setDetailReport(rep)}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#15966B]/30 bg-[#E9F7F0] px-4 py-2 text-xs font-semibold text-[#0B6249] transition-colors hover:bg-[#D9EFE4] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Lihat Detail</span>
                  </button>
                </div>
              </article>
            );
          })}
        </section>
      )}

      {/* Detail Modal */}
      {detailReport && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#20332D]/50 p-0 backdrop-blur-xs sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="detail-modal-title"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-[24px] bg-white p-5 shadow-xl sm:rounded-[20px] sm:p-6">
            <div className="flex items-start justify-between gap-3 border-b border-[#20332D]/10 pb-4">
              <div>
                <p className="font-mono-tabular text-xs font-bold text-[#15966B]">
                  {detailReport.id}
                </p>
                <h2
                  id="detail-modal-title"
                  className="mt-0.5 text-lg font-bold text-[#20332D]"
                >
                  Detail Laporan · {detailReport.category}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDetailReport(null)}
                aria-label="Tutup detail laporan"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#20332D]/10 text-[#20332D]/70 hover:bg-[#F5F7F6] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <StatusIndicator status={detailReport.status} />
                <span className="text-xs text-[#20332D]/65 tabular-nums">
                  Dilaporkan: {formatIndonesianDate(detailReport.createdAt)}
                </span>
              </div>

              <div className="rounded-[14px] bg-[#F5F7F6] p-4 space-y-2.5 text-sm">
                <p className="leading-relaxed text-[#20332D]">
                  {detailReport.chronology}
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-xs text-[#20332D]/70">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#15966B]" aria-hidden="true" />
                    {detailReport.location}
                  </span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Calendar className="h-3.5 w-3.5 text-[#15966B]" aria-hidden="true" />
                    Kejadian: {formatIndonesianDate(detailReport.incidentDate)}
                    {detailReport.incidentTime ? ` (${detailReport.incidentTime})` : ''}
                  </span>
                </div>
                {detailReport.supportingInfo && (
                  <p className="border-t border-[#20332D]/10 pt-2 text-xs text-[#20332D]/80">
                    <strong>Informasi Pendukung:</strong> {detailReport.supportingInfo}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
                <div className="rounded-[14px] border border-[#20332D]/10 p-3.5">
                  <p className="text-[#20332D]/60">Identitas Pelapor (Simulasi)</p>
                  <p className="mt-1 font-bold text-[#20332D]">
                    {detailReport.reporterLabel}
                  </p>
                </div>
                <div className="rounded-[14px] border border-[#20332D]/10 p-3.5">
                  <p className="text-[#20332D]/60">Petugas Ditugaskan</p>
                  <p className="mt-1 font-bold text-[#0B6249]">
                    {detailReport.assignedHandlerId
                      ? HANDLERS.find((h) => h.id === detailReport.assignedHandlerId)
                          ?.name
                      : 'Menunggu konfirmasi admin'}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-2 border-t border-[#20332D]/10 pt-4">
              <button
                type="button"
                onClick={() => {
                  const id = detailReport.id;
                  setDetailReport(null);
                  onNavigate('pantau', id);
                }}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#15966B]/30 bg-[#E9F7F0] px-4 py-2 text-xs font-semibold text-[#0B6249] hover:bg-[#D9EFE4] cursor-pointer"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Pantau Timeline</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const id = detailReport.id;
                  setDetailReport(null);
                  onNavigate('komunikasi', id);
                }}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#15966B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B6249] cursor-pointer"
              >
                <MessageSquareHeart className="h-4 w-4" aria-hidden="true" />
                <span>Komunikasi Aman</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
