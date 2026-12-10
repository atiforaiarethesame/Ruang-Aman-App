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
  onSendMessage: (
    reportId: string,
    text: string,
    senderRole: 'pelapor' | 'petugas'
  ) => void;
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
      <div className="rounded-[24px] border-2 border-[#20332D] bg-white p-8 text-center">
        <p className="font-display text-base font-extrabold text-[#20332D]">
          Belum Ada Laporan
        </p>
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
      <div className="flex items-start gap-3 rounded-[18px] border-2 border-[#20332D] bg-[#FEF3C7] px-4 py-3 text-xs sm:text-sm text-[#684C04]">
        <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <div>
          <strong className="font-extrabold">Simulasi Komunikasi</strong> — Pesan yang
          kamu kirim tersimpan lokal di browser dan langsung terbaca serta bisa dibalas
          dari <strong>Mode Admin</strong>. Pesan tidak dikirim ke petugas sungguhan.
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Case List Sidebar for Chat */}
        <aside className="rounded-[22px] border-2 border-[#20332D] bg-white p-4 lg:col-span-4">
          <h1 className="font-display text-lg font-extrabold text-[#20332D]">
            Komunikasi Aman
          </h1>
          <p className="mt-0.5 text-xs text-[#20332D]/70">
            Pilih laporan untuk membuka ruang obrolan bersama petugas RUANG AMAN.
          </p>

          <div className="mt-3 space-y-2.5">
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
                  className={`flex w-full flex-col gap-1.5 rounded-2xl border-2 p-3 text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#20332D] bg-[#E9F7F0] shadow-[0_3px_0_#20332D]'
                      : 'border-[#20332D]/15 bg-white hover:bg-[#F5F7F6]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tabular text-xs font-bold text-[#20332D]">
                      {item.id}
                    </span>
                    <span className="text-[11px] font-bold text-[#0B6249] tabular-nums">
                      {item.messages.length} pesan
                    </span>
                  </div>
                  <p className="text-xs font-bold text-[#20332D]">{item.category}</p>
                  <p className="truncate text-xs text-[#20332D]/65">
                    {handler ? handler.name : 'Menunggu penugasan petugas'}
                  </p>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Conversation Panel */}
        <section className="flex min-h-[500px] flex-col overflow-hidden rounded-[22px] border-2 border-[#20332D] bg-white lg:col-span-8">
          {/* Chat Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#20332D] bg-[#E9F7F0] px-4 py-3.5 sm:px-5">
            {assignedHandler ? (
              <div className="flex items-center gap-3">
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-2 border-[#20332D] text-xs font-extrabold text-white"
                  style={{ backgroundColor: assignedHandler.accentColor }}
                >
                  {assignedHandler.initials}
                </div>
                <div>
                  <h2 className="font-display text-sm font-extrabold text-[#20332D]">
                    {assignedHandler.name}
                  </h2>
                  <p className="text-xs font-semibold text-[#0B6249]">
                    {assignedHandler.expertise} · {defaultReport.id}
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl border-2 border-[#20332D] bg-[#FEF3C7] text-[#684C04]">
                  <UserCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-sm font-extrabold text-[#20332D]">
                    Menunggu Penugasan Petugas ({defaultReport.id})
                  </h2>
                  <p className="text-xs text-[#20332D]/70">
                    Admin RUANG AMAN akan mengonfirmasi petugas terlebih dahulu.
                  </p>
                </div>
              </div>
            )}

            <StatusIndicator status={defaultReport.status} compact />
          </div>

          {/* Messages Area */}
          {!assignedHandler ? (
            <div className="flex flex-1 flex-col items-center justify-center p-6 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-[#20332D] bg-[#EDE9FE] text-[#4C1D95]">
                <MessageSquareHeart className="h-7 w-7" aria-hidden="true" />
              </span>
              <h3 className="font-display mt-3 text-base font-extrabold text-[#20332D]">
                Ruang Komunikasi Belum Aktif untuk {defaultReport.id}
              </h3>
              <p className="mt-1.5 max-w-md text-xs sm:text-sm leading-relaxed text-[#20332D]/75">
                Komunikasi aman aktif setelah admin RUANG AMAN menetapkan petugas.
                Kamu bisa mencoba chat sekarang pada laporan{' '}
                <strong>RA-2026-002</strong> atau <strong>RA-2026-003</strong>, atau
                buka Mode Admin untuk menugaskan petugas.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('pantau', defaultReport.id)}
                className="genz-pop-btn mt-4 inline-flex min-h-[42px] items-center rounded-xl bg-[#F5C451] px-4 py-2 text-xs font-bold text-[#20332D] hover:bg-[#EBB83D] cursor-pointer"
              >
                Pantau Status Laporan
              </button>
            </div>
          ) : (
            <>
              <div className="flex-1 space-y-3 overflow-y-auto bg-[#F5F7F6] p-4 sm:p-5 max-h-[420px]">
                <div className="flex items-center justify-center gap-1.5 py-1 text-[11px] font-medium text-[#20332D]/60">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#15966B]" aria-hidden="true" />
                  <span>
                    Ruang komunikasi simulasi {defaultReport.id} ·{' '}
                    {formatIndonesianDateTime(defaultReport.createdAt)}
                  </span>
                </div>

                {defaultReport.messages.length === 0 ? (
                  <div className="rounded-2xl border-2 border-[#20332D]/15 bg-white p-4 text-center text-xs text-[#20332D]/70">
                    Belum ada pesan. Mulailah menyapa{' '}
                    <strong>{assignedHandler.name}</strong> di bawah.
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
                        <div className="mb-1 flex items-center gap-2 px-1 text-[11px] text-[#20332D]/65">
                          <span className="font-bold">{msg.senderName}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            {formatShortTime(msg.timestamp)}
                          </span>
                        </div>
                        <div
                          className={`max-w-[85%] rounded-2xl border-2 border-[#20332D] px-4 py-2.5 text-sm leading-relaxed sm:max-w-[75%] ${
                            isReporter
                              ? 'bg-[#15966B] text-white'
                              : 'bg-white text-[#20332D]'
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
                className="flex items-center gap-2 border-t-2 border-[#20332D] bg-white p-3 sm:p-4"
              >
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Tulis pesan untuk petugas RUANG AMAN..."
                  aria-label="Kolom pesan komunikasi aman"
                  className="min-h-[46px] flex-1 rounded-2xl border-2 border-[#20332D]/20 bg-[#F5F7F6] px-4 text-sm text-[#20332D] placeholder:text-[#20332D]/45 focus:border-[#20332D] focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!draft.trim()}
                  className="genz-pop-btn inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-2xl bg-[#15966B] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0B6249] disabled:opacity-45 whitespace-nowrap shrink-0 cursor-pointer"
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
