import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowUpRight,
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Search,
  X,
} from 'lucide-react';
import { StudentHubShell } from '../../components/StudentHubShell';
import {
  EVENT_CATEGORIES,
  formatReadableDate,
  formatShortDate,
  getAucklandTodayIso,
  getEventsOnDate,
  SCHOOL_CALENDAR_META,
  SCHOOL_WIDE_EVENTS,
  type SchoolEvent,
} from '../../data/studentPortal';

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const CATEGORY_COLORS: Record<SchoolEvent['category'], { pill: string; dot: string }> = {
  'Exams & NCEA': { pill: 'bg-[#EFE9C8] text-[#6B5009]', dot: 'bg-[#D9AC26]' },
  'Sport & Active': { pill: 'bg-[#DCEEE4] text-[#0A6E3B]', dot: 'bg-[#0A6E3B]' },
  'Arts & Culture': { pill: 'bg-[#E8E2F4] text-[#4C3575]', dot: 'bg-[#6F52A8]' },
  'School Life': { pill: 'bg-[#E6EDE8] text-[#0B261A]', dot: 'bg-[#1D5B42]' },
  'Key Dates': { pill: 'bg-[#F4E3DC] text-[#8E351B]', dot: 'bg-[#B54B27]' },
  General: { pill: 'bg-[#E6EDE8] text-[#4D5B53]', dot: 'bg-[#6A7870]' },
};

function getMonthGrid(year: number, monthIndex: number) {
  const firstDay = new Date(Date.UTC(year, monthIndex, 1));
  // Convert Sunday=0..Saturday=6 into Monday=0..Sunday=6
  const startOffset = (firstDay.getUTCDay() + 6) % 7;
  const daysInMonth = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
  const cells: Array<{ iso: string; day: number; inMonth: boolean }> = [];

  // Leading days from previous month
  const prevMonthDays = new Date(Date.UTC(year, monthIndex, 0)).getUTCDate();
  for (let i = startOffset - 1; i >= 0; i--) {
    const d = prevMonthDays - i;
    const dt = new Date(Date.UTC(year, monthIndex - 1, d));
    cells.push({ iso: dt.toISOString().slice(0, 10), day: d, inMonth: false });
  }

  // Current month days
  for (let d = 1; d <= daysInMonth; d++) {
    const dt = new Date(Date.UTC(year, monthIndex, d));
    cells.push({ iso: dt.toISOString().slice(0, 10), day: d, inMonth: true });
  }

  // Trailing days to complete final week
  let nextDay = 1;
  while (cells.length % 7 !== 0) {
    const dt = new Date(Date.UTC(year, monthIndex + 1, nextDay));
    cells.push({ iso: dt.toISOString().slice(0, 10), day: nextDay, inMonth: false });
    nextDay++;
  }

  return cells;
}

