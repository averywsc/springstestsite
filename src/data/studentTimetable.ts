import { useCallback, useEffect, useState } from 'react';
import { getAucklandTodayIso } from './studentPortal';

export interface TimetableLesson {
  id: string;
  date: string;       // YYYY-MM-DD (Pacific/Auckland)
  startMin: number;   // minutes from midnight (e.g. 540 = 9:00am)
  endMin: number;     // minutes from midnight
  startTime: string;  // e.g. "9:00 am"
  endTime: string;    // e.g. "10:30 am"
  subject: string;    // e.g. "12MED (3)"
  room: string;       // e.g. "TKRNGA1"
  teacher: string;    // e.g. "LL"
}

export interface StoredTimetable {
  sourceUrl: string;
  label: string;
  updatedAt: string;
  isDemo?: boolean;
  lessons: TimetableLesson[];
}

const STORAGE_KEY = 'wsc_student_timetable_v1';
const EVENT_NAME = 'wsc-student-timetable-change';

function formatMinToTime(mins: number): string {
  const h24 = Math.floor(mins / 60);
  const m = mins % 60;
  const suffix = h24 >= 12 ? 'pm' : 'am';
  const h12 = h24 % 12 || 12;
  return `${h12}:${String(m).padStart(2, '0')} ${suffix}`;
}

function unescapeIcs(s = ''): string {
  return s
    .replace(/\\n/gi, ' ')
    .replace(/\\,/g, ',')
    .replace(/\\;/g, ';')
    .replace(/\\\\/g, '\\')
    .trim();
}

function parseKamarDateTime(raw: string): { date: string; minutes: number } | null {
  const val = raw.trim();
  // Local Pacific/Auckland timestamp: YYYYMMDDTHHMMSS
  if (/^\d{8}T\d{6}$/.test(val)) {
    const date = `${val.slice(0, 4)}-${val.slice(4, 6)}-${val.slice(6, 8)}`;
    const hh = Number(val.slice(9, 11));
    const mm = Number(val.slice(11, 13));
    return { date, minutes: hh * 60 + mm };
  }
  // UTC timestamp: YYYYMMDDTHHMMSSZ -> convert to Pacific/Auckland
  if (/^\d{8}T\d{6}Z$/.test(val)) {
    const dt = new Date(
      `${val.slice(0, 4)}-${val.slice(4, 6)}-${val.slice(6, 8)}T${val.slice(9, 11)}:${val.slice(11, 13)}:${val.slice(13, 15)}Z`
    );
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Pacific/Auckland',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(dt);
    const get = (t: string) => parts.find((p) => p.type === t)?.value || '00';
    return {
      date: `${get('year')}-${get('month')}-${get('day')}`,
      minutes: Number(get('hour')) * 60 + Number(get('minute')),
    };
  }
  return null;
}

/**
 * Parses a KAMAR / School.kiwi `.ics` calendar file completely client-side.
 * Zero data ever leaves the student's browser.
 */
