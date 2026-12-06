import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  BookOpen,
  Calculator,
  CalendarClock,
  ClipboardCheck,
  FileText,
  GraduationCap,
  Laptop,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { StudentHubShell } from '../../components/StudentHubShell';
import { STUDENT_LINKS } from '../../data/studentPortal';
import { WSC_MEDIA } from '../../config/media';

const NZQA_RESOURCES = [
  {
    title: 'NZQA Learner Home',
    description: 'View your Record of Achievement, results, and entries.',
    href: STUDENT_LINKS.nzqaLearnerHome,
    icon: GraduationCap,
  },
  {
    title: 'Personal Exam Timetable',
    description: 'Check your personal external exam dates and sessions.',
    href: STUDENT_LINKS.nzqaPersonalTimetable,
    icon: CalendarClock,
  },
  {
    title: 'NZQA Digital Exams (EVE)',
    description: 'Access NZQA digital exams and online practice sessions.',
    href: STUDENT_LINKS.nzqaDigitalEve,
    icon: Laptop,
  },
  {
    title: 'Past Exams & Exemplars',
    description: 'Download official past papers, schedules, and exemplars.',
    href: STUDENT_LINKS.nzqaPastExams,
    icon: FileText,
  },
  {
    title: 'UE Approved Subjects',
    description: 'See which Level 3 subjects count toward University Entrance.',
    href: STUDENT_LINKS.nzqaUeSubjects,
    icon: Award,
  },
  {
    title: 'NZQA Official Website',
    description: 'Full NZQA qualification rules, derived grades, and updates.',
    href: STUDENT_LINKS.nzqaMain,
    icon: BookOpen,
  },
];

const WSCW_NCEA_TOOLS = [
  {
    title: '2026 NZQA Exam Timetable',
    description: 'Official 2026 national NCEA and Scholarship exam dates PDF.',
    href: STUDENT_LINKS.nzqaExamTimetable2026,
    icon: CalendarClock,
  },
  {
    title: 'WSCW NCEA Exam Slides',
    description: 'Exam rules, derived grades, and what to bring on exam day.',
    href: STUDENT_LINKS.nceaExamInfoSlides,
    icon: FileText,
  },
  {
    title: 'Extension Request Form',
    description: 'Apply for an internal assessment deadline extension.',
    href: STUDENT_LINKS.extensionRequestForm,
    icon: ClipboardCheck,
  },
  {
    title: 'AI Guidelines & Traffic Light',
    description: 'Official WSCW guide to responsible AI use in assessments.',
    href: STUDENT_LINKS.aiGuidelines,
    icon: ShieldCheck,
  },
];

