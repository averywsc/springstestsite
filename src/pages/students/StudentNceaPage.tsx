import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Calculator,
  CalendarClock,
  ClipboardCheck,
  FileCheck2,
  FileText,
  GraduationCap,
  Laptop,
  ShieldCheck,
  SlidersHorizontal,
  Wrench,
} from 'lucide-react';
import { StudentHubShell } from '../../components/StudentHubShell';
import { STUDENT_LINKS } from '../../data/studentPortal';

const NZQA_RESOURCES = [
  {
    title: 'NZQA Learner Home',
    description: 'Check your official Record of Achievement, results, entries, and personal details.',
    href: STUDENT_LINKS.nzqaLearnerHome,
    icon: GraduationCap,
  },
  {
    title: 'Personal Exam Timetable',
    description: 'View your personalised NZQA end-of-year external exam dates, sessions, and rooming.',
    href: STUDENT_LINKS.nzqaPersonalTimetable,
    icon: CalendarClock,
  },
  {
    title: 'NZQA Digital Exams (EVE)',
    description: 'Log in to the official NZQA digital examination platform and practice digital exams.',
    href: STUDENT_LINKS.nzqaDigitalEve,
    icon: Laptop,
  },
  {
    title: 'Past Exams & Exemplars',
    description: 'Download official NZQA past exam papers, assessment schedules, and graded exemplars.',
    href: STUDENT_LINKS.nzqaPastExams,
    icon: FileText,
  },
  {
    title: 'UE Approved Subjects List',
    description: 'Check which Level 3 subjects count toward University Entrance (3 approved subjects with 14+ credits).',
    href: STUDENT_LINKS.nzqaUeSubjects,
    icon: Award,
  },
  {
    title: 'NZQA Official Website',
    description: 'Full NZQA qualification rules, derived grades, special assessment conditions, and updates.',
    href: STUDENT_LINKS.nzqaMain,
    icon: BookOpen,
  },
];

