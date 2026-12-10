import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  Eye,
  MessageSquareHeart,
  RotateCcw,
  Search,
  Send,
  ShieldAlert,
  UserCheck,
} from 'lucide-react';
import { CategoryStickerIcon } from '../components/Logo';
import { StatusIndicator } from '../components/StatusIndicator';
import { HANDLERS } from '../data/seedData';
import {
  CASE_STATUS_ORDER,
  CaseReport,
  CaseStatus,
} from '../types/ruangAman';
import {
  formatIndonesianDate,
  formatIndonesianDateTime,
  formatShortTime,
} from '../utils/storage';

interface AdminDashboardPageProps {
  reports: CaseReport[];
  selectedReportId: string;
  onSelectReportId: (id: string) => void;
  onAcceptReview: (reportId: string) => void;
  onAssignHandler: (reportId: string, handlerId: string, adminNote?: string) => void;
  onUpdateStatus: (reportId: string, newStatus: CaseStatus, adminNote?: string) => void;
  onSendMessage: (
    reportId: string,
    text: string,
    senderRole: 'pelapor' | 'petugas'
  ) => void;
  onResetDemoData: () => void;
}

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({
  reports,
  selectedReportId,
  onSelectReportId,
  onAcceptReview,
  onAssignHandler,
  onUpdateStatus,
  onSendMessage,
  onResetDemoData,
}) => {
  const [statusFilter, setStatusFilter] = useState<'Semua' | CaseStatus>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const filteredReports = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return reports.filter((rep) => {
      const matchStatus = statusFilter === 'Semua' || rep.status === statusFilter;
      const matchQuery =
        !q ||
        rep.id.toLowerCase().includes(q) ||
        rep.category.toLowerCase().includes(q) ||
        rep.location.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [reports, statusFilter, searchQuery]);

  const activeReport =
    reports.find((r) => r.id === selectedReportId) ||
    filteredReports[0] ||
    reports[0];

  const [draftHandlerId, setDraftHandlerId] = useState<string>(
    activeReport?.assignedHandlerId ||
      activeReport?.preferredHandlerId ||
      HANDLERS[0].id
  );
  const [draftStatus, setDraftStatus] = useState<CaseStatus>(
    activeReport?.status || 'Laporan diterima'
  );
  const [draftNote, setDraftNote] = useState<string>(
    activeReport?.adminNote || ''
  );
  const [replyText, setReplyText] = useState('');

  useEffect(() => {
    if (!activeReport) return;
    setDraftHandlerId(
      activeReport.assignedHandlerId ||
        activeReport.preferredHandlerId ||
        HANDLERS[0].id
    );
    setDraftStatus(activeReport.status);
    setDraftNote(activeReport.adminNote || '');
  }, [
    activeReport?.id,
    activeReport?.assignedHandlerId,
    activeReport?.preferredHandlerId,
    activeReport?.status,
    activeReport?.adminNote,
  ]);

  const totalCount = reports.length;
  const newCount = reports.filter((r) => r.status === 'Laporan diterima').length;
  const inProgressCount = reports.filter(
    (r) =>
      r.status !== 'Laporan diterima' && r.status !== 'Laporan selesai'
  ).length;
  const completedCount = reports.filter(
    (r) => r.status === 'Laporan selesai'
  ).length;

  const preferredHandler = activeReport?.preferredHandlerId
    ? HANDLERS.find((h) => h.id === activeReport.preferredHandlerId)
    : undefined;
  const assignedHandler = activeReport?.assignedHandlerId
    ? HANDLERS.find((h) => h.id === activeReport.assignedHandlerId)
    : undefined;

  const handleAdminReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeReport || !replyText.trim()) return;
    onSendMessage(activeReport.id, replyText.trim(), 'petugas');
    setReplyText('');
  };

  return (
    <div className="space-y-5">
      {/* Simulation Banner for Admin */}
      <section className="flex flex-col justify-between gap-3 rounded-[22px] border-2 border-[#20332D] bg-[#FEF3C7] p-4 sm:flex-row sm:items-center sm:px-5">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border-2 border-[#20332D] bg-[#F5C451] text-[#20332D]">
            <ShieldAlert className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h1 className="font-display text-base font-extrabold text-[#20332D] sm:text-lg">
              Mode Simulasi Admin / Petugas Lembaga RUANG AMAN
            </h1>
            <p className="mt-0.5 text-xs text-[#684C04]">
              Tampilan pengelola independen RUANG AMAN (bukan pihak sekolah). Perubahan
              penugasan, status, dan balasan pesan tersimpan otomatis ke{' '}
              <span className="font-mono-tabular">localStorage</span>.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setConfirmResetOpen(true)}
          className="genz-pop-btn inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-bold text-[#20332D] hover:bg-[#FFE4E6] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset Data Demo</span>
        </button>
      </section>

      {/* Admin Metrics Strip */}
      <section className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        <div className="rounded-[20px] border-2 border-[#20332D] bg-white p-4">
          <p className="text-xs font-bold text-[#20332D]/65">Total Laporan</p>
          <p className="font-display mt-1.5 text-3xl font-extrabold text-[#20332D] tabular-nums">
            {totalCount}
          </p>
        </div>

        <div className="rounded-[20px] border-2 border-[#20332D] bg-[#FEF3C7] p-4">
          <p className="text-xs font-bold text-[#684C04]">Laporan Baru</p>
          <p className="font-display mt-1.5 text-3xl font-extrabold text-[#684C04] tabular-nums">
            {newCount}
          </p>
        </div>

        <div className="rounded-[20px] border-2 border-[#20332D] bg-[#EDE9FE] p-4">
          <p className="text-xs font-bold text-[#4C1D95]">Sedang Ditangani</p>
          <p className="font-display mt-1.5 text-3xl font-extrabold text-[#4C1D95] tabular-nums">
            {inProgressCount}
          </p>
        </div>

        <div className="rounded-[20px] border-2 border-[#20332D] bg-[#E9F7F0] p-4">
          <p className="text-xs font-bold text-[#0B6249]">Laporan Selesai</p>
          <p className="font-display mt-1.5 text-3xl font-extrabold text-[#0B6249] tabular-nums">
            {completedCount}
          </p>
        </div>
      </section>

      {/* Main Split Workspace */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Incoming Reports Queue */}
        <div className="rounded-[22px] border-2 border-[#20332D] bg-white p-4 lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-lg font-extrabold text-[#20332D]">
              Daftar Laporan Masuk
            </h2>
            <span className="rounded-lg border border-[#20332D]/20 bg-[#F5F7F6] px-2.5 py-0.5 text-xs font-bold text-[#20332D] tabular-nums">
              {filteredReports.length} kasus
            </span>
          </div>

          <div className="mt-3 space-y-2.5">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#20332D]/50"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari nomor atau kategori..."
                aria-label="Cari laporan masuk"
                className="min-h-[42px] w-full rounded-xl border-2 border-[#20332D]/20 bg-[#F5F7F6] py-2 pl-9 pr-3 text-xs sm:text-sm text-[#20332D] focus:border-[#20332D] focus:bg-white focus:outline-none"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as 'Semua' | CaseStatus)
              }
              aria-label="Filter status laporan masuk"
              className="min-h-[42px] w-full rounded-xl border-2 border-[#20332D]/20 bg-[#F5F7F6] px-3 text-xs sm:text-sm font-semibold text-[#20332D] focus:border-[#20332D] focus:bg-white focus:outline-none"
            >
              <option value="Semua">Semua Status</option>
              {CASE_STATUS_ORDER.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-4 space-y-2.5 max-h-[640px] overflow-y-auto pr-0.5">
            {filteredReports.length === 0 ? (
              <p className="rounded-xl bg-[#F5F7F6] p-4 text-center text-xs text-[#20332D]/65">
                Tidak ada laporan pada filter status ini.
              </p>
            ) : (
              filteredReports.map((rep) => {
                const isSelected = activeReport?.id === rep.id;
                return (
                  <button
                    key={rep.id}
                    type="button"
                    onClick={() => onSelectReportId(rep.id)}
                    className={`flex w-full flex-col gap-2 rounded-2xl border-2 p-3.5 text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#20332D] bg-[#E9F7F0] shadow-[0_3px_0_#20332D]'
                        : 'border-[#20332D]/15 bg-white hover:bg-[#F5F7F6]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tabular text-xs font-bold text-[#20332D]">
                        {rep.id}
                      </span>
                      <span className="text-[11px] font-medium text-[#20332D]/60 tabular-nums">
                        {formatIndonesianDate(rep.createdAt)}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-[#B91C1C]">
                        {rep.category}
                      </span>
                      <StatusIndicator status={rep.status} compact />
                    </div>

                    <p className="line-clamp-2 text-xs text-[#20332D]/75">
                      {rep.chronology}
                    </p>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right: Report Detail & Action Console */}
        <div className="space-y-4 lg:col-span-7">
          {!activeReport ? (
            <div className="rounded-[22px] border-2 border-[#20332D] bg-white p-8 text-center text-sm text-[#20332D]/70">
              Pilih salah satu laporan di sebelah kiri untuk meninjau dan mengelola
              penanganannya.
            </div>
          ) : (
            <>
              <section className="rounded-[22px] border-2 border-[#20332D] bg-white p-5">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b-2 border-[#20332D]/12 pb-4">
                  <div className="flex items-center gap-3">
                    <CategoryStickerIcon category={activeReport.category} />
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#20332D]/65">
                        <span className="font-mono-tabular font-bold text-[#15966B]">
                          {activeReport.id}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{activeReport.schoolLevel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{activeReport.reporterLabel}</span>
                      </div>
                      <h2 className="font-display mt-0.5 text-lg font-extrabold text-[#20332D]">
                        {activeReport.category}
                      </h2>
                    </div>
                  </div>

                  <StatusIndicator status={activeReport.status} />
                </div>

                {/* Chronology & Metadata */}
                <div className="mt-4 space-y-3 text-sm">
                  <div className="rounded-2xl border border-[#20332D]/15 bg-[#F5F7F6] p-4">
                    <p className="text-xs font-bold text-[#20332D]/65">
                      Kronologi Kejadian
                    </p>
                    <p className="mt-1.5 leading-relaxed text-[#20332D]">
                      {activeReport.chronology}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 border-t border-[#20332D]/10 pt-2.5 text-xs text-[#20332D]/75">
                      <span>
                        <strong>Lokasi:</strong> {activeReport.location}
                      </span>
                      <span className="tabular-nums">
                        <strong>Tanggal Kejadian:</strong>{' '}
                        {formatIndonesianDate(activeReport.incidentDate)}
                        {activeReport.incidentTime
                          ? ` (${activeReport.incidentTime})`
                          : ''}
                      </span>
                    </div>
                    {activeReport.supportingInfo && (
                      <p className="mt-2 text-xs text-[#20332D]/80">
                        <strong>Informasi Pendukung:</strong>{' '}
                        {activeReport.supportingInfo}
                      </p>
                    )}
                  </div>

                  {/* Reporter Handler Preference Box */}
                  <div className="flex flex-col justify-between gap-3 rounded-2xl border-2 border-[#20332D] bg-[#E9F7F0] p-4 sm:flex-row sm:items-center">
                    <div>
                      <p className="text-xs font-bold text-[#0B6249]">
                        Preferensi Petugas dari Pelapor
                      </p>
                      <p className="mt-0.5 text-sm font-extrabold text-[#20332D]">
                        {preferredHandler
                          ? `${preferredHandler.name} (${preferredHandler.expertise})`
                          : 'Pelapor belum memilih preferensi petugas'}
                      </p>
                    </div>

                    {activeReport.status === 'Laporan diterima' && (
                      <button
                        type="button"
                        onClick={() => onAcceptReview(activeReport.id)}
                        className="genz-pop-btn inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-[#F5C451] px-4 py-2 text-xs font-bold text-[#20332D] hover:bg-[#EBB83D] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Eye className="h-4 w-4" aria-hidden="true" />
                        <span>Terima dan Tinjau</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Admin Assignment & Status Controls */}
                <div className="mt-5 grid grid-cols-1 gap-4 border-t-2 border-[#20332D]/12 pt-5 sm:grid-cols-2">
                  <div className="space-y-2.5 rounded-2xl border-2 border-[#20332D]/15 bg-[#F5F7F6] p-4">
                    <label
                      htmlFor="admin-assign-handler"
                      className="flex items-center gap-1.5 text-xs font-extrabold text-[#20332D]"
                    >
                      <UserCheck className="h-4 w-4 text-[#15966B]" aria-hidden="true" />
                      <span>Tetapkan Petugas RUANG AMAN</span>
                    </label>
                    <select
                      id="admin-assign-handler"
                      value={draftHandlerId}
                      onChange={(e) => setDraftHandlerId(e.target.value)}
                      className="min-h-[44px] w-full rounded-xl border-2 border-[#20332D]/20 bg-white px-3 text-xs sm:text-sm font-medium text-[#20332D] focus:border-[#20332D] focus:outline-none"
                    >
                      {HANDLERS.map((h) => (
                        <option key={h.id} value={h.id}>
                          {h.name} · {h.availability}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() =>
                        onAssignHandler(activeReport.id, draftHandlerId, draftNote)
                      }
                      className="genz-pop-btn inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#15966B] px-4 py-2 text-xs font-bold text-white hover:bg-[#0B6249] cursor-pointer"
                    >
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>Konfirmasi Penugasan</span>
                    </button>
                  </div>

                  <div className="space-y-2.5 rounded-2xl border-2 border-[#20332D]/15 bg-[#F5F7F6] p-4">
                    <label
                      htmlFor="admin-update-status"
                      className="flex items-center gap-1.5 text-xs font-extrabold text-[#20332D]"
                    >
                      <Building2 className="h-4 w-4 text-[#5B4CF5]" aria-hidden="true" />
                      <span>Perbarui Status Penanganan</span>
                    </label>
                    <select
                      id="admin-update-status"
                      value={draftStatus}
                      onChange={(e) => setDraftStatus(e.target.value as CaseStatus)}
                      className="min-h-[44px] w-full rounded-xl border-2 border-[#20332D]/20 bg-white px-3 text-xs sm:text-sm font-medium text-[#20332D] focus:border-[#20332D] focus:outline-none"
                    >
                      {CASE_STATUS_ORDER.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateStatus(activeReport.id, draftStatus, draftNote)
                      }
                      className="genz-pop-btn inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#5B4CF5] px-4 py-2 text-xs font-bold text-white hover:bg-[#493BD8] cursor-pointer"
                    >
                      <span>Simpan Pembaruan Status</span>
                    </button>
                  </div>
                </div>

                {/* Optional Admin Note */}
                <div className="mt-4">
                  <label
                    htmlFor="admin-note-input"
                    className="block text-xs font-bold text-[#20332D]/80"
                  >
                    Catatan Penanganan untuk Pelapor (Opsional)
                  </label>
                  <input
                    id="admin-note-input"
                    type="text"
                    value={draftNote}
                    onChange={(e) => setDraftNote(e.target.value)}
                    placeholder="Contoh: Petugas telah disesuaikan dengan bidang keahlian konseling..."
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border-2 border-[#20332D]/20 bg-[#F5F7F6] px-3.5 text-xs sm:text-sm text-[#20332D] focus:border-[#20332D] focus:bg-white focus:outline-none"
                  />
                </div>
              </section>

              {/* Admin Safe Communication Reply Panel */}
              <section className="rounded-[22px] border-2 border-[#20332D] bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#20332D]/12 pb-3">
                  <div className="flex items-center gap-2">
                    <MessageSquareHeart
                      className="h-4 w-4 text-[#15966B]"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-sm font-extrabold text-[#20332D]">
                      Komunikasi Aman · {activeReport.id}
                    </h3>
                  </div>
                  <span className="text-[11px] font-bold text-[#684C04]">
                    Simulasi Tanggapan ({assignedHandler?.name || 'Admin RUANG AMAN'})
                  </span>
                </div>

                <div className="mt-3 max-h-[260px] space-y-2.5 overflow-y-auto rounded-2xl border border-[#20332D]/15 bg-[#F5F7F6] p-3.5">
                  {activeReport.messages.length === 0 ? (
                    <p className="py-4 text-center text-xs text-[#20332D]/60">
                      Belum ada pesan pada laporan ini. Kirim pesan sapaan atau tanggapan
                      simulasi di bawah.
                    </p>
                  ) : (
                    activeReport.messages.map((msg) => {
                      const isOfficer = msg.senderRole === 'petugas';
                      return (
                        <div
                          key={msg.id}
                          className={`flex flex-col ${
                            isOfficer ? 'items-end' : 'items-start'
                          }`}
                        >
                          <span className="mb-0.5 px-1 text-[11px] font-medium text-[#20332D]/65">
                            {msg.senderName} ·{' '}
                            <span className="tabular-nums">
                              {formatShortTime(msg.timestamp)}
                            </span>
                          </span>
                          <div
                            className={`max-w-[85%] rounded-2xl border-2 border-[#20332D] px-3.5 py-2 text-xs sm:text-sm leading-relaxed ${
                              isOfficer
                                ? 'bg-[#0B6249] text-white'
                                : 'bg-white text-[#20332D]'
                            }`}
                          >
                            {msg.text}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                <form onSubmit={handleAdminReply} className="mt-3 flex gap-2">
                  <input
                    type="text"
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="Tulis tanggapan petugas untuk pelapor..."
                    aria-label="Balas pesan pelapor sebagai petugas"
                    className="min-h-[44px] flex-1 rounded-xl border-2 border-[#20332D]/20 bg-[#F5F7F6] px-3.5 text-sm text-[#20332D] focus:border-[#20332D] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={!replyText.trim()}
                    className="genz-pop-btn inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#15966B] px-4 py-2 text-xs font-bold text-white hover:bg-[#0B6249] disabled:opacity-45 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Kirim Tanggapan</span>
                  </button>
                </form>

                <p className="mt-2 text-[11px] font-medium text-[#20332D]/55 tabular-nums">
                  Pembaruan terakhir: {formatIndonesianDateTime(activeReport.updatedAt)}
                </p>
              </section>
            </>
          )}
        </div>
      </section>

      {/* Reset Demo Confirmation Dialog */}
      {confirmResetOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#20332D]/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
        >
          <div className="w-full max-w-md rounded-[24px] border-2 border-[#20332D] bg-white p-6 shadow-xl">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border-2 border-[#20332D] bg-[#FFE4E6] text-[#EF5B5B]">
                <AlertTriangle className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2
                  id="reset-dialog-title"
                  className="font-display text-base font-extrabold text-[#20332D]"
                >
                  Reset Data Demo ke Kondisi Awal?
                </h2>
                <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#20332D]/75">
                  Tindakan ini akan menghapus laporan tambahan dan pesan baru di{' '}
                  <span className="font-mono-tabular">localStorage</span> lalu
                  mengembalikan data contoh awal (RA-2026-001, RA-2026-002, RA-2026-003).
                </p>
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmResetOpen(false)}
                className="min-h-[42px] rounded-xl border-2 border-[#20332D] bg-white px-4 py-2 text-xs font-bold text-[#20332D] hover:bg-[#F5F7F6] cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetDemoData();
                  setConfirmResetOpen(false);
                }}
                className="genz-pop-btn min-h-[42px] rounded-xl bg-[#EF5B5B] px-4 py-2 text-xs font-bold text-white hover:bg-[#E04848] cursor-pointer"
              >
                Ya, Reset Data Demo
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
