import { useMemo, useRef, useState } from 'react';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  MapPin,
  Trash2,
  Upload,
  User,
} from 'lucide-react';
import {
  getAucklandNow,
  getNextClassStatus,
  type StoredTimetable,
  type TimetableLesson,
} from '../data/studentTimetable';
import { formatShortDate } from '../data/studentPortal';

interface TimetableSectionProps {
  timetable: StoredTimetable | null;
  onSaveIcs: (rawIcs: string, sourceUrl?: string, label?: string) => { ok: boolean; count?: number; error?: string };
  onLoadDemo: () => void;
  onClear: () => void;
  defaultView?: 'week' | 'today';
  primaryColor: string;
  secondaryColor: string;
  isDark: boolean;
}

const WEEKDAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

function getMondayOfWeek(isoDate: string, weekOffset = 0): Date {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  const dayOfWeek = (dt.getUTCDay() + 6) % 7; // Mon=0..Sun=6
  dt.setUTCDate(dt.getUTCDate() - dayOfWeek + weekOffset * 7);
  return dt;
}

export function TimetableSection({
  timetable,
  onSaveIcs,
  onLoadDemo,
  onClear,
  defaultView = 'week',
  primaryColor,
  secondaryColor,
  isDark,
}: TimetableSectionProps) {
  const [view, setView] = useState<'week' | 'today' | 'setup'>(() =>
    timetable ? defaultView : 'setup'
  );

  // Respect changes to defaultView from Customise when timetable is loaded
  const prevDefaultRef = useRef(defaultView);
  if (prevDefaultRef.current !== defaultView) {
    prevDefaultRef.current = defaultView;
    if (timetable && view !== 'setup') {
      setView(defaultView);
    }
  }
  const [weekOffset, setWeekOffset] = useState(0);
  const [urlInput, setUrlInput] = useState(timetable?.sourceUrl || '');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [corsFallbackUrl, setCorsFallbackUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const now = getAucklandNow();
  const nextStatus = useMemo(
    () => (timetable ? getNextClassStatus(timetable.lessons) : { kind: 'none' as const }),
    [timetable]
  );

  // Build Mon-Fri dates for current weekOffset
  const weekDays = useMemo(() => {
    const monday = getMondayOfWeek(now.date, weekOffset);
    return Array.from({ length: 5 }, (_, idx) => {
      const dt = new Date(monday);
      dt.setUTCDate(monday.getUTCDate() + idx);
      const iso = dt.toISOString().slice(0, 10);
      const short = formatShortDate(iso);
      return { iso, label: WEEKDAY_NAMES[idx], day: short.day, month: short.month };
    });
  }, [now.date, weekOffset]);

  const lessonsByDate = useMemo(() => {
    const map = new Map<string, TimetableLesson[]>();
    if (!timetable) return map;
    for (const l of timetable.lessons) {
      const arr = map.get(l.date) || [];
      arr.push(l);
      map.set(l.date, arr);
    }
    return map;
  }, [timetable]);

  const todayLessons = lessonsByDate.get(now.date) || [];

  const handleFetchUrl = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = urlInput.trim();
    if (!cleaned) return;
    setLoading(true);
    setStatusMsg(null);
    setCorsFallbackUrl(null);

    try {
      const res = await fetch(cleaned);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const text = await res.text();
      if (!text.includes('BEGIN:VCALENDAR')) {
        throw new Error('That link did not return a valid .ics calendar.');
      }
      const result = onSaveIcs(text, cleaned, 'My School.kiwi Timetable');
      if (result.ok) {
        setStatusMsg(`Imported ${result.count} classes privately into your browser.`);
        setView('week');
      } else {
        setStatusMsg(result.error || 'Could not parse timetable.');
      }
    } catch {
      // School.kiwi does not send browser CORS headers for third-party origins — guide user cleanly
      setCorsFallbackUrl(cleaned);
      setStatusMsg(
        'School.kiwi blocks direct browser downloads across sites. Click "Download .ics" below, then choose that file here — it stays 100% private on your device.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = (file: File | null | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || '');
      const result = onSaveIcs(text, urlInput.trim(), file.name.replace(/\.ics$/i, '') || 'My Timetable');
      if (result.ok) {
        setStatusMsg(`Loaded ${result.count} classes from ${file.name}.`);
        setCorsFallbackUrl(null);
        setView('week');
      } else {
        setStatusMsg(result.error || 'Could not read classes from this file.');
      }
    };
    reader.readAsText(file);
  };

  const subtleBg = isDark ? 'bg-white/6' : 'bg-[#F1F3EE]';
  const pillMuted = isDark
    ? 'bg-white/8 hover:bg-white/14 text-[#D4E3D8]'
    : 'bg-[#E6EDE8] hover:bg-[#DCE7DF] text-[#0B261A]';

  return (
    <section id="student-timetable" className="surface-card rounded-3xl p-6 sm:p-8 space-y-6">
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold" style={{ color: primaryColor }}>
            My Timetable
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-bold mt-0.5">
            {timetable ? timetable.label : 'Connect your School.kiwi timetable'}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {timetable && (
            <>
              <button
                type="button"
                onClick={() => setView('week')}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  view === 'week' ? 'text-[#F9FAF7]' : pillMuted
                }`}
                style={view === 'week' ? { backgroundColor: primaryColor } : undefined}
              >
                Week View
              </button>
              <button
                type="button"
                onClick={() => setView('today')}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  view === 'today' ? 'text-[#F9FAF7]' : pillMuted
                }`}
                style={view === 'today' ? { backgroundColor: primaryColor } : undefined}
              >
                Today ({todayLessons.length})
              </button>
            </>
          )}
          <button
            type="button"
            onClick={() => setView('setup')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              view === 'setup' ? 'text-[#F9FAF7]' : pillMuted
            }`}
            style={view === 'setup' ? { backgroundColor: primaryColor } : undefined}
          >
            {timetable ? 'Update Link' : 'Setup'}
          </button>
        </div>
      </div>

      {/* SETUP / IMPORT VIEW */}
      {(!timetable || view === 'setup') && (
        <div className="space-y-5">
          <div className={`rounded-2xl p-5 space-y-4 ${subtleBg}`}>
            <div>
              <p className="text-sm font-semibold">
                Paste your School.kiwi iCal link or upload the `.ics` file
              </p>
              <p className={`mt-1 text-xs leading-relaxed ${isDark ? 'text-[#9DB3A6]' : 'text-[#4D5B53]'}`}>
                In School.kiwi go to Timetable and copy the `.ics` link at the bottom (looks like{' '}
                <code className="font-mono text-[11px]">https://wsc.school.kiwi/ics/....ics</code>
                ). Your timetable is stored only in your browser and never sent anywhere.
              </p>
            </div>

            <form onSubmit={handleFetchUrl} className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="url"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="https://wsc.school.kiwi/ics/your-code.ics"
                className={`flex-1 rounded-full px-4 py-2.5 text-xs focus:outline-none ${
                  isDark
                    ? 'bg-[#0E1D16] text-[#ECF3EE] placeholder:text-[#9DB3A6]/60 ring-1 ring-white/10'
                    : 'bg-[#F9FAF7] text-[#0B261A] placeholder:text-[#4D5B53]/65 shadow-[0_0_0_1px_rgba(11,38,26,0.08)]'
                }`}
              />
              <button
                type="submit"
                disabled={loading || !urlInput.trim()}
                className="rounded-full px-5 py-2.5 text-xs font-semibold text-[#F9FAF7] transition-opacity hover:opacity-90 disabled:opacity-50 cursor-pointer shrink-0"
                style={{ backgroundColor: primaryColor }}
              >
                {loading ? 'Loading...' : 'Save & Load'}
              </button>
            </form>

            {statusMsg && (
              <p className="text-xs font-medium" style={{ color: isDark ? secondaryColor : primaryColor }}>
                {statusMsg}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {corsFallbackUrl && (
                <a
                  href={corsFallbackUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-[#F9FAF7] transition-opacity hover:opacity-90"
                  style={{ backgroundColor: primaryColor }}
                >
                  <Download className="h-3.5 w-3.5" />
                  1. Download .ics from your link
                </a>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept=".ics,text/calendar"
                className="hidden"
                onChange={(e) => handleFileUpload(e.target.files?.[0])}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${pillMuted}`}
              >
                <Upload className="h-3.5 w-3.5" />
                {corsFallbackUrl ? '2. Upload downloaded .ics file' : 'Upload .ics File'}
              </button>

              <button
                type="button"
                onClick={() => {
                  onLoadDemo();
                  setView('week');
                  setWeekOffset(0);
                  setStatusMsg(null);
                }}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${pillMuted}`}
              >
                <Calendar className="h-3.5 w-3.5" />
                Try Sample Timetable
              </button>

              {timetable && (
                <button
                  type="button"
                  onClick={() => {
                    onClear();
                    setUrlInput('');
                    setStatusMsg(null);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold text-[#B54B27] hover:bg-[#B54B27]/10 transition-colors cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TODAY VIEW */}
      {timetable && view === 'today' && (
        <div className="space-y-3">
          {todayLessons.length > 0 ? (
            todayLessons.map((lesson) => {
              const isNow = nextStatus.kind === 'now' && nextStatus.lesson?.id === lesson.id;
              const isNext = nextStatus.kind === 'next-today' && nextStatus.lesson?.id === lesson.id;
              return (
                <div
                  key={lesson.id}
                  className={`rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    isNow ? 'text-[#F9FAF7]' : subtleBg
                  }`}
                  style={isNow ? { backgroundColor: primaryColor } : undefined}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-display text-base font-bold">{lesson.subject}</span>
                      {isNow && (
                        <span
                          className="rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#0B261A]"
                          style={{ backgroundColor: secondaryColor }}
                        >
                          Now
                        </span>
                      )}
                      {isNext && (
                        <span
                          className="rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#F9FAF7]"
                          style={{ backgroundColor: primaryColor }}
                        >
                          Up Next
                        </span>
                      )}
                    </div>
                    <div className={`mt-1 flex flex-wrap items-center gap-3 text-xs ${isNow ? 'text-white/85' : isDark ? 'text-[#9DB3A6]' : 'text-[#4D5B53]'}`}>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {lesson.startTime} to {lesson.endTime}
                      </span>
                      {lesson.room && (
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          {lesson.room}
                        </span>
                      )}
                      {lesson.teacher && (
                        <span className="inline-flex items-center gap-1">
                          <User className="h-3.5 w-3.5" />
                          {lesson.teacher}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className={`rounded-2xl p-5 ${subtleBg}`}>
              <p className="text-sm font-semibold">No classes scheduled today</p>
              <p className={`mt-0.5 text-xs ${isDark ? 'text-[#9DB3A6]' : 'text-[#4D5B53]'}`}>
                Switch to Week View to see your upcoming school week.
              </p>
            </div>
          )}
        </div>
      )}

      {/* WEEK VIEW (MON - FRI) */}
      {timetable && view === 'week' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <p className={`text-xs font-medium ${isDark ? 'text-[#9DB3A6]' : 'text-[#4D5B53]'}`}>
              {weekDays[0].day} {weekDays[0].month} to {weekDays[4].day} {weekDays[4].month}
              {timetable.isDemo ? ' (Sample Timetable)' : ''}
            </p>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setWeekOffset((w) => w - 1)}
                aria-label="Previous week"
                className={`h-8 w-8 rounded-full inline-flex items-center justify-center transition-colors cursor-pointer ${pillMuted}`}
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setWeekOffset(0)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${pillMuted}`}
              >
                This Week
              </button>
              <button
                type="button"
                onClick={() => setWeekOffset((w) => w + 1)}
                aria-label="Next week"
                className={`h-8 w-8 rounded-full inline-flex items-center justify-center transition-colors cursor-pointer ${pillMuted}`}
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {weekDays.map((wd) => {
              const dayLessons = lessonsByDate.get(wd.iso) || [];
              const isToday = wd.iso === now.date;
              return (
                <div
                  key={wd.iso}
                  className={`rounded-2xl p-3.5 space-y-2.5 ${subtleBg}`}
                  style={isToday ? { boxShadow: `0 0 0 1.5px ${primaryColor}` } : undefined}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-bold">{wd.label}</span>
                    <span
                      className="text-[11px] font-semibold"
                      style={isToday ? { color: primaryColor } : undefined}
                    >
                      {wd.day} {wd.month}
                    </span>
                  </div>

                  {dayLessons.length > 0 ? (
                    <div className="space-y-2">
                      {dayLessons.map((lesson) => {
                        const isNow =
                          nextStatus.kind === 'now' && nextStatus.lesson?.id === lesson.id;
                        return (
                          <div
                            key={lesson.id}
                            className={`rounded-xl p-2.5 text-left ${
                              isNow
                                ? 'text-[#F9FAF7]'
                                : isDark
                                  ? 'bg-[#13241C]'
                                  : 'bg-[#F9FAF7]'
                            }`}
                            style={isNow ? { backgroundColor: primaryColor } : undefined}
                          >
                            <p className="font-display text-xs font-bold leading-snug">
                              {lesson.subject}
                            </p>
                            <p
                              className={`mt-0.5 text-[11px] ${
                                isNow
                                  ? 'text-white/85'
                                  : isDark
                                    ? 'text-[#9DB3A6]'
                                    : 'text-[#4D5B53]'
                              }`}
                            >
                              {lesson.startTime}
                              {lesson.room ? `, ${lesson.room}` : ''}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className={`text-xs py-2 ${isDark ? 'text-[#9DB3A6]/70' : 'text-[#4D5B53]/70'}`}>
                      No classes
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
