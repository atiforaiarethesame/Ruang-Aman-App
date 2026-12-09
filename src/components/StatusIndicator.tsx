import React from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Eye,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { CaseStatus } from '../types/ruangAman';

interface StatusIndicatorProps {
  status: CaseStatus;
  compact?: boolean;
}

export function getStatusVisual(status: CaseStatus) {
  switch (status) {
    case 'Laporan diterima':
      return {
        tone: 'waiting',
        containerClass: 'bg-[#F5C451]/20 text-[#684C04] border border-[#F5C451]/60',
        dotColor: '#D99B16',
        Icon: Clock,
        shortLabel: 'Menunggu Tinjauan',
      };
    case 'Sedang ditinjau admin':
      return {
        tone: 'waiting',
        containerClass: 'bg-[#F5C451]/20 text-[#684C04] border border-[#F5C451]/60',
        dotColor: '#D99B16',
        Icon: Eye,
        shortLabel: 'Sedang Ditinjau',
      };
    case 'Petugas telah ditugaskan':
      return {
        tone: 'process',
        containerClass: 'bg-[#E6F4FA] text-[#0E5A7A] border border-[#BAE0F0]',
        dotColor: '#0E7490',
        Icon: UserCheck,
        shortLabel: 'Petugas Ditugaskan',
      };
    case 'Proses penanganan berlangsung':
      return {
        tone: 'process',
        containerClass: 'bg-[#E9F7F0] text-[#0B6249] border border-[#15966B]/30',
        dotColor: '#15966B',
        Icon: ShieldCheck,
        shortLabel: 'Dalam Penanganan',
      };
    case 'Evaluasi dan tindak lanjut':
      return {
        tone: 'process',
        containerClass: 'bg-[#E9F7F0] text-[#0B6249] border border-[#15966B]/30',
        dotColor: '#0B6249',
        Icon: ClipboardCheck,
        shortLabel: 'Evaluasi Lanjut',
      };
    case 'Laporan selesai':
      return {
        tone: 'done',
        containerClass: 'bg-[#15966B] text-white border border-[#15966B]',
        dotColor: '#15966B',
        Icon: CheckCircle2,
        shortLabel: 'Selesai',
      };
  }
}

export const StatusIndicator: React.FC<StatusIndicatorProps> = ({
  status,
  compact = false,
}) => {
  const visual = getStatusVisual(status);
  const Icon = visual.Icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 ${visual.containerClass}`}
    >
      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{compact ? visual.shortLabel : status}</span>
    </span>
  );
};