export function parseSchoolKiwiIcs(rawIcs: string): TimetableLesson[] {
  const unfolded = rawIcs.replace(/\r\n[ \t]/g, '').replace(/\n[ \t]/g, '');
  const blocks = unfolded.split('BEGIN:VEVENT').slice(1);
  const lessons: TimetableLesson[] = [];
  const seen = new Set<string>();

  for (const block of blocks) {
    const endIdx = block.indexOf('END:VEVENT');
    const body = endIdx >= 0 ? block.slice(0, endIdx) : block;
    const lines = body.split(/\r?\n/);

    let uid = '';
    let summary = '';
    let location = '';
    let description = '';
    let dtStart: { date: string; minutes: number } | null = null;
    let dtEnd: { date: string; minutes: number } | null = null;

    for (const line of lines) {
      if (!line.trim()) continue;
      const colonIdx = line.indexOf(':');
      if (colonIdx === -1) continue;
      const propPart = line.slice(0, colonIdx);
      const val = line.slice(colonIdx + 1);
      const propName = propPart.split(';')[0].toUpperCase();

      if (propName === 'UID') uid = val.trim();
      else if (propName === 'SUMMARY') summary = unescapeIcs(val);
      else if (propName === 'LOCATION') location = unescapeIcs(val);
      else if (propName === 'DESCRIPTION') description = unescapeIcs(val);
      else if (propName === 'DTSTART') dtStart = parseKamarDateTime(val);
      else if (propName === 'DTEND') dtEnd = parseKamarDateTime(val);
    }

    if (!summary || !dtStart) continue;
    const endMin = dtEnd && dtEnd.date === dtStart.date ? dtEnd.minutes : dtStart.minutes + 60;
    const key = `${dtStart.date}|${dtStart.minutes}|${summary}`;
    if (seen.has(key)) continue;
    seen.add(key);

    lessons.push({
      id: uid || key,
      date: dtStart.date,
      startMin: dtStart.minutes,
      endMin,
      startTime: formatMinToTime(dtStart.minutes),
      endTime: formatMinToTime(endMin),
      subject: summary,
      room: location,
      teacher: description,
    });
  }

  lessons.sort((a, b) =>
    a.date !== b.date ? a.date.localeCompare(b.date) : a.startMin - b.startMin
  );
  return lessons;
}

/** Returns current Pacific/Auckland date ISO and minutes since midnight */
export function getAucklandNow(): { date: string; minutes: number } {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Pacific/Auckland',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value || '00';
  const h = Number(get('hour')) % 24;
  const m = Number(get('minute'));
  return {
    date: `${get('year')}-${get('month')}-${get('day')}`,
    minutes: h * 60 + m,
  };
}

export interface NextClassStatus {
  kind: 'now' | 'next-today' | 'next-upcoming' | 'none';
  lesson?: TimetableLesson;
  minutesAway?: number;
}

export function getNextClassStatus(lessons: TimetableLesson[]): NextClassStatus {
  if (!lessons.length) return { kind: 'none' };
  const now = getAucklandNow();

  // 1. Currently in class?
  const current = lessons.find(
    (l) => l.date === now.date && l.startMin <= now.minutes && l.endMin > now.minutes
  );
  if (current) {
    return { kind: 'now', lesson: current, minutesAway: current.endMin - now.minutes };
  }

  // 2. Next class later today?
  const laterToday = lessons.find((l) => l.date === now.date && l.startMin > now.minutes);
  if (laterToday) {
    return {
      kind: 'next-today',
      lesson: laterToday,
      minutesAway: laterToday.startMin - now.minutes,
    };
  }

  // 3. Next upcoming class on a future day?
  const future = lessons.find((l) => l.date > now.date);
  if (future) {
    return { kind: 'next-upcoming', lesson: future };
  }

  return { kind: 'none' };
}

