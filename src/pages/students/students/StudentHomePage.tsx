import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BellRing,
  Calendar,
  FolderKanban,
  HardDrive,
  Laptop,
  LogOut,
  Mail,
  Sparkles,
} from 'lucide-react';
import { WhatsOnTodayCard } from '../../components/WhatsOnTodayCard';
import { StudentWorkCarousel } from '../../components/StudentWorkCarousel';
import { formatReadableDate, getAucklandTodayIso, STUDENT_LINKS } from '../../data/studentPortal';
import { WSC_MEDIA } from '../../config/media';

const NEW_TAB_APPS = [
  { label: 'Gmail', href: STUDENT_LINKS.gmail, icon: Mail, tone: 'bg-[#F4E6E4] text-[#9E342A]' },
  { label: 'Classroom', href: STUDENT_LINKS.classroom, icon: Laptop, tone: 'bg-[#DCEEE4] text-[#0A6E3B]' },
  { label: 'Drive', href: STUDENT_LINKS.drive, icon: HardDrive, tone: 'bg-[#EFE9C8] text-[#7A5B0B]' },
  { label: 'Calendar', href: STUDENT_LINKS.calendar, icon: Calendar, tone: 'bg-[#DFECF4] text-[#1E5B80]' },
  { label: 'Portal', href: STUDENT_LINKS.studentPortal, icon: FolderKanban, tone: 'bg-[#0B261A] text-[#EED06B]' },
  { label: 'Notices', href: STUDENT_LINKS.dailyNotices, icon: BellRing, tone: 'bg-[#DCEEE4] text-[#0A6E3B]' },
  { label: 'Gemini', href: STUDENT_LINKS.gemini, icon: Sparkles, tone: 'bg-[#E7E3F3] text-[#4E3A85]' },
  { label: 'Sign Out', href: STUDENT_LINKS.classSignOut, icon: LogOut, tone: 'bg-[#F2E6DA] text-[#8E4A1B]' },
];

const VISUAL_PAGES = [
  {
    title: 'NCEA & NZQA Guide',
    caption: 'NCEA Explorer, Toolbox and NZQA',
    to: '/students/ncea',
    image: WSC_MEDIA.campusMain,
  },
  {
    title: 'School-Wide Events',
    caption: 'Interactive calendar and term dates',
    to: '/students/events',
    image: WSC_MEDIA.sportsAwards,
  },
  {
    title: 'Helpful Links',
    caption: 'Courses, bell times, maps and clubs',
    to: '/students/helpful-links',
    image: WSC_MEDIA.campusExterior3,
  },
  {
    title: 'Key Contacts',
    caption: 'Heads of House, guidance and nurses',
    to: '/students/key-contacts',
    image: WSC_MEDIA.campusOurSchool,
  },
  {
    title: 'Library & E-Books',
    caption: 'Catalogue and Wheelers e-library',
    to: '/students/library',
    image: WSC_MEDIA.campusLibrary,
  },
  {
    title: 'Lit/Num Exam Info',
    caption: 'Past CAA papers and exam login',
    to: '/students/litnum-exams',
    image: WSC_MEDIA.libraryWeek,
  },
];

const QUICK_LINKS_BAR = [
  { label: '2026 NCEA Timetable', href: STUDENT_LINKS.nzqaExamTimetable2026 },
  { label: 'Extension Request', href: STUDENT_LINKS.extensionRequestForm },
  { label: 'AI Guidelines', href: STUDENT_LINKS.aiGuidelines },
  { label: 'Connect to Wi-Fi', href: STUDENT_LINKS.wifiGuide },
  { label: 'NCEA Exam Slides', href: STUDENT_LINKS.nceaExamInfoSlides },
];

/**
 * Calm, modern New-Tab-inspired WSCW Student Landing Page (/students).
 * Spacious layout, authentic campus photography, quick app dock, live What's On Today,
 * and rotating Student Work Showcase with minimal motion.
 */
