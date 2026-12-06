/**
 * Fetches and parses the official Western Springs College – Ngā Puna o Waiōrea
 * public "School Wide Events" Google Calendar ICS feed into src/data/schoolWideEvents.json.
 *
 * Calendar ID: wsc.school.nz_grmqell6mreu1h66cbugf7j0j4@group.calendar.google.com
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_PATH = path.resolve(__dirname, '../src/data/schoolWideEvents.json');

export const SCHOOL_CALENDAR_ID =
  'wsc.school.nz_grmqell6mreu1h66cbugf7j0j4@group.calendar.google.com';
export const SCHOOL_CALENDAR_ICS_URL =
  'https://calendar.google.com/calendar/ical/wsc.school.nz_grmqell6mreu1h66cbugf7j0j4%40group.calendar.google.com/public/basic.ics';

function unfoldIcs(raw) {
  return raw.replace(/\r\n[ \t]/g, '').replace(/\n[ \t]/g, '');
}

function unescapeIcsText(val = '') {
  return val
    .replace(/\\n/gi, '\n')
    .replace(/\\,/g, ',')
    .replace(/\\;/g, ';')
    .replace(/\\\\/g, '\\')
    .trim();
}

function formatDateInAuckland(date) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Pacific/Auckland',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const y = parts.find((p) => p.type === 'year')?.value;
  const m = parts.find((p) => p.type === 'month')?.value;
  const d = parts.find((p) => p.type === 'day')?.value;
  return `${y}-${m}-${d}`;
}

function formatTimeInAuckland(date) {
  return new Intl.DateTimeFormat('en-NZ', {
    timeZone: 'Pacific/Auckland',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
    .format(date)
    .toLowerCase();
}

function subtractOneDay(isoDate) {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  dt.setUTCDate(dt.getUTCDate() - 1);
  return dt.toISOString().slice(0, 10);
}

function parseIcsDate(rawVal, propParams) {
  const val = rawVal.trim();
  // Pure DATE (YYYYMMDD) -> all-day event
  if (/^\d{8}$/.test(val) || propParams.includes('VALUE=DATE')) {
    const iso = `${val.slice(0, 4)}-${val.slice(4, 6)}-${val.slice(6, 8)}`;
    return { date: iso, time: null, allDay: true };
  }
  // UTC timestamp (YYYYMMDDTHHMMSSZ)
  if (/^\d{8}T\d{6}Z$/.test(val)) {
    const dt = new Date(
      `${val.slice(0, 4)}-${val.slice(4, 6)}-${val.slice(6, 8)}T${val.slice(9, 11)}:${val.slice(11, 13)}:${val.slice(13, 15)}Z`
    );
    return {
      date: formatDateInAuckland(dt),
      time: formatTimeInAuckland(dt),
      allDay: false,
    };
  }
  // Local/TZID timestamp (YYYYMMDDTHHMMSS) — already in Pacific/Auckland
  if (/^\d{8}T\d{6}$/.test(val)) {
    const iso = `${val.slice(0, 4)}-${val.slice(4, 6)}-${val.slice(6, 8)}`;
    const hh = Number(val.slice(9, 11));
    const mm = val.slice(11, 13);
    const suffix = hh >= 12 ? 'pm' : 'am';
    const h12 = hh % 12 || 12;
    return {
      date: iso,
      time: `${h12}:${mm} ${suffix}`,
      allDay: false,
    };
  }
  return null;
}

function categorizeEvent(summary, description = '') {
  const hay = `${summary} ${description}`.toLowerCase();
  if (/(nzqa|ncea|exam|caa|lit|num|assessment|derived|study|scholarship|course selection)/.test(hay)) {
    return 'Exams & NCEA';
  }
  if (/(sport|athletic|swim|rugby|netball|football|hockey|cricket|basketball|volleyball|ki-o-rahi|tournament|beach day|cross country|tag)/.test(hay)) {
    return 'Sport & Active';
  }
  if (/(art|music|dance|drama|tapac|showcase|concert|exhibition|theatre|production|polyfest|kapa haka|choir|band|film)/.test(hay)) {
    return 'Arts & Culture';
  }
  if (/(camp|house|atea|ātea|kapura|kāpura|moana|oranga|whenua|tuakana|powhiri|pōwhiri|prizegiving|manaakitanga|ball|assembly|mufti)/.test(hay)) {
    return 'School Life';
  }
  if (/(board|hui|whanau|whānau|parent|report|teacher only|tod|term \d|public holiday|labour day|anzac|king's birthday|matariki|easter|open day|orientation)/.test(hay)) {
    return 'Key Dates';
  }
  return 'General';
}

function parseIcsEvents(icsRaw) {
  const unfolded = unfoldIcs(icsRaw);
  const blocks = unfolded.split('BEGIN:VEVENT').slice(1);
  const events = [];
  const seen = new Set();

  for (const block of blocks) {
    const endIdx = block.indexOf('END:VEVENT');
    const body = endIdx >= 0 ? block.slice(0, endIdx) : block;
    const lines = body.split(/\r?\n/);

    let uid = '';
    let summary = '';
    let description = '';
    let location = '';
    let status = '';
    let dtStart = null;
    let dtEnd = null;

    for (const line of lines) {
      if (!line.trim()) continue;
      const colonIdx = line.indexOf(':');
      if (colonIdx === -1) continue;
      const propPart = line.slice(0, colonIdx);
      const val = line.slice(colonIdx + 1);
      const [propName, ...params] = propPart.split(';');
      const upper = propName.toUpperCase();
      const paramStr = params.join(';').toUpperCase();

      if (upper === 'UID') uid = val.trim();
      else if (upper === 'SUMMARY') summary = unescapeIcsText(val);
      else if (upper === 'DESCRIPTION') description = unescapeIcsText(val);
      else if (upper === 'LOCATION') location = unescapeIcsText(val);
      else if (upper === 'STATUS') status = val.trim().toUpperCase();
      else if (upper === 'DTSTART') dtStart = parseIcsDate(val, paramStr);
      else if (upper === 'DTEND') dtEnd = parseIcsDate(val, paramStr);
    }

    if (!summary || !dtStart || status === 'CANCELLED') continue;

    // Keep 2025 through 2028 (keeps bundle compact and relevant for current + upcoming school years)
    const startYear = Number(dtStart.date.slice(0, 4));
    if (startYear < 2025 || startYear > 2028) continue;

    let endDate = dtStart.date;
    if (dtEnd) {
      if (dtStart.allDay) {
        // ICS DTEND for all-day events is exclusive
        const inclusive = subtractOneDay(dtEnd.date);
        endDate = inclusive >= dtStart.date ? inclusive : dtStart.date;
      } else {
        endDate = dtEnd.date >= dtStart.date ? dtEnd.date : dtStart.date;
      }
    }

    const dedupeKey = `${dtStart.date}|${endDate}|${summary.toLowerCase()}`;
    if (seen.has(dedupeKey)) continue;
    seen.add(dedupeKey);

    events.push({
      id: uid || dedupeKey,
      title: summary,
      startDate: dtStart.date,
      endDate,
      startTime: dtStart.time,
      endTime: dtEnd && !dtStart.allDay ? dtEnd.time : null,
      allDay: dtStart.allDay,
      location: location || null,
      description: description || null,
      category: categorizeEvent(summary, description),
    });
  }

  events.sort((a, b) => {
    if (a.startDate !== b.startDate) return a.startDate.localeCompare(b.startDate);
    if (a.allDay !== b.allDay) return a.allDay ? -1 : 1;
    return (a.startTime || '').localeCompare(b.startTime || '');
  });

  return events;
}

async function main() {
  const res = await fetch(SCHOOL_CALENDAR_ICS_URL);
  if (!res.ok) {
    throw new Error(`Failed to fetch calendar ICS: HTTP ${res.status}`);
  }
  const raw = await res.text();
  const events = parseIcsEvents(raw);
  const payload = {
    calendarName: 'School Wide Events',
    calendarId: SCHOOL_CALENDAR_ID,
    timezone: 'Pacific/Auckland',
    syncedAt: new Date().toISOString(),
    eventCount: events.length,
    events,
  };
  fs.writeFileSync(OUT_PATH, JSON.stringify(payload, null, 2), 'utf8');
  console.log(`Synced ${events.length} events (2025-2028) -> ${OUT_PATH}`);
}

main().catch((err) => {
  console.error('Calendar sync failed:', err.message);
  // Do not fail build if offline and existing JSON is present
  if (fs.existsSync(OUT_PATH)) {
    console.warn('Keeping existing schoolWideEvents.json snapshot.');
    process.exit(0);
  }
  process.exit(1);
});
