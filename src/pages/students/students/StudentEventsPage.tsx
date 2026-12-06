import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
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
import { WSC_MEDIA } from '../../config/media';

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function getMonthGrid(year: number, monthIndex: number) {
  const firstDay = new Date(Date.UTC(year, monthIndex, 1));
  const startOffset = (firstDay.getUTCDay() + 6) % 7;
  const daysInMonth = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
  const cells: Array<{ iso: string; day: number; inMonth: boolean }> = [];

  const prevMonthDays = new Date(Date.UTC(year, monthIndex, 0)).getUTCDate();
  for (let i = startOffset - 1; i >= 0; i--) {
    const d = prevMonthDays - i;
    const dt = new Date(Date.UTC(year, monthIndex - 1, d));
    cells.push({ iso: dt.toISOString().slice(0, 10), day: d, inMonth: false });
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const dt = new Date(Date.UTC(year, monthIndex, d));
    cells.push({ iso: dt.toISOString().slice(0, 10), day: d, inMonth: true });
  }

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
    document.title = 'School Wide Events | WSCW Student Hub';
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
      return ev.endDate >= `${monthPrefix}-01` && ev.startDate <= `${monthPrefix}-31`;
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
      title="School Wide Events"
      subtitle="Live schedule synced from the official WSCW School Wide Events calendar."
      heroImage={WSC_MEDIA.sportsAwards}
      actions={
        <>
          <a
            href={SCHOOL_CALENDAR_META.subscribeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#F9FAF7] hover:bg-[#E6EDE8] text-[#0B261A] px-4 py-2 text-xs font-semibold transition-colors"
          >
            Add to Google Calendar
          </a>
          <button
            type="button"
            onClick={() => setViewMode(viewMode === 'modern' ? 'google' : 'modern')}
            className="rounded-full bg-[#F9FAF7]/15 hover:bg-[#F9FAF7]/25 backdrop-blur-md text-[#F4F5F0] px-4 py-2 text-xs font-medium transition-colors cursor-pointer"
          >
            {viewMode === 'modern' ? 'Google Embed' : 'Calendar View'}
          </button>
        </>
      }
    >
      <div className="space-y-6">
        {/* Calm What's On Today Strip */}
        <section className="surface-card rounded-3xl p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[#0A6E3B]">What&apos;s on today</p>
              <h2 className="font-display text-lg font-bold text-[#0B261A] mt-0.5">
                {formatReadableDate(todayIso)}
              </h2>
            </div>
            <button
              type="button"
              onClick={jumpToToday}
              className="self-start sm:self-auto rounded-full bg-[#E6EDE8] hover:bg-[#DCE7DF] px-4 py-1.5 text-xs font-semibold text-[#0B261A] transition-colors cursor-pointer"
            >
              Today
            </button>
          </div>

          <div className="mt-4">
            {todayEvents.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {todayEvents.map((ev) => (
                  <div key={ev.id} className="rounded-2xl bg-[#0B261A] text-[#F4F5F0] px-4 py-3.5">
                    <p className="font-display text-sm font-semibold text-[#F9FAF7]">{ev.title}</p>
                    <p className="mt-1 text-xs text-[#EED06B]">
                      {ev.allDay ? 'All day' : ev.startTime || 'Scheduled'}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-[#4D5B53]">
                Nothing scheduled on the school-wide calendar today. Choose any date below to browse upcoming events.
              </p>
            )}
          </div>
        </section>

        {viewMode === 'google' ? (
          <section className="surface-card rounded-3xl p-5 sm:p-6">
            <div className="rounded-2xl overflow-hidden bg-[#F1F3EE]">
              <iframe
                src={SCHOOL_CALENDAR_META.embedUrl}
                title="WSCW School Wide Events Google Calendar"
                className="w-full h-[640px] border-0"
              />
            </div>
          </section>
        ) : (
          <>
            {/* Quiet Filter & Search Bar */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                {EVENT_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      activeCategory === cat
                        ? 'bg-[#0A6E3B] text-[#F9FAF7]'
                        : 'bg-[#E6EDE8] text-[#4D5B53] hover:text-[#0B261A]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="relative w-full lg:w-72">
                <Search className="h-4 w-4 text-[#4D5B53] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search school events..."
                  className="w-full rounded-full bg-[#F9FAF7] pl-9 pr-8 py-2 text-xs text-[#0B261A] placeholder:text-[#4D5B53]/70 shadow-[0_0_0_1px_rgba(11,38,26,0.07)] focus:outline-none focus:shadow-[0_0_0_2px_#0A6E3B]"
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

            {/* Month Grid + Month Schedule */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 surface-card rounded-3xl p-5 sm:p-7">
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
                      onClick={() => shiftMonth(1)}
                      aria-label="Next month"
                      className="h-8 w-8 rounded-full bg-[#E6EDE8] hover:bg-[#DCE7DF] text-[#0B261A] inline-flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-7 gap-1 text-center mb-2">
                  {WEEKDAYS.map((wd) => (
                    <div key={wd} className="text-[11px] font-medium text-[#4D5B53] py-1">
                      {wd}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-1.5">
                  {monthCells.map((cell) => {
                    const dayEvs = eventsByDateMap.get(cell.iso) || [];
                    const isToday = cell.iso === todayIso;
                    const isSelected = cell.iso === selectedDate;
                    return (
                      <button
                        key={cell.iso}
                        type="button"
                        onClick={() => selectDay(cell.iso)}
                        className={`min-h-[52px] sm:min-h-[62px] rounded-xl p-2 flex flex-col items-start justify-between text-left transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#0A6E3B] text-[#F9FAF7]'
                            : isToday
                              ? 'bg-[#EFE9C8] text-[#0B261A]'
                              : cell.inMonth
                                ? dayEvs.length > 0
                                  ? 'bg-[#E6EDE8] hover:bg-[#DCE7DF] text-[#0B261A]'
                                  : 'bg-[#F1F3EE] hover:bg-[#E6EDE8] text-[#0B261A]'
                                : 'bg-transparent text-[#4D5B53]/40'
                        }`}
                      >
                        <span className="text-xs font-semibold leading-none">{cell.day}</span>
                        {dayEvs.length > 0 && (
                          <span
                            className={`text-[10px] font-semibold leading-none ${
                              isSelected ? 'text-[#EED06B]' : 'text-[#0A6E3B]'
                            }`}
                          >
                            {dayEvs.length}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Selected Day Details */}
                <div className="mt-6 rounded-2xl bg-[#F1F3EE] p-4 sm:p-5">
                  <h3 className="font-display text-sm font-bold text-[#0B261A]">
                    {formatReadableDate(selectedDate)}
                  </h3>
                  {selectedDayEvents.length > 0 ? (
                    <ul className="mt-3 space-y-2">
                      {selectedDayEvents.map((ev) => (
                        <li key={ev.id} className="rounded-xl bg-[#F9FAF7] p-3.5">
                          <p className="text-sm font-semibold text-[#0B261A]">{ev.title}</p>
                          <p className="mt-0.5 text-xs text-[#4D5B53]">
                            {ev.category},{' '}
                            {ev.allDay
                              ? ev.startDate !== ev.endDate
                                ? `${ev.startDate} to ${ev.endDate}`
                                : 'All day'
                              : ev.startTime || 'Scheduled'}
                          </p>
                          {ev.location && (
                            <p className="mt-0.5 text-xs text-[#4D5B53]">{ev.location}</p>
                          )}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-1.5 text-xs text-[#4D5B53]">No events on this date.</p>
                  )}
                </div>
              </div>

              {/* Month Agenda List */}
              <div className="lg:col-span-5 surface-card rounded-3xl p-5 sm:p-7">
                <h2 className="font-display text-lg font-bold text-[#0B261A] mb-4">
                  {query ? `Matches (${filteredAgenda.length})` : `${monthLabel}`}
                </h2>

                {filteredAgenda.length > 0 ? (
                  <div className="space-y-2.5 max-h-[580px] overflow-y-auto pr-1">
                    {filteredAgenda.map((ev) => {
                      const { month, day, weekday } = formatShortDate(ev.startDate);
                      const isActive = ev.startDate <= selectedDate && ev.endDate >= selectedDate;
                      return (
                        <button
                          key={ev.id}
                          type="button"
                          onClick={() => selectDay(ev.startDate)}
                          className={`w-full text-left flex items-center gap-3.5 rounded-2xl p-3.5 transition-colors cursor-pointer ${
                            isActive ? 'bg-[#E6EDE8]' : 'bg-[#F1F3EE] hover:bg-[#E6EDE8]'
                          }`}
                        >
                          <div className="w-11 shrink-0 rounded-xl bg-[#F9FAF7] text-center py-1.5">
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
                            <p className="mt-0.5 text-xs text-[#4D5B53]">
                              {weekday}, {ev.allDay ? 'All day' : ev.startTime || 'Scheduled'}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-sm text-[#4D5B53]">No events found for this filter.</p>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </StudentHubShell>
  );
}