export function StudentHomePage() {
  const [showSafetySlides, setShowSafetySlides] = useState(false);
  const todayLabel = formatReadableDate(getAucklandTodayIso());

  useEffect(() => {
    document.title = 'Student Hub | Western Springs College';
  }, []);

  return (
    <div className="bg-[#F1F3EE] min-h-screen">
      {/* 1. Serene New-Tab Hero Banner with Floating App Dock */}
      <section className="relative bg-[#0B261A] overflow-hidden">
        <img
          src={WSC_MEDIA.campusBanner}
          alt="Western Springs College campus"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-50"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(11,38,26,0.45) 0%, rgba(11,38,26,0.58) 55%, rgba(11,38,26,0.86) 100%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1160px] px-4 sm:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16 text-center">
          <p className="text-xs sm:text-sm font-medium text-[#EED06B]">{todayLabel}</p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#F4F5F0]">
            Kia ora, Springs
          </h1>

          {/* Clean New-Tab App Dock */}
          <div className="mt-8 sm:mt-10 mx-auto max-w-3xl rounded-3xl bg-[#F9FAF7]/92 backdrop-blur-md p-3 sm:p-4 shadow-[0_20px_50px_-18px_rgba(11,38,26,0.45)]">
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5 sm:gap-2">
              {NEW_TAB_APPS.map((app) => {
                const Icon = app.icon;
                return (
                  <a
                    key={app.label}
                    href={app.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col items-center gap-2 rounded-2xl py-3 px-1.5 hover:bg-[#E6EDE8]/80 transition-colors duration-150"
                  >
                    <span
                      className={`h-11 w-11 rounded-2xl inline-flex items-center justify-center ${app.tone}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-[11.5px] font-semibold text-[#0B261A] group-hover:text-[#0A6E3B] transition-colors">
                      {app.label}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quiet Top-Level Student Navigation */}
          <nav
            aria-label="Student Hub Pages"
            className="mt-6 flex flex-wrap items-center justify-center gap-2"
          >
            <Link
              to="/students/ncea"
              className="rounded-full bg-[#F9FAF7]/14 hover:bg-[#F9FAF7]/24 backdrop-blur-md px-4 py-1.5 text-xs font-medium text-[#F4F5F0] transition-colors"
            >
              NCEA Guide
            </Link>
            <Link
              to="/students/events"
              className="rounded-full bg-[#F9FAF7]/14 hover:bg-[#F9FAF7]/24 backdrop-blur-md px-4 py-1.5 text-xs font-medium text-[#F4F5F0] transition-colors"
            >
              School Events
            </Link>
            <Link
              to="/students/helpful-links"
              className="rounded-full bg-[#F9FAF7]/14 hover:bg-[#F9FAF7]/24 backdrop-blur-md px-4 py-1.5 text-xs font-medium text-[#F4F5F0] transition-colors"
            >
              Helpful Links
            </Link>
            <Link
              to="/students/key-contacts"
              className="rounded-full bg-[#F9FAF7]/14 hover:bg-[#F9FAF7]/24 backdrop-blur-md px-4 py-1.5 text-xs font-medium text-[#F4F5F0] transition-colors"
            >
              Key Contacts
            </Link>
            <Link
              to="/students/te-reo-maori"
              className="rounded-full bg-[#F9FAF7]/14 hover:bg-[#F9FAF7]/24 backdrop-blur-md px-4 py-1.5 text-xs font-medium text-[#EED06B] transition-colors"
            >
              Te Reo Māori
            </Link>
          </nav>
        </div>
      </section>

      {/* Main Serene Content Area */}
      <div className="mx-auto max-w-[1160px] px-4 sm:px-8 py-10 sm:py-14 space-y-12">
        {/* 2. Calm Centerpiece: Rotating Student Work Gallery + What's On Today */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7">
            <StudentWorkCarousel />
          </div>
          <div className="lg:col-span-5">
            <WhatsOnTodayCard compact />
          </div>
        </section>

        {/* 3. Visual Photo Cards for All Student Pages */}
        <section aria-label="Student Hub Pages">
          <h2 className="font-display text-lg sm:text-xl font-bold text-[#0B261A] mb-5">
            Explore student pages
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {VISUAL_PAGES.map((card) => (
              <Link
                key={card.to}
                to={card.to}
                className="group relative aspect-[16/10] rounded-3xl overflow-hidden bg-[#0B261A] shadow-[0_12px_30px_-16px_rgba(11,38,26,0.28)]"
              >
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-103"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(11,38,26,0.06) 0%, rgba(11,38,26,0.78) 100%)',
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <h3 className="font-display text-lg font-bold text-[#F9FAF7] leading-snug">
                    {card.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#D4E3D8]/90">{card.caption}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 4. Quiet Row of Everyday Resources & Staying Safe Online */}
        <section className="surface-card rounded-3xl p-6 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-display text-sm font-bold text-[#0B261A]">
              Everyday guides and forms
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {QUICK_LINKS_BAR.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#F1F3EE] hover:bg-[#E6EDE8] px-3.5 py-2 text-xs font-medium text-[#0B261A] transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => setShowSafetySlides((s) => !s)}
                className="rounded-full bg-[#E6EDE8] hover:bg-[#DCE7DF] px-3.5 py-2 text-xs font-semibold text-[#0A6E3B] transition-colors cursor-pointer"
              >
                {showSafetySlides ? 'Hide online safety slides' : 'Staying safe online'}
              </button>
            </div>
          </div>

          {showSafetySlides && (
            <div className="rounded-2xl overflow-hidden bg-[#0B261A] aspect-[16/9]">
              <iframe
                src={STUDENT_LINKS.stayingSafeOnlineSlides}
                title="Staying safe online: who can help me?"
                className="w-full h-full border-0"
                allowFullScreen
              />
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
