import React from 'react';
import { AlertTriangle, Info, PhoneCall, ShieldAlert } from 'lucide-react';

interface SafetyNoticeProps {
  variant?: 'emergency' | 'prototype';
  compact?: boolean;
}

export const SafetyNotice: React.FC<SafetyNoticeProps> = ({
  variant = 'prototype',
  compact = false,
}) => {
  if (variant === 'emergency') {
    return (
      <div className="rounded-[20px] border-2 border-[#20332D] bg-[#FFE4E6] p-4 sm:p-5 text-[#20332D]">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border-2 border-[#20332D] bg-[#EF5B5B] text-white">
            <ShieldAlert className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-sm font-extrabold text-[#9B1C1C] sm:text-base">
              Butuh Bantuan Darurat atau Mengalami Ancaman Langsung?
            </h3>
            <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#20332D]/85">
              Prototipe ini <strong>bukan layanan darurat</strong> dan belum bisa menangani
              kasus nyata. Jika ada ancaman keselamatan langsung, segera minta bantuan orang
              dewasa tepercaya (orang tua/wali, guru BK) atau hubungi layanan resmi:
            </p>
            {!compact && (
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div className="flex items-center gap-2.5 rounded-2xl border-2 border-[#20332D] bg-white px-3.5 py-2.5 text-xs">
                  <PhoneCall className="h-4 w-4 text-[#EF5B5B] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-[#20332D]">SAPA 129 (KemenPPPA)</p>
                    <p className="text-[#20332D]/70 tabular-nums">
                      Telepon 129 · Perlindungan Anak
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 rounded-2xl border-2 border-[#20332D] bg-white px-3.5 py-2.5 text-xs">
                  <AlertTriangle className="h-4 w-4 text-[#EF5B5B] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-[#20332D]">Panggilan Darurat Nasional</p>
                    <p className="text-[#20332D]/70 tabular-nums">
                      Telepon 112 atau Kepolisian 110
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[20px] border-2 border-[#20332D] bg-[#FEF3C7] p-4 sm:p-5 text-[#20332D]">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl border-2 border-[#20332D] bg-[#F5C451] text-[#20332D]">
          <Info className="h-4 w-4" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1 text-xs sm:text-sm leading-relaxed text-[#20332D]/85">
          <p className="font-display font-extrabold text-[#684C04]">
            Informasi Prototipe Simulasi RUANG AMAN
          </p>
          <p className="mt-0.5">
            Semua laporan, identitas, dan pesan di sini hanyalah simulasi yang tersimpan
            lokal di browser (<span className="font-mono-tabular">localStorage</span>).
            Prototipe ini belum bisa dipakai untuk kasus nyata maupun menjamin kerahasiaan
            data.
          </p>
        </div>
      </div>
    </div>
  );
};
