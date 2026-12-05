import { Link } from 'react-router-dom';
import { ArrowUpRight, Calendar, Clock, Download, MapPin } from 'lucide-react';
import pagesContent from '../data/pagesContent.json';
import { PageHeader } from '../components/PageHeader';
import { StaggerGrid, StaggerItem } from '../components/Motion';
import { EXTERNAL_SERVICES } from '../config/navigation';

const EVENTS_LIST = [
  {
    slug: 'board-hui-from-5pm-in-the-staffroom',
    month: 'DEC',
    day: '07',
    year: '2026',
    title: 'Board hui from 5pm in the staffroom',
    schedule: 'Monday 7 December 2026 at 5:00 pm',
    location: 'Staffroom, 100 Motions Rd',
    category: 'School Board',
  },
  {
    slug: 'wscw-beach-day',
    month: 'DEC',
    day: '07',
    year: '2026',
    title: 'WSCW Beach Day',
    schedule: 'Monday 7 December 2026, All Day',
    location: 'Western Springs College Community Event',
    category: 'Student Life',
  },
  {
    slug: 'junior-prizegiving-10am-3',
    month: 'DEC',
    day: '08',
    year: '2026',
    title: 'Junior Prizegiving at 10am',
    schedule: 'Tuesday 8 December 2026 at 10:00 am',
    location: 'Western Springs College Campus',
    category: 'Academic Ceremony',
  },
  {
    slug: 'term-4-ends-4',
    month: 'DEC',
    day: '08',
    year: '2026',
    title: 'Term 4 Ends',
    schedule: 'Tuesday 8 December 2026',
    location: 'Western Springs College and Ngā Puna o Waiōrea',
    category: 'Term Date',
  },
];

export function EventsPage() {
  const pages = pagesContent as Record<string, any>;

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="School Calendar"
        title="WSC Events & Calendar"
        subtitle="Key academic dates, School Board hui, ceremonies, and student events across Western Springs College and Ngā Puna o Waiōrea."
        breadcrumbs={[
          { label: 'News & Events', to: '/news' },
          { label: 'Events & Calendar' },
        ]}
        actions={
          <>
            <a
              href={EXTERNAL_SERVICES.icalFeed}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#0B3D2E] hover:bg-[#157A56] text-white px-5 py-2.5 text-xs font-semibold transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              Subscribe via iCal (.ics)
            </a>
            <a
              href={EXTERNAL_SERVICES.originalCalendar}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#EAF0EC] hover:bg-[#0B3D2E] text-[#0B3D2E] hover:text-white px-5 py-2.5 text-xs font-semibold transition-colors"
            >
              Live Monthly Calendar
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </>
        }
      />

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 space-y-5">
            <h2 className="font-display text-2xl font-bold text-[#111815]">Upcoming Scheduled Events</h2>

            <StaggerGrid className="space-y-4">
              {EVENTS_LIST.map((ev) => {
                const raw = pages[ev.slug];
                return (
                  <StaggerItem key={ev.slug}>
                    <article className="surface-card surface-card-hover p-6 sm:p-7 flex flex-col sm:flex-row gap-6">
                      <div className="w-20 shrink-0 rounded-2xl bg-[#EAF0EC] text-center py-3 self-start">
                        <span className="block text-xs font-bold uppercase text-[#157A56]">{ev.month}</span>
                        <span className="block font-display text-3xl font-bold text-[#0B3D2E] leading-none my-1">
                          {ev.day}
                        </span>
                        <span className="block text-[11px] font-medium text-[#526059]">{ev.year}</span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <span className="inline-block rounded-full bg-[#F4F7F5] px-3 py-0.5 text-[11px] font-semibold text-[#157A56]">
                          {ev.category}
                        </span>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#111815] mt-2">
                          {ev.title}
                        </h3>
                        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-[#526059]">
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5 text-[#157A56]" />
                            {ev.schedule}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-[#157A56]" />
                            {ev.location}
                          </span>
                        </div>
                        {raw?.originalUrl && (
                          <a
                            href={raw.originalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#157A56] hover:underline"
                          >
                            Event listing and Google Calendar export <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </article>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl bg-[#F4F7F5] p-6 space-y-4">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-[#157A56]" />
                <h3 className="font-display text-lg font-bold text-[#111815]">Key Venues &amp; Schedules</h3>
              </div>
              <p className="text-sm text-[#526059] leading-relaxed">
                School events are hosted across our Motions Road campus, TAPAC (The Auckland Performing
                Arts Centre), the School Hall, and partner Auckland venues including Eden Park.
              </p>
              <div className="pt-1 space-y-2 text-sm font-semibold">
                <Link to="/student-life/bell-times" className="block text-[#0B3D2E] hover:text-[#157A56]">
                  View Daily Bell Times
                </Link>
                <Link to="/news/daily-notices" className="block text-[#0B3D2E] hover:text-[#157A56]">
                  Read Today&apos;s Daily Notices
                </Link>
                <Link to="/student-life/campus-maps" className="block text-[#0B3D2E] hover:text-[#157A56]">
                  2026 Campus Site Map
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
