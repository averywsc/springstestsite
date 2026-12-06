import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarClock,
  FolderOpen,
  GraduationCap,
  Laptop,
  Presentation,
} from 'lucide-react';
import { StudentHubShell } from '../../components/StudentHubShell';
import { STUDENT_LINKS } from '../../data/studentPortal';

export function StudentLitNumPage() {
  useEffect(() => {
    document.title = 'Lit/Num (CAA) Exam Info | WSCW Student Hub';
  }, []);

  return (
    <StudentHubShell
      eyebrow="NCEA Co-Requisite"
      title="Literacy & Numeracy Exam Info"
      subtitle="Everything you need to prepare for the Common Assessment Activity (CAA) Reading, Writing, and Numeracy digital exams."
      actions={
        <Link
          to="/students/ncea"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#D9AC26] hover:bg-[#EED06B] text-[#0B261A] px-4 py-2 text-xs font-semibold transition-colors"
        >
          <GraduationCap className="h-3.5 w-3.5" />
          Full NCEA Guide
        </Link>
      }
    >
      <div className="space-y-8">
        {/* Top Action Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a
            href={STUDENT_LINKS.litNumPastExams}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl bg-[#0B261A] text-[#F4F5F0] p-6 flex flex-col justify-between"
          >
            <div>
              <span className="h-10 w-10 rounded-xl bg-[#D9AC26]/20 text-[#EED06B] inline-flex items-center justify-center mb-4">
                <FolderOpen className="h-5 w-5" />
              </span>
              <h2 className="font-display text-lg font-bold text-[#F9FAF7]">
                Past Literacy &amp; Numeracy Exams
              </h2>
              <p className="mt-1.5 text-xs text-[#D4E3D8]/85 leading-relaxed">
                Practice Reading, Writing, and Numeracy CAA past papers in the official WSCW Google
                Drive folder.
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#EED06B]">
              Open Drive Folder
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>

          <a
            href={STUDENT_LINKS.caaExamLoginBackup}
            target="_blank"
            rel="noopener noreferrer"
            className="group surface-card p-6 flex flex-col justify-between hover:shadow-[0_0_0_1px_rgba(10,110,59,0.22),0_12px_28px_-12px_rgba(11,38,26,0.14)] transition-shadow duration-150"
          >
            <div>
              <span className="h-10 w-10 rounded-xl bg-[#E6EDE8] text-[#0A6E3B] inline-flex items-center justify-center mb-4">
                <Laptop className="h-5 w-5" />
              </span>
              <h2 className="font-display text-lg font-bold text-[#0B261A] group-hover:text-[#0A6E3B] transition-colors">
                CAA Exam Login Backup Page
              </h2>
              <p className="mt-1.5 text-xs text-[#4D5B53] leading-relaxed">
                Direct backup login link for NZQA Assessment Master if the main exam link is slow on
                exam day.
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A6E3B]">
              Open CAA Login
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>

          <a
            href={STUDENT_LINKS.litNumWorkshops}
            target="_blank"
            rel="noopener noreferrer"
            className="group surface-card p-6 flex flex-col justify-between hover:shadow-[0_0_0_1px_rgba(10,110,59,0.22),0_12px_28px_-12px_rgba(11,38,26,0.14)] transition-shadow duration-150"
          >
            <div>
              <span className="h-10 w-10 rounded-xl bg-[#E6EDE8] text-[#0A6E3B] inline-flex items-center justify-center mb-4">
                <CalendarClock className="h-5 w-5" />
              </span>
              <h2 className="font-display text-lg font-bold text-[#0B261A] group-hover:text-[#0A6E3B] transition-colors">
                Workshops Schedule
              </h2>
              <p className="mt-1.5 text-xs text-[#4D5B53] leading-relaxed">
                Drop-in Literacy &amp; Numeracy preparation workshops run by WSCW teachers before
                assessment windows.
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A6E3B]">
              View Workshop Times
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>
        </section>

        {/* Embedded CAA Exams: Need to Know Presentation */}
        <section className="surface-card p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <span className="h-9 w-9 rounded-xl bg-[#E6EDE8] text-[#0A6E3B] inline-flex items-center justify-center">
                <Presentation className="h-4.5 w-4.5" />
              </span>
              <div>
                <h2 className="font-display text-base sm:text-lg font-bold text-[#0B261A]">
                  CAA Exams: Need to Know
                </h2>
                <p className="text-xs text-[#4D5B53]">
                  Device setup, exam day checklist, and what to expect in Reading, Writing &amp; Numeracy
                </p>
              </div>
            </div>

            <Link
              to="/students/ncea"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0A6E3B] hover:underline"
            >
              See NCEA Co-requisite rules
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="rounded-xl overflow-hidden bg-[#0B261A] aspect-[16/9]">
            <iframe
              src={STUDENT_LINKS.caaNeedToKnowSlides}
              title="CAA Exams: Need to Know"
              className="w-full h-full border-0"
              allowFullScreen
            />
          </div>
        </section>
      </div>
    </StudentHubShell>
  );
}