const WSCW_NCEA_TOOLS = [
  {
    title: '2026 NZQA Exam Timetable (PDF)',
    description: 'Complete national NCEA & Scholarship examination timetable for 2026.',
    href: STUDENT_LINKS.nzqaExamTimetable2026,
    icon: CalendarClock,
  },
  {
    title: 'WSCW NCEA Exam Information',
    description: 'School presentation covering exam rules, derived grades, and what to bring.',
    href: STUDENT_LINKS.nceaExamInfoSlides,
    icon: FileText,
  },
  {
    title: 'Extension Request Form',
    description: 'Apply for an internal assessment deadline extension at Western Springs College.',
    href: STUDENT_LINKS.extensionRequestForm,
    icon: ClipboardCheck,
  },
  {
    title: 'AI Guidelines & Traffic Light System',
    description: 'Official WSCW guidance on acceptable AI use across coursework and assessments.',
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
      eyebrow="Senior Pathways & Qualifications"
      title="NCEA & NZQA Guide"
      subtitle="Plan your WSCW timetable, simulate endorsements and University Rank Scores, open the WSCW NCEA Toolbox, and access official NZQA portals in one place."
      actions={
        <a
          href={STUDENT_LINKS.nceaExplorer}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#D9AC26] hover:bg-[#EED06B] text-[#0B261A] px-4 py-2 text-xs font-semibold transition-colors"
        >
          Open WSCW NCEA Explorer
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      }
    >
      <div className="space-y-8">
        {/* 1. Primary Featured Tools: WSCW NCEA Explorer + WSCW Student NCEA Toolbox */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* WSCW NCEA Explorer (averywsc.github.io/nceaexp) */}
          <div className="lg:col-span-7 rounded-2xl bg-[#0B261A] text-[#F4F5F0] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#D9AC26]/20 px-3 py-1 text-[11px] font-semibold text-[#EED06B]">
                  <Calculator className="h-3.5 w-3.5" />
                  Interactive WSCW Tool
                </span>
                <span className="text-[11px] text-[#D4E3D8]/70">averywsc.github.io/nceaexp</span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F9FAF7] leading-tight">
                WSCW NCEA Explorer
              </h2>
              <p className="mt-3 text-sm text-[#D4E3D8]/88 leading-relaxed">
                An interactive NCEA planning guide built specifically around Western Springs College
                and Ngā Puna o Waiōrea courses and NZQA rules. Build your Year 11 to 13 timetable,
                check every standard, and see exactly what you need for endorsements and university.
              </p>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-xl bg-white/8 px-3.5 py-2.5 flex items-center gap-2.5">
                  <SlidersHorizontal className="h-4 w-4 text-[#EED06B] shrink-0" />
                  <span>WSCW Course &amp; Credit Timetable Builder</span>
                </div>
                <div className="rounded-xl bg-white/8 px-3.5 py-2.5 flex items-center gap-2.5">
                  <Award className="h-4 w-4 text-[#EED06B] shrink-0" />
                  <span>Certificate &amp; Course Endorsement Simulator</span>
                </div>
                <div className="rounded-xl bg-white/8 px-3.5 py-2.5 flex items-center gap-2.5">
                  <Calculator className="h-4 w-4 text-[#EED06B] shrink-0" />
                  <span>University Entrance &amp; Rank Score Calculator</span>
                </div>
                <div className="rounded-xl bg-white/8 px-3.5 py-2.5 flex items-center gap-2.5">
                  <BookOpen className="h-4 w-4 text-[#EED06B] shrink-0" />
                  <span>Assessment Rules, Derived Grades &amp; Glossary</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={STUDENT_LINKS.nceaExplorer}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#D9AC26] hover:bg-[#EED06B] text-[#0B261A] px-5 py-2.5 text-sm font-semibold transition-colors"
              >
                Launch WSCW NCEA Explorer
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link
                to="/learning/senior-ncea"
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/18 text-[#F4F5F0] px-4 py-2.5 text-xs font-semibold transition-colors"
              >
                Senior NCEA Info
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* WSCW Student NCEA Toolbox */}
          <div className="lg:col-span-5 surface-card p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="h-10 w-10 rounded-xl bg-[#E6EDE8] text-[#0A6E3B] inline-flex items-center justify-center">
                  <Wrench className="h-5 w-5" />
                </span>
                <span className="rounded-full bg-[#E6EDE8] px-3 py-1 text-[11px] font-semibold text-[#0A6E3B]">
                  Official WSCW Site
                </span>
              </div>

              <h2 className="font-display text-2xl font-bold text-[#0B261A]">
                WSCW Student NCEA Toolbox
              </h2>
              <p className="mt-2.5 text-sm text-[#4D5B53] leading-relaxed">
                The school&apos;s central NCEA Toolbox covering assessment policies, authenticity,
                resubmission and further assessment opportunity rules, special assessment conditions,
                and NZQA checklists.
              </p>

              <div className="mt-5 space-y-2">
                <Link
                  to="/students/litnum-exams"
                  className="group flex items-center justify-between rounded-xl bg-[#F1F3EE] hover:bg-[#E6EDE8] px-4 py-3 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <FileCheck2 className="h-4 w-4 text-[#0A6E3B]" />
                    <span className="text-xs font-semibold text-[#0B261A]">
                      Lit/Num (CAA) Co-requisite Exam Info
                    </span>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-[#0A6E3B]" />
                </Link>
                <Link
                  to="/learning/ncea-and-scholarships"
                  className="group flex items-center justify-between rounded-xl bg-[#F1F3EE] hover:bg-[#E6EDE8] px-4 py-3 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <Award className="h-4 w-4 text-[#0A6E3B]" />
                    <span className="text-xs font-semibold text-[#0B261A]">
                      NCEA &amp; New Zealand Scholarship Guide
                    </span>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-[#0A6E3B]" />
                </Link>
              </div>
            </div>

            <div className="mt-6">
              <a
                href={STUDENT_LINKS.nceaToolbox}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0A6E3B] hover:bg-[#0B261A] text-[#F9FAF7] px-5 py-2.5 text-sm font-semibold transition-colors"
              >
                Open WSCW NCEA Toolbox
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        {/* 2. WSCW Assessment Forms & Course Handbooks */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="h-[2px] w-4 bg-[#D9AC26]" aria-hidden="true" />
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#0A6E3B]">
                WSCW Exam &amp; Assessment Essentials
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {WSCW_NCEA_TOOLS.map((tool) => {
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
                        <ArrowUpRight className="h-4 w-4 text-[#4D5B53]/50 group-hover:text-[#0A6E3B] transition-colors" />
                      </div>
                      <h3 className="font-display text-sm font-bold text-[#0B261A] group-hover:text-[#0A6E3B] transition-colors">
                        {tool.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#4D5B53] leading-relaxed">
                        {tool.description}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="h-[2px] w-4 bg-[#D9AC26]" aria-hidden="true" />
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#0A6E3B]">
                Senior Course Handbooks
              </h2>
            </div>
            <div className="surface-card p-5 space-y-2.5">
              {[
                { label: 'Year 11 Course Book', count: '28 subjects', to: '/learning/courses/year-11' },
                { label: 'Year 12 (NCEA Level 2) Course Book', count: '38 subjects', to: '/learning/courses/year-12' },
                { label: 'Year 13 (NCEA Level 3) Course Book', count: '39 subjects', to: '/learning/courses/year-13' },
              ].map((book) => (
                <Link
                  key={book.to}
                  to={book.to}
                  className="group flex items-center justify-between rounded-xl bg-[#F1F3EE] hover:bg-[#E6EDE8] px-4 py-3.5 transition-colors"
                >
                  <div>
                    <p className="font-display text-sm font-bold text-[#0B261A] group-hover:text-[#0A6E3B] transition-colors">
                      {book.label}
                    </p>
                    <p className="text-xs text-[#4D5B53]">{book.count}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#0A6E3B]" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Official NZQA Portals & Resources */}
        <section>
          <div className="inline-flex items-center gap-2.5 mb-3.5">
            <span className="h-[2px] w-4 bg-[#D9AC26]" aria-hidden="true" />
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#0A6E3B]">
              Official NZQA Resources
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {NZQA_RESOURCES.map((res) => {
              const Icon = res.icon;
              return (
                <a
                  key={res.title}
                  href={res.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group surface-card p-5 flex flex-col justify-between hover:shadow-[0_0_0_1px_rgba(10,110,59,0.22),0_12px_28px_-12px_rgba(11,38,26,0.14)] transition-shadow duration-150"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="h-9 w-9 rounded-xl bg-[#E6EDE8] text-[#0A6E3B] group-hover:bg-[#0A6E3B] group-hover:text-[#F9FAF7] inline-flex items-center justify-center transition-colors duration-150">
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#4D5B53]/50 group-hover:text-[#0A6E3B] transition-colors" />
                    </div>
                    <h3 className="font-display text-base font-bold text-[#0B261A] group-hover:text-[#0A6E3B] transition-colors">
                      {res.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#4D5B53] leading-relaxed">
                      {res.description}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </section>
      </div>
    </StudentHubShell>
  );
}
