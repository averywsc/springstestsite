import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Briefcase,
  Clock,
  Compass,
  FileCheck2,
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
import { WSC_MEDIA } from '../../config/media';

const SCHOOL_SITE_LINKS = [
  {
    title: 'Bell Times',
    description: 'Daily periods, whānau time, and Wednesday late start.',
    to: '/student-life/bell-times',
    icon: Clock,
  },
  {
    title: 'Campus Maps',
    description: '2026 site map and floor plans across all buildings.',
    to: '/student-life/campus-maps',
    icon: Map,
  },
  {
    title: 'Course Books (Y9 to Y13)',
    description: 'Explore all 177 courses across junior and senior years.',
    to: '/learning/courses/year-9',
    icon: BookOpen,
  },
  {
    title: 'Sport at Springs',
    description: 'Summer and winter sports codes and registration.',
    to: '/student-life/sport',
    icon: Trophy,
  },
  {
    title: 'The Arts & TAPAC',
    description: 'Dance, drama, music, visual arts, and showcases.',
    to: '/student-life/arts',
    icon: Palette,
  },
  {
    title: 'Guidance & Counselling',
    description: 'Wellbeing support, counsellors, and student care.',
    to: '/student-life/guidance-and-counselling',
    icon: HeartHandshake,
  },
  {
    title: 'Houses',
    description: 'Ātea, Kāpura, Moana, Oranga, and Whenua.',
    to: '/student-life/houses',
    icon: Users,
  },
  {
    title: 'BYOD & Devices',
    description: 'Laptop recommendations and classroom setup.',
    to: '/enrolment/byod',
    icon: Laptop,
  },
  {
    title: 'Whānau Info & Policies',
    description: 'Attendance, dress code, and school guidelines.',
    to: '/student-life/whanau-information',
    icon: ShieldCheck,
  },
];

const EXTERNAL_STUDENT_TOOLS = [
  {
    title: 'Sports Teams, Clubs & Groups',
    description: 'Live directory of student clubs and groups to join.',
    href: STUDENT_LINKS.sportsClubsSheet,
    icon: Users,
  },
  {
    title: 'WSC Careers Hub',
    description: 'Uni open days, scholarships, CVs, and Gateway.',
    href: STUDENT_LINKS.careersHub,
    icon: Briefcase,
  },
  {
    title: 'Digital Study Tips',
    description: 'Practical study strategies and revision workflows.',
    href: STUDENT_LINKS.digitalStudyTips,
    icon: Lightbulb,
  },
  {
    title: 'Lit/Num Workshops',
    description: 'Drop-in schedule for Literacy and Numeracy support.',
    href: STUDENT_LINKS.litNumWorkshops,
    icon: FileCheck2,
  },
  {
    title: 'New Student Orientation',
    description: 'Starting out at Western Springs College.',
    href: STUDENT_LINKS.newStudentOrientation,
    icon: Compass,
  },
  {
    title: 'How to Connect to Wi-Fi',
    description: 'Step-by-step guide to joining the school network.',
    href: STUDENT_LINKS.wifiGuide,
    icon: Wifi,
  },
  {
    title: 'Google Read&Write Help',
    description: 'Reading, dictation, and accessibility toolbar tips.',
    href: STUDENT_LINKS.readAndWriteHelp,
    icon: Sparkles,
  },
  {
    title: 'Digital User Agreement',
    description: 'Responsible device and digital citizenship guide.',
    href: STUDENT_LINKS.digitalUserAgreement,
    icon: ShieldCheck,
  },
];

export function StudentHelpfulLinksPage() {
  useEffect(() => {
    document.title = 'Helpful Links | WSCW Student Hub';
  }, []);

  return (
    <StudentHubShell
      title="Helpful Links"
      subtitle="Useful school pages, co-curricular clubs, Careers Hub, and study support."
      heroImage={WSC_MEDIA.campusExterior3}
    >
      <div className="space-y-10">
        <section className="space-y-4">
          <h2 className="font-display text-lg font-bold text-[#0B261A]">
            On the Western Springs College site
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SCHOOL_SITE_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className="group surface-card rounded-2xl p-5 hover:bg-[#E6EDE8]/65 transition-colors"
                >
                  <span className="h-9 w-9 rounded-xl bg-[#E6EDE8] text-[#0A6E3B] inline-flex items-center justify-center mb-3.5">
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <h3 className="font-display text-base font-bold text-[#0B261A] group-hover:text-[#0A6E3B] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#4D5B53] leading-relaxed">{item.description}</p>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-lg font-bold text-[#0B261A]">
            Student tools, clubs and tech help
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {EXTERNAL_STUDENT_TOOLS.map((tool) => {
              const Icon = tool.icon;
              return (
                <a
                  key={tool.title}
                  href={tool.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group surface-card rounded-2xl p-5 hover:bg-[#E6EDE8]/65 transition-colors"
                >
                  <span className="h-9 w-9 rounded-xl bg-[#E6EDE8] text-[#0A6E3B] inline-flex items-center justify-center mb-3.5">
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <h3 className="font-display text-sm font-bold text-[#0B261A] group-hover:text-[#0A6E3B] transition-colors">
                    {tool.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#4D5B53] leading-relaxed">{tool.description}</p>
                </a>
              );
            })}
          </div>
        </section>
      </div>
    </StudentHubShell>
  );
}