export function StudentNceaPage() {
  useEffect(() => {
    document.title = 'NCEA & NZQA Guide | WSCW Student Hub';
  }, []);

  return (
    <StudentHubShell
      title="NCEA & NZQA Guide"
      subtitle="Plan your WSCW subjects and credits, open the NCEA Toolbox, and jump straight to official NZQA portals."
      heroImage={WSC_MEDIA.campusMain}
      actions={
        <a
          href={STUDENT_LINKS.nceaExplorer}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-[#D9AC26] hover:bg-[#EED06B] text-[#0B261A] px-5 py-2 text-xs font-semibold transition-colors"
        >
          Open WSCW NCEA Explorer
        </a>
      }
    >
      <div className="space-y-10">
        {/* 1. Spotlight: WSCW NCEA Explorer & WSCW NCEA Toolbox */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 rounded-3xl bg-[#0B261A] text-[#F4F5F0] p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <span className="h-11 w-11 rounded-2xl bg-[#D9AC26]/20 text-[#EED06B] inline-flex items-center justify-center mb-5">
                <Calculator className="h-5 w-5" />
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F9FAF7]">
                WSCW NCEA Explorer
              </h2>
              <p className="mt-3 text-sm text-[#D4E3D8]/90 leading-relaxed max-w-xl">
                Interactive NCEA planner built around Western Springs College and Ngā Puna o Waiōrea
                courses. Build a Year 11 to 13 timetable, test Certificate and Course Endorsements,
                calculate University Rank Scores, and browse NCEA rules.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={STUDENT_LINKS.nceaExplorer}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#D9AC26] hover:bg-[#EED06B] text-[#0B261A] px-5 py-2.5 text-sm font-semibold transition-colors"
              >
                Launch NCEA Explorer
              </a>
              <Link
                to="/learning/senior-ncea"
                className="rounded-full bg-white/10 hover:bg-white/18 text-[#F4F5F0] px-4 py-2.5 text-xs font-medium transition-colors"
              >
                Senior NCEA Info
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 surface-card rounded-3xl p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <span className="h-11 w-11 rounded-2xl bg-[#E6EDE8] text-[#0A6E3B] inline-flex items-center justify-center mb-5">
                <Wrench className="h-5 w-5" />
              </span>
              <h2 className="font-display text-2xl font-bold text-[#0B261A]">
                WSCW NCEA Toolbox
              </h2>
              <p className="mt-3 text-sm text-[#4D5B53] leading-relaxed">
                School policies for authenticity, resubmissions, further assessment opportunities,
                special assessment conditions, and exam preparation.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <a
                href={STUDENT_LINKS.nceaToolbox}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#0A6E3B] hover:bg-[#0B261A] text-[#F9FAF7] px-5 py-2.5 text-sm font-semibold transition-colors"
              >
                Open NCEA Toolbox
              </a>
              <Link
                to="/students/litnum-exams"
                className="rounded-full bg-[#E6EDE8] hover:bg-[#DCE7DF] text-[#0B261A] px-4 py-2.5 text-xs font-semibold transition-colors"
              >
                Lit/Num Exams
              </Link>
            </div>
          </div>
        </section>

        {/* 2. WSCW Forms & Course Books */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#0B261A]">
              WSCW exam guides and forms
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {WSCW_NCEA_TOOLS.map((tool) => {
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
                    <p className="mt-1 text-xs text-[#4D5B53] leading-relaxed">
                      {tool.description}
                    </p>
                  </a>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#0B261A]">
              Senior course books
            </h2>
            <div className="surface-card rounded-3xl p-5 space-y-2.5">
              {[
                { label: 'Year 11 Course Book', count: '28 subjects', to: '/learning/courses/year-11' },
                { label: 'Year 12 NCEA Level 2 Book', count: '38 subjects', to: '/learning/courses/year-12' },
                { label: 'Year 13 NCEA Level 3 Book', count: '39 subjects', to: '/learning/courses/year-13' },
              ].map((book) => (
                <Link
                  key={book.to}
                  to={book.to}
                  className="group block rounded-2xl bg-[#F1F3EE] hover:bg-[#E6EDE8] px-4 py-3.5 transition-colors"
                >
                  <p className="font-display text-sm font-bold text-[#0B261A] group-hover:text-[#0A6E3B] transition-colors">
                    {book.label}
                  </p>
                  <p className="text-xs text-[#4D5B53] mt-0.5">{book.count}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Official NZQA Portals */}
        <section className="space-y-4">
          <h2 className="font-display text-lg font-bold text-[#0B261A]">
            Official NZQA resources
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {NZQA_RESOURCES.map((res) => {
              const Icon = res.icon;
              return (
                <a
                  key={res.title}
                  href={res.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group surface-card rounded-2xl p-5 hover:bg-[#E6EDE8]/65 transition-colors"
                >
                  <span className="h-9 w-9 rounded-xl bg-[#E6EDE8] text-[#0A6E3B] inline-flex items-center justify-center mb-3.5">
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <h3 className="font-display text-base font-bold text-[#0B261A] group-hover:text-[#0A6E3B] transition-colors">
                    {res.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#4D5B53] leading-relaxed">{res.description}</p>
                </a>
              );
            })}
          </div>
        </section>
      </div>
    </StudentHubShell>
  );
}
