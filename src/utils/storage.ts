import { INITIAL_REPORTER_PROFILE, INITIAL_REPORTS } from '../data/seedData';
import { CaseReport, ReporterProfile, UserRole } from '../types/ruangAman';

const STORAGE_KEYS = {
  REPORTS: 'ruang_aman_reports_v1',
  ROLE: 'ruang_aman_role_v1',
  PROFILE: 'ruang_aman_profile_v1',
};

export function loadReports(): CaseReport[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.REPORTS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(INITIAL_REPORTS));
      return INITIAL_REPORTS;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return INITIAL_REPORTS;
    }
    return parsed;
  } catch {
    return INITIAL_REPORTS;
  }
}

export function saveReports(reports: CaseReport[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(reports));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

export function resetReportsToSeed(): CaseReport[] {
  const cloned = JSON.parse(JSON.stringify(INITIAL_REPORTS)) as CaseReport[];
  saveReports(cloned);
  return cloned;
}

export function loadRole(): UserRole {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ROLE);
    return raw === 'admin' ? 'admin' : 'pelapor';
  } catch {
    return 'pelapor';
  }
}

export function saveRole(role: UserRole): void {
  try {
    localStorage.setItem(STORAGE_KEYS.ROLE, role);
  } catch {
    // Ignore storage errors
  }
}

export function loadProfile(): ReporterProfile {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PROFILE);
    if (!raw) return INITIAL_REPORTER_PROFILE;
    return { ...INITIAL_REPORTER_PROFILE, ...JSON.parse(raw) };
  } catch {
    return INITIAL_REPORTER_PROFILE;
  }
}

export function saveProfile(profile: ReporterProfile): void {
  try {
    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
  } catch {
    // Ignore storage errors
  }
}

export function generateNextReportId(existingReports: CaseReport[]): string {
  const year = 2026;
  const maxNum = existingReports.reduce((acc, item) => {
    const match = item.id.match(/^RA-\d{4}-(\d+)$/);
    if (!match) return acc;
    const num = parseInt(match[1], 10);
    return num > acc ? num : acc;
  }, 0);
  const next = String(maxNum + 1).padStart(3, '0');
  return `RA-${year}-${next}`;
}

export function formatIndonesianDate(isoOrDate: string): string {
  if (!isoOrDate) return '-';
  const date = new Date(isoOrDate.length === 10 ? `${isoOrDate}T00:00:00` : isoOrDate);
  if (Number.isNaN(date.getTime())) return isoOrDate;
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function formatIndonesianDateTime(iso: string): string {
  if (!iso) return '-';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function formatShortTime(iso: string): string {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}
