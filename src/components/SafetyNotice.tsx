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
      <div className="rounded-[16px] border border-[#EF5B5B]/30 bg-[#FEF2F2] p-4 text-[#20332D]">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EF5B5B]/15 text-[#C53030]">
            <ShieldAlert className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-bold text-[#9B2C2C]">
              Butuh Bantuan Darurat atau Mengalami Ancaman Langsung?
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-[#20332D]/85">
              Layanan prototipe ini <strong>bukan layanan darurat</strong> dan belum dapat
              menangani kasus nyata. Jika kamu atau temanmu berada dalam bahaya fisik langsung,
              segera cari perlindungan orang dewasa tepercaya (orang tua/wali, guru BK, wali kelas)
              atau hubungi layanan resmi berikut:
            </p>
            {!compact && (
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                <div className="flex items-center gap-2 rounded-xl border border-[#EF5B5B]/20 bg-white px-3 py-2 text-xs">
                  <PhoneCall className="h-4 w-4 text-[#EF5B5B] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#20332D]">SAPA 129 (KemenPPPA)</p>
                    <p className="text-[#20332D]/70 tabular-nums">Telepon 129 · Layanan Perlindungan Anak</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-[#EF5B5B]/20 bg-white px-3 py-2 text-xs">
                  <AlertTriangle className="h-4 w-4 text-[#EF5B5B] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#20332D]">Panggilan Darurat Nasional</p>
                    <p className="text-[#20332D]/70 tabular-nums">Telepon 112 atau Kepolisian 110</p>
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
    <div className="rounded-[16px] border border-[#F5C451]/60 bg-[#FEF9E7] p-4 text-[#20332D]">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F5C451]/35 text-[#684C04]">
          <Info className="h-4 w-4" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1 text-sm leading-relaxed text-[#20332D]/85">
          <p className="font-semibold text-[#684C04]">
            Informasi Prototipe Simulasi RUANG AMAN
          </p>
          <p className="mt-0.5 text-xs sm:text-sm">
            Seluruh data, identitas, dan percakapan di aplikasi ini adalah simulasi yang disimpan
            lokal di peramban (<span className="font-mono-tabular">localStorage</span>). Aplikasi
            ini belum terhubung ke layanan penanganan sungguhan dan tidak menjamin kerahasiaan data
            untuk kasus nyata.
          </p>
        </div>
      </div>
    </div>
  );
};
