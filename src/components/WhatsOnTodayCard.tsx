import { Link } from 'react-router-dom';
import {
  formatReadableDate,
  formatShortDate,
  getAucklandTodayIso,
  getEventsOnDate,
  getUpcomingEvents,
} from '../data/studentPortal';

interface WhatsOnTodayCardProps {
  compact?: boolean;
  upcomingCount?: number;
}

/**
 * Calm, spacious "What's On Today" card powered by the official
 * WSCW School Wide Events calendar (Pacific/Auckland).
 */
export function WhatsOnTodayCard({ compact = false, upcomingCount }: WhatsOnTodayCardProps) {
  const todayIso = getAucklandTodayIso();
  const todayLabel = formatReadableDate(todayIso);
  const todayEvents = getEventsOnDate(todayIso);
  const limit = upcomingCount ?? (compact ? 3 : 5);
  const upcoming = getUpcomingEvents(todayIso, limit).filter(
    (ev) => !todayEvents.some((t) => t.id === ev.id)
  );

  return (
    <div className="surface-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#0A6E3B]">What&apos;s on today</p>
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#0B261A] mt-0.5">
              {todayLabel}
            </h2>
          </div>

          <Link
            to="/students/events"
            className="rounded-full bg-[#E6EDE8] hover:bg-[#DCE7DF] px-3.5 py-1.5 text-xs font-semibold text-[#0B261A] transition-colors shrink-0"
          >
            Calendar
          </Link>
        </div>

        {/* Today */}
        <div className="mt-5">
          {todayEvents.length > 0 ? (
            <ul className="space-y-2.5">
              {todayEvents.map((ev) => (
                <li
                  key={ev.id}
                  className="rounded-2xl bg-[#0B261A] text-[#F4F5F0] px-4 py-3.5"
                >
                  <p className="font-display text-sm sm:text-[15px] font-semibold leading-snug text-[#F9FAF7]">
                    {ev.title}
                  </p>
                  <p className="mt-1 text-xs text-[#EED06B]">
                    {ev.allDay ? 'All day' : ev.startTime || 'Scheduled today'}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-2xl bg-[#F1F3EE] px-4 py-3.5">
              <p className="text-sm font-medium text-[#0B261A]">
                Quiet day on the school-wide calendar
              </p>
              <p className="mt-0.5 text-xs text-[#4D5B53]">
                Nothing major scheduled today. Here&apos;s what&apos;s coming up next.
              </p>
            </div>
          )}
        </div>

        {/* Up Next */}
        {upcoming.length > 0 && (
          <div className="mt-6">
            <p className="text-xs font-medium text-[#4D5B53] mb-3">Coming up</p>
            <div className="space-y-2.5">
              {upcoming.map((ev) => {
                const { month, day, weekday } = formatShortDate(ev.startDate);
                return (
                  <Link
                    key={ev.id}
                    to={`/students/events?date=${ev.startDate}`}
                    className="group flex items-center gap-3.5 rounded-2xl bg-[#F1F3EE] hover:bg-[#E6EDE8] px-3.5 py-3 transition-colors"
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
                      <p className="text-sm font-semibold text-[#0B261A] group-hover:text-[#0A6E3B] truncate transition-colors">
                        {ev.title}
                      </p>
                      <p className="text-xs text-[#4D5B53] mt-0.5">
                        {weekday}, {ev.allDay ? 'All day' : ev.startTime || 'Scheduled'}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