/** Generates a realistic sample WSCW timetable around today's week for demoing */
export function buildSampleTimetable(): StoredTimetable {
  const today = getAucklandTodayIso();
  const [y, m, d] = today.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  const dayOfWeek = (dt.getUTCDay() + 6) % 7; // Mon=0..Sun=6
  const monday = new Date(dt);
  monday.setUTCDate(dt.getUTCDate() - dayOfWeek);

  const template: Array<Array<{ s: number; e: number; sub: string; room: string; t: string }>> = [
    // Mon
    [
      { s: 540, e: 630, sub: '12ENG (1)', room: 'Kotare 2', t: 'SM' },
      { s: 660, e: 750, sub: '12MAT (2)', room: 'Kea 1', t: 'JD' },
      { s: 785, e: 875, sub: '12DGT (4)', room: 'Tui 3', t: 'AK' },
      { s: 880, e: 930, sub: '12MED (3)', room: 'Tkrnga 1', t: 'LL' },
    ],
    // Tue
    [
      { s: 540, e: 630, sub: '12ART (5)', room: 'Art 2', t: 'RC' },
      { s: 660, e: 750, sub: '12ENG (1)', room: 'Kotare 2', t: 'SM' },
      { s: 785, e: 875, sub: '12MAT (2)', room: 'Kea 1', t: 'JD' },
      { s: 880, e: 930, sub: 'Whānau Time', room: 'Atea 4', t: 'MB' },
    ],
    // Wed (Late start)
    [
      { s: 575, e: 655, sub: '12MED (3)', room: 'Tkrnga 1', t: 'LL' },
      { s: 685, e: 765, sub: '12DGT (4)', room: 'Tui 3', t: 'AK' },
      { s: 800, e: 885, sub: '12ART (5)', room: 'Art 2', t: 'RC' },
    ],
    // Thu
    [
      { s: 540, e: 630, sub: '12MAT (2)', room: 'Kea 1', t: 'JD' },
      { s: 660, e: 750, sub: '12MED (3)', room: 'Tkrnga 1', t: 'LL' },
      { s: 785, e: 875, sub: '12ENG (1)', room: 'Kotare 2', t: 'SM' },
      { s: 880, e: 930, sub: '12DGT (4)', room: 'Tui 3', t: 'AK' },
    ],
    // Fri
    [
      { s: 540, e: 630, sub: '12DGT (4)', room: 'Tui 3', t: 'AK' },
      { s: 660, e: 750, sub: '12ART (5)', room: 'Art 2', t: 'RC' },
      { s: 785, e: 875, sub: '12MED (3)', room: 'Tkrnga 1', t: 'LL' },
      { s: 880, e: 930, sub: '12ENG (1)', room: 'Kotare 2', t: 'SM' },
    ],
  ];

  const lessons: TimetableLesson[] = [];
  for (let weekOffset = 0; weekOffset < 2; weekOffset++) {
    for (let dayIdx = 0; dayIdx < 5; dayIdx++) {
      const cur = new Date(monday);
      cur.setUTCDate(monday.getUTCDate() + weekOffset * 7 + dayIdx);
      const iso = cur.toISOString().slice(0, 10);
      for (const slot of template[dayIdx]) {
        lessons.push({
          id: `demo-${iso}-${slot.s}`,
          date: iso,
          startMin: slot.s,
          endMin: slot.e,
          startTime: formatMinToTime(slot.s),
          endTime: formatMinToTime(slot.e),
          subject: slot.sub,
          room: slot.room,
          teacher: slot.t,
        });
      }
    }
  }

  return {
    sourceUrl: '',
    label: 'Sample Year 12 Timetable',
    updatedAt: new Date().toISOString(),
    isDemo: true,
    lessons,
  };
}

function readStored(): StoredTimetable | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredTimetable;
    if (!parsed || !Array.isArray(parsed.lessons)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeStored(data: StoredTimetable | null) {
  try {
    if (!data) localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage limits
  }
  window.dispatchEvent(new Event(EVENT_NAME));
}

export function useStudentTimetable() {
  const [timetable, setTimetable] = useState<StoredTimetable | null>(() => readStored());

  useEffect(() => {
    const sync = () => setTimetable(readStored());
    window.addEventListener(EVENT_NAME, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(EVENT_NAME, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const saveFromIcsText = useCallback((rawIcs: string, sourceUrl = '', label = 'My School.kiwi Timetable') => {
    const lessons = parseSchoolKiwiIcs(rawIcs);
    if (lessons.length === 0) {
      return { ok: false as const, error: 'No classes found in that .ics file.' };
    }
    const stored: StoredTimetable = {
      sourceUrl,
      label,
      updatedAt: new Date().toISOString(),
      isDemo: false,
      lessons,
    };
    setTimetable(stored);
    writeStored(stored);
    return { ok: true as const, count: lessons.length };
  }, []);

  const loadDemo = useCallback(() => {
    const demo = buildSampleTimetable();
    setTimetable(demo);
    writeStored(demo);
  }, []);

  const clearTimetable = useCallback(() => {
    setTimetable(null);
    writeStored(null);
  }, []);

  return { timetable, saveFromIcsText, loadDemo, clearTimetable };
}
