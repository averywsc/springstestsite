import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Clock,
  Compass,
  FileCheck2,
  GraduationCap,
  HeartHandshake,
  Laptop,
  Lightbulb,
  Map,
  Palette,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
  Wifi,
} from 'lucide-react';
import { StudentHubShell } from '../../components/StudentHubShell';
import { STUDENT_LINKS } from '../../data/studentPortal';

const SCHOOL_SITE_LINKS = [
  {
    title: 'Bell Times & Timetables',
    description: 'Period times, whānau time, Wednesday late start, and term schedules.',
    to: '/student-life/bell-times',
    icon: Clock,
  },
  {
    title: 'Campus Maps & Floor Plans',
    description: '2026 campus site map plus room maps for Ken Havill, Waiōrea, and TAPAC.',
    to: '/student-life/campus-maps',
    icon: Map,
  },
  {
    title: 'Course Books (Years 9 to 13)',
    description: 'Browse all 177 courses, subject pathways, and prerequisites across every year.',
    to: '/learning/courses/year-9',
    icon: BookOpen,
  },
  {
    title: 'Sport at Springs',
    description: 'All 33 summer and winter sports codes, trials, and registration details.',
    to: '/student-life/sport',
    icon: Trophy,
  },
  {
    title: 'The Arts & TAPAC',
    description: 'Dance, Drama, Music, Visual Art, showcases, and co-curricular arts groups.',
    to: '/student-life/arts',
    icon: Palette,
  },
  {
    title: 'Guidance & Student Support',
    description: 'Confidential counselling, wellbeing support, and learning centre help.',
    to: '/student-life/guidance-and-counselling',
    icon: HeartHandshake,
  },
  {
    title: 'Houses at Springs',
    description: 'Ātea, Kāpura, Moana, Oranga, and Whenua house system and identity.',
    to: '/student-life/houses',
    icon: Users,
  },
  {
    title: 'BYOD & Devices',
    description: 'Recommended laptops, software, and device requirements for classes.',
    to: '/enrolment/byod',
    icon: Laptop,
  },
  {
    title: 'Whānau Information & Policies',
    description: 'Attendance, uniforms, mobile phone rules, and school policies.',
    to: '/student-life/whanau-information',
    icon: ShieldCheck,
  },
];

const EXTERNAL_STUDENT_TOOLS = [
  {
    title: 'Sports Teams, Clubs & Groups',
    description: 'Live directory of student-led clubs, sports teams, and groups you can join.',
    href: STUDENT_LINKS.sportsClubsSheet,
    icon: Users,
    category: 'Co-Curricular',
  },
  {
    title: 'WSC Careers Hub',
    description: 'University open days, scholarships, CV templates, Gateway, and career pathways.',
    href: STUDENT_LINKS.careersHub,
    icon: Briefcase,
    category: 'Pathways',
  },
  {
    title: 'Digital Study Tips Site',
    description: 'Practical study strategies, note-taking systems, and revision tools for WSCW students.',
    href: STUDENT_LINKS.digitalStudyTips,
    icon: Lightbulb,
    category: 'Study',
  },
  {
    title: 'Literacy & Numeracy Workshops',
    description: 'Weekly workshop timetable for extra support ahead of CAA Literacy & Numeracy exams.',
    href: STUDENT_LINKS.litNumWorkshops,
    icon: FileCheck2,
    category: 'Study',
  },
  {
    title: 'New Student Orientation Info',
    description: 'Everything new students need for their first weeks at Western Springs College.',
    href: STUDENT_LINKS.newStudentOrientation,
    icon: Compass,
    category: 'Orientation',
  },
  {
    title: 'How to Connect to School Wi-Fi',
    description: 'Step-by-step setup slides for connecting laptops and phones to the WSCW network.',
    href: STUDENT_LINKS.wifiGuide,
    icon: Wifi,
    category: 'Tech Help',
  },
  {
    title: 'Google Read&Write Help',
    description: 'Accessibility, text-to-speech, dictation, and reading support toolbar guide.',
    href: STUDENT_LINKS.readAndWriteHelp,
    icon: Sparkles,
    category: 'Accessibility',
  },
  {
    title: 'Digital User Agreement',
    description: 'WSCW digital citizenship expectations and responsible device agreement.',
    href: STUDENT_LINKS.digitalUserAgreement,
    icon: ShieldCheck,
    category: 'Policy',
  },
];

export function StudentHelpfulLinksPage() {
  useEffect(() => {
    document.title = 'Helpful Links | WSCW Student Hub';
  }, []);

  return (
    <StudentHubShell
      eyebrow="Resources & Quick Links"
      title="Helpful Links"
      subtitle="Genuinely useful links to Western Springs College pages, co-curricular clubs, Careers Hub, study support, and school tech setup."
      actions={
        <Link
          to="/students/ncea"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#D9AC26] hover:bg-[#EED06B] text-[#0B261A] px-4 py-2 text-xs font-semibold transition-colors"
        >
          <GraduationCap className="h-3.5 w-3.5" />
          NCEA &amp; NZQA Guide
        </Link>
      }
    >
      <div className="space-y-10">
        {/* 1. Direct Western Springs College Site Pages */}
        <section>
          <div className="inline-flex items-center gap-2.5 mb-3.5">
            <span className="h-[2px] w-4 bg-[#D9AC26]" aria-hidden="true" />
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#0A6E3B]">
              On the Western Springs College Site
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SCHOOL_SITE_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className="group surface-card p-5 flex flex-col justify-between hover:shadow-[0_0_0_1px_rgba(10,110,59,0.22),0_12px_28px_-12px_rgba(11,38,26,0.14)] transition-shadow duration-150"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="h-9 w-9 rounded-xl bg-[#E6EDE8] text-[#0A6E3B] group-hover:bg-[#0A6E3B] group-hover:text-[#F9FAF7] inline-flex items-center justify-center transition-colors duration-150">
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <ArrowRight className="h-4 w-4 text-[#4D5B53]/50 group-hover:text-[#0A6E3B] transition-colors" />
                    </div>
                    <h3 className="font-display text-base font-bold text-[#0B261A] group-hover:text-[#0A6E3B] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#4D5B53] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 2. WSCW Student Tools, Clubs, Careers & Tech */}
        <section>
          <div className="inline-flex items-center gap-2.5 mb-3.5">
            <span className="h-[2px] w-4 bg-[#D9AC26]" aria-hidden="true" />
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#0A6E3B]">
              Student Tools, Clubs &amp; Support
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {EXTERNAL_STUDENT_TOOLS.map((tool) => {
              const Icon = tool.icon;
              return (
                <a
                  key={tool.title}
                  href={tool.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group surface-card p-5 flex flex-col justify-between hover:shadow-[0_0_0_1px_rgba(10,110,59,0.22),0_12px_28px_-12px_rgba(11,38,26,0.14)] transition-shadow duration-150"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="h-9 w-9 rounded-xl bg-[#E6EDE8] text-[#0A6E3B] inline-flex items-center justify-center">
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <span className="rounded-full bg-[#F1F3EE] px-2.5 py-0.5 text-[10px] font-semibold text-[#4D5B53]">
                        {tool.category}
                      </span>
                    </div>
                    <h3 className="font-display text-sm font-bold text-[#0B261A] group-hover:text-[#0A6E3B] transition-colors">
                      {tool.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#4D5B53] leading-relaxed">
                      {tool.description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-[11px] font-semibold text-[#0A6E3B]">
                    Open resource
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              );
            })}
          </div>
        </section>
      </div>
    </StudentHubShell>
  );
}
