import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Compass,
  FilePlus2,
  History,
  Home,
  MessageSquareHeart,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  UserCircle2,
  UserCog,
} from 'lucide-react';
import { RuangAmanLogoMark } from './components/Logo';
import { HANDLERS } from './data/seedData';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { CaseTrackerPage } from './pages/CaseTrackerPage';
import { ChooseHandlerPage } from './pages/ChooseHandlerPage';
import { HistoryPage } from './pages/HistoryPage';
import { HomePage } from './pages/HomePage';
import { ProfileSafetyPage } from './pages/ProfileSafetyPage';
import { ReportFormPage } from './pages/ReportFormPage';
import { SafeChatPage } from './pages/SafeChatPage';
import {
  AppPage,
  CaseReport,
  CaseStatus,
  ReporterProfile,
  UserRole,
} from './types/ruangAman';
import {
  loadProfile,
  loadReports,
  loadRole,
  resetReportsToSeed,
  saveProfile,
  saveReports,
  saveRole,
} from './utils/storage';

export default function App() {
  const [reports, setReports] = useState<CaseReport[]>(() => loadReports());
  const [role, setRole] = useState<UserRole>(() => loadRole());
  const [profile, setProfile] = useState<ReporterProfile>(() => loadProfile());
  const [activePage, setActivePage] = useState<AppPage>(() =>
    loadRole() === 'admin' ? 'admin' : 'home'
  );
  const [selectedReportId, setSelectedReportId] = useState<string>(
    () => loadReports()[0]?.id || ''
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    saveReports(reports);
  }, [reports]);

  useEffect(() => {
    saveRole(role);
  }, [role]);

  useEffect(() => {
    saveProfile(profile);
  }, [profile]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 4000);
  };

  const handleNavigate = (page: AppPage, reportId?: string) => {
    if (reportId) {
      setSelectedReportId(reportId);
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRoleSwitch = (nextRole: UserRole) => {
    setRole(nextRole);
    if (nextRole === 'admin') {
      setActivePage('admin');
      showToast('Beralih ke Mode Simulasi Admin Lembaga RUANG AMAN.');
    } else {
      setActivePage('home');
      showToast('Beralih ke Mode Pelapor RUANG AMAN.');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCreateReport = (newReport: CaseReport) => {
    setReports((prev) => [newReport, ...prev]);
    setSelectedReportId(newReport.id);
    setActivePage('petugas');
    showToast(
      `Laporan ${newReport.id} berhasil dicatat dalam simulasi. Silakan pilih preferensi petugas.`
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmPreferredHandler = (reportId: string, handlerId: string) => {
    const handler = HANDLERS.find((h) => h.id === handlerId);
    const nowIso = new Date().toISOString();
    setReports((prev) =>
      prev.map((rep) =>
        rep.id === reportId
          ? {
              ...rep,
              preferredHandlerId: handlerId,
              updatedAt: nowIso,
            }
          : rep
      )
    );
    setSelectedReportId(reportId);
    setActivePage('pantau');
    showToast(
      `Preferensi petugas (${handler?.name || 'Petugas RUANG AMAN'}) disimpan untuk ${reportId}.`
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAcceptReview = (reportId: string) => {
    const nowIso = new Date().toISOString();
    setReports((prev) =>
      prev.map((rep) => {
        if (rep.id !== reportId) return rep;
        return {
          ...rep,
          status: 'Sedang ditinjau admin',
          updatedAt: nowIso,
          timeline: [
            ...rep.timeline,
            {
              status: 'Sedang ditinjau admin',
              timestamp: nowIso,
              note: 'Admin lembaga RUANG AMAN menerima dan mulai meninjau laporan.',
              actor: 'Admin RUANG AMAN',
            },
          ],
        };
      })
    );
    showToast(`Laporan ${reportId} kini berstatus "Sedang ditinjau admin".`);
  };

  const handleAssignHandler = (
    reportId: string,
    handlerId: string,
    adminNote?: string
  ) => {
    const handler = HANDLERS.find((h) => h.id === handlerId);
    if (!handler) return;
    const nowIso = new Date().toISOString();

    setReports((prev) =>
      prev.map((rep) => {
        if (rep.id !== reportId) return rep;
        const earlyStages: CaseStatus[] = [
          'Laporan diterima',
          'Sedang ditinjau admin',
        ];
        const nextStatus: CaseStatus = earlyStages.includes(rep.status)
          ? 'Petugas telah ditugaskan'
          : rep.status;

        return {
          ...rep,
          assignedHandlerId: handlerId,
          status: nextStatus,
          adminNote: adminNote?.trim() || rep.adminNote,
          updatedAt: nowIso,
          timeline: [
            ...rep.timeline,
            {
              status: 'Petugas telah ditugaskan',
              timestamp: nowIso,
              note: `${handler.name} (${handler.expertise}) dikonfirmasi sebagai petugas penanganan.`,
              actor: 'Admin RUANG AMAN',
            },
          ],
        };
      })
    );
    showToast(`Penugasan ${handler.name} untuk ${reportId} dikonfirmasi.`);
  };

  const handleUpdateStatus = (
    reportId: string,
    newStatus: CaseStatus,
    adminNote?: string
  ) => {
    const nowIso = new Date().toISOString();
    setReports((prev) =>
      prev.map((rep) => {
        if (rep.id !== reportId) return rep;
        return {
          ...rep,
          status: newStatus,
          adminNote: adminNote?.trim() || rep.adminNote,
          updatedAt: nowIso,
          timeline: [
            ...rep.timeline,
            {
              status: newStatus,
              timestamp: nowIso,
              note:
                adminNote?.trim() ||
                `Status laporan diperbarui menjadi "${newStatus}".`,
              actor: 'Admin RUANG AMAN',
            },
          ],
        };
      })
    );
    showToast(`Status ${reportId} diperbarui ke "${newStatus}".`);
  };

  const handleSendMessage = (
    reportId: string,
    text: string,
    senderRole: 'pelapor' | 'petugas'
  ) => {
    const nowIso = new Date().toISOString();
    setReports((prev) =>
      prev.map((rep) => {
        if (rep.id !== reportId) return rep;
        const handler = rep.assignedHandlerId
          ? HANDLERS.find((h) => h.id === rep.assignedHandlerId)
          : undefined;
        const senderName =
          senderRole === 'pelapor'
            ? rep.reporterLabel
            : handler?.name || 'Petugas RUANG AMAN';
        return {
          ...rep,
          updatedAt: nowIso,
          messages: [
            ...rep.messages,
            {
              id: `msg-${Date.now()}`,
              senderRole,
              senderName,
              text,
              timestamp: nowIso,
            },
          ],
        };
      })
    );
  };

  const handleResetDemoData = () => {
    const fresh = resetReportsToSeed();
    setReports(fresh);
    setSelectedReportId(fresh[0]?.id || '');
    showToast('Data simulasi demo dikembalikan ke kondisi awal.');
  };

  const reporterSidebarLinks: {
    id: AppPage;
    label: string;
    Icon: React.FC<{ className?: string }>;
  }[] = [
    { id: 'home', label: 'Beranda', Icon: Home },
    { id: 'lapor', label: 'Buat Laporan', Icon: FilePlus2 },
    { id: 'petugas', label: 'Pilih Petugas', Icon: UserCheck },
    { id: 'pantau', label: 'Pantau Laporan', Icon: Compass },
    { id: 'komunikasi', label: 'Komunikasi Aman', Icon: MessageSquareHeart },
    { id: 'riwayat', label: 'Riwayat Laporan', Icon: History },
    { id: 'profil', label: 'Profil & Privasi', Icon: UserCircle2 },
  ];

  const adminSidebarLinks: {
    id: AppPage;
    label: string;
    Icon: React.FC<{ className?: string }>;
  }[] = [
    { id: 'admin', label: 'Dashboard Admin', Icon: UserCog },
    { id: 'profil', label: 'Pengaturan & Privasi', Icon: ShieldCheck },
  ];

  const activeLinks =
    role === 'admin' ? adminSidebarLinks : reporterSidebarLinks;

  const mobileBottomNav: {
    id: AppPage;
    label: string;
    Icon: React.FC<{ className?: string }>;
  }[] =
    role === 'admin'
      ? [
          { id: 'admin', label: 'Admin', Icon: UserCog },
          { id: 'pantau', label: 'Pantau', Icon: Compass },
          { id: 'komunikasi', label: 'Pesan', Icon: MessageSquareHeart },
          { id: 'riwayat', label: 'Riwayat', Icon: History },
          { id: 'profil', label: 'Profil', Icon: UserCircle2 },
        ]
      : [
          { id: 'home', label: 'Home', Icon: Home },
          { id: 'lapor', label: 'Laporan', Icon: FilePlus2 },
          { id: 'pantau', label: 'Pantau', Icon: Compass },
          { id: 'riwayat', label: 'Riwayat', Icon: History },
          { id: 'profil', label: 'Profil', Icon: UserCircle2 },
        ];

  return (
    <div className="genz-canvas-bg min-h-screen text-[#20332D] flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-[272px] lg:shrink-0 lg:flex-col lg:justify-between lg:border-r-2 lg:border-[#20332D] lg:bg-white lg:p-5 lg:sticky lg:top-0 lg:h-screen">
        <div>
          <button
            type="button"
            onClick={() => handleNavigate(role === 'admin' ? 'admin' : 'home')}
            className="flex w-full items-center gap-3 text-left cursor-pointer"
          >
            <RuangAmanLogoMark size={40} />
            <div>
              <p className="font-display text-lg font-extrabold tracking-tight text-[#0B6249] whitespace-nowrap">
                RUANG AMAN
              </p>
              <p className="text-[11px] font-semibold text-[#20332D]/65">
                Lembaga Perlindungan Siswa
              </p>
            </div>
          </button>

          {/* Role Mode Toggle inside Sidebar */}
          <div className="mt-5 rounded-2xl border-2 border-[#20332D] bg-[#F5F7F6] p-1.5">
            <p className="px-2 pb-1 text-[11px] font-bold text-[#20332D]/70">
              Mode Simulasi Peran
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => handleRoleSwitch('pelapor')}
                className={`min-h-[36px] rounded-xl px-2.5 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  role === 'pelapor'
                    ? 'border-2 border-[#20332D] bg-[#15966B] text-white'
                    : 'text-[#20332D]/75 hover:bg-white'
                }`}
              >
                Pelapor
              </button>
              <button
                type="button"
                onClick={() => handleRoleSwitch('admin')}
                className={`min-h-[36px] rounded-xl px-2.5 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  role === 'admin'
                    ? 'border-2 border-[#20332D] bg-[#5B4CF5] text-white'
                    : 'text-[#20332D]/75 hover:bg-white'
                }`}
              >
                Admin
              </button>
            </div>
          </div>

          <nav aria-label="Navigasi utama desktop" className="mt-5 space-y-1.5">
            {activeLinks.map((item) => {
              const Icon = item.Icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`flex min-h-[44px] w-full items-center gap-3 rounded-2xl px-3.5 text-sm transition-all whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'border-2 border-[#20332D] bg-[#E9F7F0] font-extrabold text-[#0B6249] shadow-[0_3px_0_#20332D]'
                      : 'border-2 border-transparent font-semibold text-[#20332D]/75 hover:bg-[#F5F7F6] hover:text-[#20332D]'
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? 'text-[#15966B]' : 'text-[#20332D]/55'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-3 border-t-2 border-[#20332D]/10 pt-4">
          {role === 'pelapor' && (
            <button
              type="button"
              onClick={() => handleNavigate('lapor')}
              className="genz-pop-btn flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl bg-[#EF5B5B] px-4 text-xs font-bold text-white hover:bg-[#E04848] whitespace-nowrap cursor-pointer"
            >
              <FilePlus2 className="h-4 w-4" aria-hidden="true" />
              <span>Buat Laporan Baru</span>
            </button>
          )}
          <div className="rounded-2xl border border-[#20332D]/15 bg-[#FEF3C7]/65 p-3 text-[11px] leading-relaxed text-[#684C04]">
            <p className="font-bold text-[#20332D]">Prototipe Simulasi</p>
            <p>Bukan layanan darurat. Data tersimpan lokal di browser.</p>
          </div>
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b-2 border-[#20332D] bg-[#15966B] px-4 text-white lg:hidden">
        <button
          type="button"
          onClick={() => handleNavigate(role === 'admin' ? 'admin' : 'home')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RuangAmanLogoMark size={30} />
          <span className="font-display text-base font-extrabold tracking-tight">
            RUANG AMAN
          </span>
        </button>

        <button
          type="button"
          onClick={() =>
            handleRoleSwitch(role === 'admin' ? 'pelapor' : 'admin')
          }
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border-2 border-[#20332D] bg-[#F5C451] px-3 py-1 text-xs font-bold text-[#20332D] hover:bg-[#EBB83D] whitespace-nowrap shrink-0 cursor-pointer"
        >
          {role === 'admin' ? (
            <>
              <UserCog className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Simulasi Admin</span>
            </>
          ) : (
            <>
              <UserCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Mode Pelapor</span>
            </>
          )}
        </button>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Desktop Top Utility Bar */}
        <div className="hidden lg:flex items-center justify-between border-b-2 border-[#20332D]/12 bg-white/85 backdrop-blur-md px-8 py-3.5">
          <div className="flex items-center gap-2 text-xs text-[#20332D]/70">
            <span className="font-display font-extrabold text-[#0B6249]">
              RUANG AMAN
            </span>
            <span aria-hidden="true">/</span>
            <span className="font-bold text-[#20332D]">
              {activePage === 'home' && 'Beranda Pelapor'}
              {activePage === 'lapor' && 'Formulir Pelaporan'}
              {activePage === 'petugas' && 'Pilih Petugas Pendamping'}
              {activePage === 'pantau' && 'Pantau Laporan'}
              {activePage === 'komunikasi' && 'Komunikasi Aman'}
              {activePage === 'riwayat' && 'Riwayat Laporan'}
              {activePage === 'profil' && 'Profil & Informasi Privasi'}
              {activePage === 'admin' && 'Dashboard Admin Lembaga RUANG AMAN'}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {role === 'admin' ? (
              <span className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#20332D] bg-[#FEF3C7] px-3 py-1.5 text-xs font-bold text-[#684C04]">
                <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Mode Simulasi Admin</span>
              </span>
            ) : (
              <button
                type="button"
                onClick={() => handleNavigate('komunikasi')}
                className="genz-pop-btn inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#E9F7F0] px-3.5 py-1.5 text-xs font-bold text-[#0B6249] hover:bg-[#D9EFE4] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <MessageSquareHeart className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Komunikasi Aman</span>
              </button>
            )}
          </div>
        </div>

        {/* Toast Notification */}
        {toastMessage && (
          <div className="mx-auto mt-4 w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <div
              role="status"
              className="flex items-center gap-2.5 rounded-2xl border-2 border-[#20332D] bg-[#E9F7F0] px-4 py-3 text-xs sm:text-sm font-bold text-[#0B6249] shadow-[0_3px_0_#20332D]"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#15966B]" aria-hidden="true" />
              <span>{toastMessage}</span>
            </div>
          </div>
        )}

        {/* Active Page Content */}
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-5 pb-24 sm:px-6 lg:px-8 lg:py-7 lg:pb-10">
          {activePage === 'home' && (
            <HomePage
              reports={reports}
              profile={profile}
              onNavigate={handleNavigate}
            />
          )}

          {activePage === 'lapor' && (
            <ReportFormPage
              existingReports={reports}
              profile={profile}
              onCreateReport={handleCreateReport}
              onCancel={() => handleNavigate('home')}
            />
          )}

          {activePage === 'petugas' && (
            <ChooseHandlerPage
              reports={reports}
              selectedReportId={selectedReportId}
              onSelectReportId={setSelectedReportId}
              onConfirmPreference={handleConfirmPreferredHandler}
            />
          )}

          {activePage === 'pantau' && (
            <CaseTrackerPage
              reports={reports}
              selectedReportId={selectedReportId}
              onSelectReportId={setSelectedReportId}
              onNavigate={handleNavigate}
            />
          )}

          {activePage === 'komunikasi' && (
            <SafeChatPage
              reports={reports}
              selectedReportId={selectedReportId}
              onSelectReportId={setSelectedReportId}
              onSendMessage={handleSendMessage}
              onNavigate={handleNavigate}
            />
          )}

          {activePage === 'riwayat' && (
            <HistoryPage reports={reports} onNavigate={handleNavigate} />
          )}

          {activePage === 'profil' && (
            <ProfileSafetyPage
              role={role}
              profile={profile}
              onChangeRole={handleRoleSwitch}
              onSaveProfile={setProfile}
            />
          )}

          {activePage === 'admin' && (
            <AdminDashboardPage
              reports={reports}
              selectedReportId={selectedReportId}
              onSelectReportId={setSelectedReportId}
              onAcceptReview={handleAcceptReview}
              onAssignHandler={handleAssignHandler}
              onUpdateStatus={handleUpdateStatus}
              onSendMessage={handleSendMessage}
              onResetDemoData={handleResetDemoData}
            />
          )}
        </main>
      </div>

      {/* Mobile Fixed Bottom Navigation Bar */}
      <nav
        aria-label="Navigasi bawah mobile"
        className="fixed bottom-0 left-0 right-0 z-40 border-t-2 border-[#20332D] bg-white/95 backdrop-blur-md pb-safe lg:hidden"
      >
        <div className="grid h-16 grid-cols-5 items-center">
          {mobileBottomNav.map((item) => {
            const Icon = item.Icon;
            const isActive = activePage === item.id;
            const isReportTab = item.id === 'lapor';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 px-1 transition-colors cursor-pointer ${
                  isActive
                    ? isReportTab
                      ? 'text-[#EF5B5B]'
                      : 'text-[#15966B]'
                    : isReportTab
                      ? 'text-[#EF5B5B]/90'
                      : 'text-[#20332D]/60 hover:text-[#20332D]'
                }`}
              >
                <span
                  className={`flex items-center justify-center rounded-xl px-2.5 py-0.5 ${
                    isActive
                      ? isReportTab
                        ? 'bg-[#FFE4E6]'
                        : 'bg-[#E9F7F0]'
                      : ''
                  }`}
                >
                  <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                </span>
                <span className="text-[11px] font-bold tracking-tight whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
