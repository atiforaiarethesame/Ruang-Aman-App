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
        containerClass: 'bg-[#FEF3C7] text-[#684C04] border-2 border-[#20332D]/85',
        barColor: '#F5C451',
        Icon: Clock,
        shortLabel: 'Menunggu',
      };
    case 'Sedang ditinjau admin':
      return {
        tone: 'waiting',
        containerClass: 'bg-[#FEF3C7] text-[#684C04] border-2 border-[#20332D]/85',
        barColor: '#F5C451',
        Icon: Eye,
        shortLabel: 'Ditinjau',
      };
    case 'Petugas telah ditugaskan':
      return {
        tone: 'process',
        containerClass: 'bg-[#E0F2FE] text-[#0C4A6E] border-2 border-[#20332D]/85',
        barColor: '#38BDF8',
        Icon: UserCheck,
        shortLabel: 'Petugas Siap',
      };
    case 'Proses penanganan berlangsung':
      return {
        tone: 'process',
        containerClass: 'bg-[#EDE9FE] text-[#4C1D95] border-2 border-[#20332D]/85',
        barColor: '#6D5DF6',
        Icon: ShieldCheck,
        shortLabel: 'Penanganan',
      };
    case 'Evaluasi dan tindak lanjut':
      return {
        tone: 'process',
        containerClass: 'bg-[#E9F7F0] text-[#0B6249] border-2 border-[#20332D]/85',
        barColor: '#15966B',
        Icon: ClipboardCheck,
        shortLabel: 'Evaluasi',
      };
    case 'Laporan selesai':
      return {
        tone: 'done',
        containerClass: 'bg-[#15966B] text-white border-2 border-[#20332D]',
        barColor: '#15966B',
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
      className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1 text-xs font-bold whitespace-nowrap shrink-0 ${visual.containerClass}`}
    >
      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{compact ? visual.shortLabel : status}</span>
    </span>
  );
};