export function StudentEventsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const todayIso = getAucklandTodayIso();
  const initialDate = searchParams.get('date') || todayIso;

  const [selectedDate, setSelectedDate] = useState<string>(initialDate);
  const [viewYear, setViewYear] = useState<number>(() => Number(initialDate.slice(0, 4)));
  const [viewMonth, setViewMonth] = useState<number>(() => Number(initialDate.slice(5, 7)) - 1);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<'modern' | 'google'>('modern');

  useEffect(() => {
    document.title = 'School-Wide Events | WSCW Student Hub';
  }, []);

  const todayEvents = useMemo(() => getEventsOnDate(todayIso), [todayIso]);
  const selectedDayEvents = useMemo(() => getEventsOnDate(selectedDate), [selectedDate]);

  const monthCells = useMemo(() => getMonthGrid(viewYear, viewMonth), [viewYear, viewMonth]);

  const monthLabel = useMemo(() => {
    const dt = new Date(Date.UTC(viewYear, viewMonth, 15));
    return new Intl.DateTimeFormat('en-NZ', {
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(dt);
  }, [viewYear, viewMonth]);

  const eventsByDateMap = useMemo(() => {
    const map = new Map<string, SchoolEvent[]>();
    for (const cell of monthCells) {
      const evs = SCHOOL_WIDE_EVENTS.filter(
        (ev) =>
          ev.startDate <= cell.iso &&
          ev.endDate >= cell.iso &&
          (activeCategory === 'All' || ev.category === activeCategory)
      );
      if (evs.length > 0) map.set(cell.iso, evs);
    }
    return map;
  }, [monthCells, activeCategory]);

  const filteredAgenda = useMemo(() => {
    const q = query.trim().toLowerCase();
    const monthPrefix = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}`;

    return SCHOOL_WIDE_EVENTS.filter((ev) => {
      if (activeCategory !== 'All' && ev.category !== activeCategory) return false;
      if (q) {
        const hay = `${ev.title} ${ev.description || ''} ${ev.location || ''} ${ev.category}`.toLowerCase();
        return hay.includes(q);
      }
      // Show events overlapping the currently viewed month
      const monthStart = `${monthPrefix}-01`;
      const monthEnd = `${monthPrefix}-31`;
      return ev.endDate >= monthStart && ev.startDate <= monthEnd;
    });
  }, [activeCategory, query, viewYear, viewMonth]);

  const shiftMonth = (delta: number) => {
    const dt = new Date(Date.UTC(viewYear, viewMonth + delta, 1));
    setViewYear(dt.getUTCFullYear());
    setViewMonth(dt.getUTCMonth());
  };

  const jumpToToday = () => {
    setSelectedDate(todayIso);
    setViewYear(Number(todayIso.slice(0, 4)));
    setViewMonth(Number(todayIso.slice(5, 7)) - 1);
    setSearchParams({});
  };

  const selectDay = (iso: string) => {
    setSelectedDate(iso);
    setViewYear(Number(iso.slice(0, 4)));
    setViewMonth(Number(iso.slice(5, 7)) - 1);
    setSearchParams({ date: iso });
  };

  return (
    <StudentHubShell
      eyebrow="School Wide Events Calendar"
      title="What’s On at WSCW"
      subtitle="Live schedule pulled directly from the official WSCW School Wide Events calendar. See what’s happening today, browse any month, or filter by category."
      actions={
        <>
          <a
            href={SCHOOL_CALENDAR_META.subscribeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#D9AC26] hover:bg-[#EED06B] text-[#0B261A] px-4 py-2 text-xs font-semibold transition-colors"
          >
            Add to Google Calendar
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={() => setViewMode(viewMode === 'modern' ? 'google' : 'modern')}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/12 hover:bg-white/20 text-[#F4F5F0] px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
          >
            <CalendarIcon className="h-3.5 w-3.5" />
            {viewMode === 'modern' ? 'Google Calendar Embed' : 'Modern Calendar View'}
          </button>
        </>
      }
    >
      <div className="space-y-6">
        {/* Live "What's On Today" Top Banner */}
        <section className="rounded-2xl bg-[#0B261A] text-[#F4F5F0] p-5 sm:p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 mb-1">
                <span className="h-2 w-2 rounded-full bg-[#EED06B]" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#EED06B]">
                  What&apos;s On Today
                </span>
              </div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#F9FAF7]">
                {formatReadableDate(todayIso)}
              </h2>
            </div>

            <button
              type="button"
              onClick={jumpToToday}
              className="self-start md:self-auto rounded-full bg-white/12 hover:bg-white/20 px-4 py-2 text-xs font-semibold text-[#F4F5F0] transition-colors cursor-pointer"
            >
              Jump to Today
            </button>
          </div>

          <div className="mt-4">
            {todayEvents.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {todayEvents.map((ev) => (
                  <div key={ev.id} className="rounded-xl bg-white/8 px-4 py-3">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-semibold text-[#EED06B]">{ev.category}</span>
                      <span className="text-[#D4E3D8]/80">
                        {ev.allDay ? 'All day' : ev.startTime || ''}
                      </span>
                    </div>
                    <p className="mt-1 font-display text-sm font-semibold text-[#F9FAF7]">
                      {ev.title}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-[#D4E3D8]/85">
                No school-wide events are listed for today. Pick any date below or browse upcoming
                events for this month.
              </p>
            )}
          </div>
        </section>

        {viewMode === 'google' ? (
          <section className="surface-card p-4 sm:p-6">
            <div className="flex items-center justify-between gap-4 mb-4">
              <p className="text-sm font-semibold text-[#0B261A]">
                Official WSCW Google Calendar Embed
              </p>
              <a
                href={SCHOOL_CALENDAR_META.embedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0A6E3B] hover:underline"
              >
                Open full screen
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="rounded-xl overflow-hidden bg-[#F1F3EE]">
              <iframe
                src={SCHOOL_CALENDAR_META.embedUrl}
                title="WSCW School Wide Events Google Calendar"
                className="w-full h-[640px] border-0"
              />
            </div>
          </section>
        ) : (
          <>
            {/* Search & Category Filter Bar */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                {EVENT_CATEGORIES.map((cat) => {
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0A6E3B] text-[#F9FAF7]'
                          : 'bg-[#E6EDE8] text-[#4D5B53] hover:text-[#0B261A]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full lg:w-72">
                <Search className="h-4 w-4 text-[#4D5B53] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search all 2025–2026 events..."
                  className="w-full rounded-full bg-[#F9FAF7] pl-9 pr-8 py-2 text-xs text-[#0B261A] placeholder:text-[#4D5B53]/70 shadow-[0_0_0_1px_rgba(11,38,26,0.08)] focus:outline-none focus:shadow-[0_0_0_2px_#0A6E3B]"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#4D5B53] hover:text-[#0B261A] cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Interactive Month Grid + Selected Day + Month Agenda */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Interactive Month Calendar */}
              <div className="lg:col-span-7 surface-card p-5 sm:p-6">
                <div className="flex items-center justify-between gap-4 mb-5">
                  <h2 className="font-display text-lg sm:text-xl font-bold text-[#0B261A]">
                    {monthLabel}
                  </h2>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => shiftMonth(-1)}
                      aria-label="Previous month"
                      className="h-8 w-8 rounded-full bg-[#E6EDE8] hover:bg-[#DCE7DF] text-[#0B261A] inline-flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={jumpToToday}
                      className="rounded-full bg-[#E6EDE8] hover:bg-[#DCE7DF] px-3 py-1.5 text-xs font-semibold text-[#0B261A] transition-colors cursor-pointer"
                    >
                      Today
                    </button>
                    <button
                      type="button"
                      onClick={() => shiftMonth(1)}
                      aria-label="Next month"
                      className="h-8 w-8 rounded-full bg-[#E6EDE8] hover:bg-[#DCE7DF] text-[#0B261A] inline-flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Weekday Header */}
                <div className="grid grid-cols-7 gap-1 text-center mb-2">
                  {WEEKDAYS.map((wd) => (
                    <div
                      key={wd}
                      className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#4D5B53] py-1"
                    >
                      {wd}
                    </div>
                  ))}
                </div>

                {/* Day Cells */}
                <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
                  {monthCells.map((cell) => {
                    const dayEvs = eventsByDateMap.get(cell.iso) || [];
                    const isToday = cell.iso === todayIso;
                    const isSelected = cell.iso === selectedDate;
                    return (
                      <button
                        key={cell.iso}
                        type="button"
                        onClick={() => selectDay(cell.iso)}
                        className={`min-h-[54px] sm:min-h-[68px] rounded-xl p-1.5 sm:p-2 flex flex-col items-start justify-between text-left transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#0A6E3B] text-[#F9FAF7]'
                            : isToday
                              ? 'bg-[#EFE9C8] text-[#0B261A]'
                              : cell.inMonth
                                ? 'bg-[#F1F3EE] hover:bg-[#E6EDE8] text-[#0B261A]'
                                : 'bg-transparent text-[#4D5B53]/45 hover:bg-[#F1F3EE]/60'
                        }`}
                      >
                        <span className="text-xs font-semibold leading-none">{cell.day}</span>
                        {dayEvs.length > 0 && (
                          <div className="w-full flex flex-wrap items-center gap-1 mt-1">
                            {dayEvs.slice(0, 3).map((ev) => (
                              <span
                                key={ev.id}
                                className={`h-1.5 w-1.5 rounded-full ${
                                  isSelected ? 'bg-[#EED06B]' : CATEGORY_COLORS[ev.category].dot
                                }`}
                              />
                            ))}
                            {dayEvs.length > 3 && (
                              <span
                                className={`text-[9px] font-bold ${
                                  isSelected ? 'text-[#EED06B]' : 'text-[#0A6E3B]'
                                }`}
                              >
                                +{dayEvs.length - 3}
                              </span>
                            )}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Selected Day Inspector */}
                <div className="mt-5 rounded-xl bg-[#F1F3EE] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0A6E3B]">
                    Selected Date
                  </p>
                  <h3 className="font-display text-base font-bold text-[#0B261A] mt-0.5">
                    {formatReadableDate(selectedDate)}
                  </h3>
                  {selectedDayEvents.length > 0 ? (
                    <ul className="mt-3 space-y-2">
                      {selectedDayEvents.map((ev) => (
                        <li
                          key={ev.id}
                          className="rounded-xl bg-[#F9FAF7] p-3 shadow-[0_0_0_1px_rgba(11,38,26,0.05)]"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${CATEGORY_COLORS[ev.category].pill}`}
                            >
                              {ev.category}
                            </span>
                            <span className="inline-flex items-center gap-1 text-[11px] text-[#4D5B53]">
                              <Clock className="h-3 w-3" />
                              {ev.allDay
                                ? ev.startDate !== ev.endDate
                                  ? `${ev.startDate} to ${ev.endDate}`
                                  : 'All day'
                                : ev.startTime || 'Scheduled'}
                            </span>
                          </div>
                          <p className="mt-1.5 text-sm font-semibold text-[#0B261A]">{ev.title}</p>
                          {ev.location && (
                            <p className="mt-1 inline-flex items-center gap-1 text-xs text-[#4D5B53]">
                              <MapPin className="h-3 w-3 shrink-0" />
                              {ev.location}
                            </p>
                          )}
                          {ev.description && (
                            <p className="mt-1 text-xs text-[#4D5B53] whitespace-pre-line">
                              {ev.description}
                            </p>
                          )}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-2 text-xs text-[#4D5B53]">
                      No school-wide events scheduled on this date.
                    </p>
                  )}
                </div>
              </div>

              {/* Right Column: Month Agenda / Search Results */}
              <div className="lg:col-span-5 surface-card p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0A6E3B]">
                      {query ? 'Search Results' : `${monthLabel} Schedule`}
                    </p>
                    <h2 className="font-display text-lg font-bold text-[#0B261A]">
                      {filteredAgenda.length} {filteredAgenda.length === 1 ? 'event' : 'events'}
                    </h2>
                  </div>
                </div>

                {filteredAgenda.length > 0 ? (
                  <div className="space-y-2.5 max-h-[600px] overflow-y-auto pr-1">
                    {filteredAgenda.map((ev) => {
                      const { month, day, weekday } = formatShortDate(ev.startDate);
                      const isActive = ev.startDate <= selectedDate && ev.endDate >= selectedDate;
                      return (
                        <button
                          key={ev.id}
                          type="button"
                          onClick={() => selectDay(ev.startDate)}
                          className={`w-full text-left flex items-start gap-3 rounded-xl p-3 transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-[#E6EDE8] shadow-[0_0_0_1px_rgba(10,110,59,0.28)]'
                              : 'bg-[#F1F3EE] hover:bg-[#E6EDE8]'
                          }`}
                        >
                          <div className="w-12 shrink-0 rounded-lg bg-[#F9FAF7] text-center py-1.5 shadow-[0_0_0_1px_rgba(11,38,26,0.06)]">
                            <span className="block text-[9px] font-bold uppercase text-[#0A6E3B] leading-none">
                              {month}
                            </span>
                            <span className="block font-display text-base font-bold text-[#0B261A] leading-tight mt-0.5">
                              {day}
                            </span>
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold text-[#0B261A] leading-snug">
                              {ev.title}
                            </p>
                            <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-[#4D5B53]">
                              <span>
                                {weekday}{' '}
                                {ev.allDay
                                  ? ev.startDate !== ev.endDate
                                    ? `until ${ev.endDate.slice(5)}`
                                    : 'All day'
                                  : ev.startTime || ''}
                              </span>
                              <span
                                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${CATEGORY_COLORS[ev.category].pill}`}
                              >
                                {ev.category}
                              </span>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="rounded-xl bg-[#F1F3EE] p-6 text-center">
                    <p className="text-sm font-semibold text-[#0B261A]">No events found</p>
                    <p className="mt-1 text-xs text-[#4D5B53]">
                      Try another month, clear your search, or switch category to All.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </StudentHubShell>
  );
}
