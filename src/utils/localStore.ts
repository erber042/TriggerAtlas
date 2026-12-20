export interface BookmarkRecord {
  pointId: string;
  note: string;
  createdAtMs: number;
}

export interface PainLogRecord {
  id: string;
  regionId: string;
  pointId: string;
  muscleName: string;
  painBefore: number;
  painAfter: number;
  durationSeconds: number;
  side: 'left' | 'right' | 'bilateral';
  notes: string;
  createdAtMs: number;
}

const LS_BOOKMARKS = 'triggeratlas_bookmarks_v2';
const LS_LOGS = 'triggeratlas_painlogs_v2';
const LS_GENDER = 'triggeratlas_gender_v2';

export function loadLocalBookmarks(): BookmarkRecord[] {
  try {
    const raw = localStorage.getItem(LS_BOOKMARKS);
    return raw ? (JSON.parse(raw) as BookmarkRecord[]) : [];
  } catch {
    return [];
  }
}

export function saveLocalBookmarks(records: BookmarkRecord[]): void {
  try {
    localStorage.setItem(LS_BOOKMARKS, JSON.stringify(records));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

export function loadLocalPainLogs(): PainLogRecord[] {
  try {
    const raw = localStorage.getItem(LS_LOGS);
    return raw ? (JSON.parse(raw) as PainLogRecord[]) : [];
  } catch {
    return [];
  }
}

export function saveLocalPainLogs(records: PainLogRecord[]): void {
  try {
    localStorage.setItem(LS_LOGS, JSON.stringify(records));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

export function loadPreferredGender(): 'male' | 'female' {
  try {
    const v = localStorage.getItem(LS_GENDER);
    return v === 'female' ? 'female' : 'male';
  } catch {
    return 'male';
  }
}

export function savePreferredGender(gender: 'male' | 'female'): void {
  try {
    localStorage.setItem(LS_GENDER, gender);
  } catch {
    // Ignore storage quota errors
  }
}
