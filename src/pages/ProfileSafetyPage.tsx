import React, { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  Lock,
  ShieldCheck,
  UserCircle2,
  UserCog,
} from 'lucide-react';
import { SafetyNotice } from '../components/SafetyNotice';
import {
  IdentityMode,
  ReporterProfile,
  SchoolLevel,
  UserRole,
} from '../types/ruangAman';

interface ProfileSafetyPageProps {
  role: UserRole;
  profile: ReporterProfile;
  onChangeRole: (role: UserRole) => void;
  onSaveProfile: (profile: ReporterProfile) => void;
}

export const ProfileSafetyPage: React.FC<ProfileSafetyPageProps> = ({
  role,
  profile,
  onChangeRole,
  onSaveProfile,
}) => {
  const [displayName, setDisplayName] = useState(profile.displayName);
  const [schoolLevel, setSchoolLevel] = useState<SchoolLevel>(profile.schoolLevel);
  const [defaultIdentityMode, setDefaultIdentityMode] = useState<IdentityMode>(
    profile.defaultIdentityMode
  );
  const [savedToast, setSavedToast] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile({
      displayName: displayName.trim() || 'Siswa Simulasi',
      schoolLevel,
      defaultIdentityMode,
    });
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2500);
  };

  return (
    <div className="space-y-5">
      {/* Demo Role Switcher Card */}
      <section className="rounded-[24px] border-2 border-[#20332D] bg-white p-5 sm:p-6">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#20332D]">
            Profil & Pengaturan Mode Simulasi
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[#20332D]/75">
            Berpindah antara tampilan Pelapor dan tampilan Admin Lembaga RUANG AMAN
            untuk mencoba seluruh alur aplikasi.
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => onChangeRole('pelapor')}
            className={`flex items-start gap-3.5 rounded-[18px] border-2 p-4 text-left transition-all cursor-pointer ${
              role === 'pelapor'
                ? 'border-[#20332D] bg-[#E9F7F0] shadow-[0_4px_0_#20332D]'
                : 'border-[#20332D]/20 bg-white hover:bg-[#F5F7F6]'
            }`}
          >
            <span
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-2 border-[#20332D] ${
                role === 'pelapor'
                  ? 'bg-[#15966B] text-white'
                  : 'bg-[#F5F7F6] text-[#20332D]/60'
              }`}
            >
              <UserCircle2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-sm font-extrabold text-[#20332D]">
                Mode Pelapor
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#20332D]/75">
                Untuk siswa SMP, siswa SMA, guru, atau warga sekolah yang membuat dan
                memantau laporan bullying.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onChangeRole('admin')}
            className={`flex items-start gap-3.5 rounded-[18px] border-2 p-4 text-left transition-all cursor-pointer ${
              role === 'admin'
                ? 'border-[#20332D] bg-[#EDE9FE] shadow-[0_4px_0_#20332D]'
                : 'border-[#20332D]/20 bg-white hover:bg-[#F5F7F6]'
            }`}
          >
            <span
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-2 border-[#20332D] ${
                role === 'admin'
                  ? 'bg-[#5B4CF5] text-white'
                  : 'bg-[#F5F7F6] text-[#20332D]/60'
              }`}
            >
              <UserCog className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-sm font-extrabold text-[#20332D]">
                Mode Admin / Petugas RUANG AMAN (Simulasi)
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#20332D]/75">
                Untuk pengelola lembaga independen RUANG AMAN dalam meninjau laporan,
                menugaskan petugas, dan membalas pesan.
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* Reporter Profile Settings */}
      <section className="rounded-[24px] border-2 border-[#20332D] bg-white p-5 sm:p-6">
        <h2 className="font-display text-lg font-extrabold text-[#20332D]">
          Preferensi Profil Pelapor (Simulasi)
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-[#20332D]/70">
          Gunakan nama atau peran simulasi saja, tanpa memasukkan identitas pribadi nyata.
        </p>

        <form onSubmit={handleSave} className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label
              htmlFor="profile-name"
              className="block text-xs font-bold text-[#20332D]/85"
            >
              Nama Tampilan Simulasi
            </label>
            <input
              id="profile-name"
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border-2 border-[#20332D]/20 bg-[#F5F7F6] px-3 text-sm font-medium text-[#20332D] focus:border-[#20332D] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="profile-level"
              className="block text-xs font-bold text-[#20332D]/85"
            >
              Jenjang / Peran
            </label>
            <select
              id="profile-level"
              value={schoolLevel}
              onChange={(e) => setSchoolLevel(e.target.value as SchoolLevel)}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border-2 border-[#20332D]/20 bg-[#F5F7F6] px-3 text-sm font-medium text-[#20332D] focus:border-[#20332D] focus:bg-white focus:outline-none"
            >
              <option value="SMP">Siswa SMP</option>
              <option value="SMA">Siswa SMA</option>
              <option value="Pendidik / Warga Sekolah">
                Guru / Tenaga Kependidikan / Warga Sekolah
              </option>
            </select>
          </div>

          <div>
            <label
              htmlFor="profile-identity"
              className="block text-xs font-bold text-[#20332D]/85"
            >
              Mode Identitas Bawaan
            </label>
            <select
              id="profile-identity"
              value={defaultIdentityMode}
              onChange={(e) =>
                setDefaultIdentityMode(e.target.value as IdentityMode)
              }
              className="mt-1.5 min-h-[44px] w-full rounded-xl border-2 border-[#20332D]/20 bg-[#F5F7F6] px-3 text-sm font-medium text-[#20332D] focus:border-[#20332D] focus:bg-white focus:outline-none"
            >
              <option value="samaran">Identitas Samaran (Prototipe)</option>
              <option value="terbuka">Tampilkan ke Petugas</option>
            </select>
          </div>

          <div className="flex items-center gap-3 sm:col-span-3">
            <button
              type="submit"
              className="genz-pop-btn inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#15966B] px-5 py-2 text-xs font-bold text-white hover:bg-[#0B6249] cursor-pointer"
            >
              Simpan Preferensi
            </button>
            {savedToast && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#15966B]">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Tersimpan di browser
              </span>
            )}
          </div>
        </form>
      </section>

      {/* Privacy & Governance Details */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-[24px] border-2 border-[#20332D] bg-white p-5 space-y-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#20332D] bg-[#E9F7F0] text-[#0B6249]">
              <Lock className="h-4 w-4" aria-hidden="true" />
            </span>
            <h2 className="font-display text-base font-extrabold text-[#20332D]">
              Prinsip Privasi & Perlindungan Siswa
            </h2>
          </div>
          <ul className="space-y-2.5 text-xs sm:text-sm leading-relaxed text-[#20332D]/80">
            <li className="flex items-start gap-2">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-[#15966B]"
                aria-hidden="true"
              />
              <span>
                Identitas korban maupun terlapor tidak pernah ditampilkan secara publik.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Building2
                className="mt-0.5 h-4 w-4 shrink-0 text-[#15966B]"
                aria-hidden="true"
              />
              <span>
                Penanganan dilakukan oleh lembaga independen RUANG AMAN, terpisah dari
                struktur sekolah, sehingga pelapor memiliki ruang aman yang objektif.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Lock
                className="mt-0.5 h-4 w-4 shrink-0 text-[#15966B]"
                aria-hidden="true"
              />
              <span>
                Prototipe ini tidak terhubung ke server atau database eksternal, dan
                belum dapat digunakan untuk pelaporan kasus nyata maupun jaminan
                kerahasiaan hukum.
              </span>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <SafetyNotice variant="emergency" />
          <SafetyNotice variant="prototype" />
        </div>
      </section>
    </div>
  );
};
