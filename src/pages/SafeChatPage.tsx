import React, { useEffect, useRef, useState } from 'react';
import {
  Info,
  MessageSquareHeart,
  Send,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { StatusIndicator } from '../components/StatusIndicator';
import { HANDLERS } from '../data/seedData';
import { AppPage, CaseReport } from '../types/ruangAman';
import { formatIndonesianDateTime, formatShortTime } from '../utils/storage';

interface SafeChatPageProps {
  reports: CaseReport[];
  selectedReportId: string;
  onSelectReportId: (id: string) => void;
  onSendMessage: (reportId: string, text: string, senderRole: 'pelapor' | 'petugas') => void;
  onNavigate: (page: AppPage, reportId?: string) => void;
}

export const SafeChatPage: React.FC<SafeChatPageProps> = ({
  reports,
  selectedReportId,
  onSelectReportId,
  onSendMessage,
  onNavigate,
}) => {
  const defaultReport =
    reports.find((r) => r.id === selectedReportId) ||
    reports.find((r) => Boolean(r.assignedHandlerId)) ||
    reports[0];

  const [draft, setDraft] = useState('');
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [defaultReport?.id, defaultReport?.messages.length]);

  if (!defaultReport) {
    return (
      <div className="rounded-[20px] border border-[#20332D]/10 bg-white p-8 text-center">
        <p className="text-base font-bold text-[#20332D]">Belum Ada Laporan</p>
        <p className="mt-1 text-sm text-[#20332D]/70">
          Buat laporan terlebih dahulu untuk memulai simulasi komunikasi.
        </p>
      </div>
    );
  }

  const assignedHandler = defaultReport.assignedHandlerId
    ? HANDLERS.find((h) => h.id === defaultReport.assignedHandlerId)
    : undefined;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim() || !assignedHandler) return;
    onSendMessage(defaultReport.id, draft.trim(), 'pelapor');
    setDraft('');
  };

  return (
    <div className="space-y-4">
      {/* Simulation Label Banner */}
      <div className="flex items-start gap-3 rounded-[16px] border border-[#F5C451]/60 bg-[#FEF9E7] px-4 py-3 text-xs sm:text-sm text-[#684C04]">
        <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <div>
          <strong className="font-bold">Simulasi Komunikasi</strong> — Pesan yang kamu
          kirim disimpan secara lokal di browser dan dapat dibaca serta dibalas melalui{' '}
          <strong>Mode Admin</strong>. Pesan tidak dikirim ke petugas sungguhan.
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Case List Sidebar for Chat */}
        <aside className="rounded-[18px] border border-[#20332D]/10 bg-white p-4 lg:col-span-4">
          <h1 className="text-base font-bold text-[#20332D]">Komunikasi Aman</h1>
          <p className="mt-0.5 text-xs text-[#20332D]/70">
            Pilih nomor laporan untuk membuka ruang pesan bersama petugas RUANG AMAN.
          </p>

          <div className="mt-3 space-y-2">
            {reports.map((item) => {
              const handler = item.assignedHandlerId
                ? HANDLERS.find((h) => h.id === item.assignedHandlerId)
                : undefined;
              const isSelected = item.id === defaultReport.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectReportId(item.id)}
                  className={`flex w-full flex-col gap-1.5 rounded-[14px] border p-3 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[#15966B] bg-[#E9F7F0]/55'
                      : 'border-[#20332D]/10 bg-white hover:bg-[#F5F7F6]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tabular text-xs font-bold text-[#20332D]">
                      {item.id}
                    </span>
                    <span className="text-[11px] font-medium text-[#20332D]/60 tabular-nums">
                      {item.messages.length} pesan
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-[#20332D]/85">
                    {item.category}
                  </p>
                  <p className="truncate text-xs text-[#20332D]/65">
                    {handler ? handler.name : 'Menunggu penugasan petugas'}
                  </p>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Conversation Panel */}
        <section className="flex min-h-[480px] flex-col rounded-[18px] border border-[#20332D]/10 bg-white lg:col-span-8">
          {/* Chat Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#20332D]/10 px-4 py-3.5 sm:px-5">
            {assignedHandler ? (
              <div className="flex items-center gap-3">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold text-white"
                  style={{ backgroundColor: assignedHandler.accentColor }}
                >
                  {assignedHandler.initials}
                </div>
                <div>
                  <h2 className="text-sm font-bold text-[#20332D]">
                    {assignedHandler.name}
                  </h2>
                  <p className="text-xs text-[#15966B]">
                    {assignedHandler.expertise} · {defaultReport.id}
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FEF9E7] text-[#684C04]">
                  <UserCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-bold text-[#20332D]">
                    Menunggu Penugasan Petugas ({defaultReport.id})
                  </h2>
                  <p className="text-xs text-[#20332D]/65">
                    Admin RUANG AMAN akan mengonfirmasi petugas pendamping terlebih dahulu.
                  </p>
                </div>
              </div>
            )}

            <StatusIndicator status={defaultReport.status} compact />
          </div>

          {/* Messages Area */}
          {!assignedHandler ? (
            <div className="flex flex-1 flex-col items-center justify-center p-6 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E9F7F0] text-[#15966B]">
                <MessageSquareHeart className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-3 text-base font-bold text-[#20332D]">
                Ruang Komunikasi Belum Aktif untuk {defaultReport.id}
              </h3>
              <p className="mt-1.5 max-w-md text-xs sm:text-sm leading-relaxed text-[#20332D]/70">
                Komunikasi aman tersedia setelah admin RUANG AMAN mengonfirmasi
                petugas untuk laporan ini. Untuk mencoba fitur chat sekarang, pilih
                laporan <strong>RA-2026-002</strong> atau <strong>RA-2026-003</strong>,
                atau masuk ke Mode Admin untuk menugaskan petugas.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate('pantau', defaultReport.id)}
                  className="inline-flex min-h-[42px] items-center rounded-xl border border-[#15966B]/30 bg-[#E9F7F0] px-4 py-2 text-xs font-semibold text-[#0B6249] hover:bg-[#D9EFE4] cursor-pointer"
                >
                  Pantau Status Laporan
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex-1 space-y-3 overflow-y-auto bg-[#F5F7F6]/65 p-4 sm:p-5 max-h-[420px]">
                <div className="flex items-center justify-center gap-1.5 py-1 text-[11px] text-[#20332D]/55">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#15966B]" aria-hidden="true" />
                  <span>
                    Ruang komunikasi simulasi untuk laporan {defaultReport.id} ·{' '}
                    {formatIndonesianDateTime(defaultReport.createdAt)}
                  </span>
                </div>

                {defaultReport.messages.length === 0 ? (
                  <div className="rounded-2xl border border-[#20332D]/10 bg-white p-4 text-center text-xs text-[#20332D]/70">
                    Belum ada pesan. Mulailah menulis pesan pertama kepada{' '}
                    <strong>{assignedHandler.name}</strong>.
                  </div>
                ) : (
                  defaultReport.messages.map((msg) => {
                    const isReporter = msg.senderRole === 'pelapor';
                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${
                          isReporter ? 'items-end' : 'items-start'
                        }`}
                      >
                        <div className="mb-1 flex items-center gap-2 px-1 text-[11px] text-[#20332D]/60">
                          <span className="font-semibold">{msg.senderName}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            {formatShortTime(msg.timestamp)}
                          </span>
                        </div>
                        <div
                          className={`max-w-[85%] rounded-[16px] px-4 py-2.5 text-sm leading-relaxed sm:max-w-[75%] ${
                            isReporter
                              ? 'bg-[#15966B] text-white'
                              : 'border border-[#20332D]/10 bg-white text-[#20332D]'
                          }`}
                        >
                          {msg.text}
                        </div>
                      </div>
                    );
                  })
                )}
                <div ref={endRef} />
              </div>

              {/* Message Composer */}
              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-2 border-t border-[#20332D]/10 bg-white p-3 sm:p-4"
              >
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Tulis pesan untuk petugas RUANG AMAN..."
                  aria-label="Kolom pesan komunikasi aman"
                  className="min-h-[46px] flex-1 rounded-[14px] border border-[#20332D]/15 bg-[#F5F7F6] px-4 text-sm text-[#20332D] placeholder:text-[#20332D]/45 focus:border-[#15966B] focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!draft.trim()}
                  className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-[14px] bg-[#15966B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B6249] disabled:opacity-45 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Kirim</span>
                </button>
              </form>
            </>
          )}
        </section>
      </div>
    </div>
  );
};
