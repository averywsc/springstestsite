import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CalendarClock, FolderOpen, Laptop } from 'lucide-react';
import { StudentHubShell } from '../../components/StudentHubShell';
import { STUDENT_LINKS } from '../../data/studentPortal';
import { WSC_MEDIA } from '../../config/media';

export function StudentLitNumPage() {
  useEffect(() => {
    document.title = 'Lit/Num Exam Info | WSCW Student Hub';
  }, []);

  return (
    <StudentHubShell
      title="Literacy & Numeracy Exams"
      subtitle="Past CAA papers, backup exam login, workshop schedule, and exam day slides."
      heroImage={WSC_MEDIA.libraryWeek}
      actions={
        <Link
          to="/students/ncea"
          className="rounded-full bg-[#D9AC26] hover:bg-[#EED06B] text-[#0B261A] px-4 py-2 text-xs font-semibold transition-colors"
        >
          NCEA Guide
        </Link>
      }
    >
      <div className="space-y-8">
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a
            href={STUDENT_LINKS.litNumPastExams}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-3xl bg-[#0B261A] hover:bg-[#0F3323] text-[#F4F5F0] p-6 transition-colors"
          >
            <span className="h-10 w-10 rounded-xl bg-[#D9AC26]/20 text-[#EED06B] inline-flex items-center justify-center mb-4">
              <FolderOpen className="h-5 w-5" />
            </span>
            <h2 className="font-display text-lg font-bold text-[#F9FAF7]">
              Past Literacy &amp; Numeracy Exams
            </h2>
            <p className="mt-1.5 text-xs text-[#D4E3D8]/85 leading-relaxed">
              Practice Reading, Writing, and Numeracy papers in the WSCW Drive folder.
            </p>
          </a>

          <a
            href={STUDENT_LINKS.caaExamLoginBackup}
            target="_blank"
            rel="noopener noreferrer"
            className="group surface-card rounded-3xl p-6 hover:bg-[#E6EDE8]/65 transition-colors"
          >
            <span className="h-10 w-10 rounded-xl bg-[#E6EDE8] text-[#0A6E3B] inline-flex items-center justify-center mb-4">
              <Laptop className="h-5 w-5" />
            </span>
            <h2 className="font-display text-lg font-bold text-[#0B261A] group-hover:text-[#0A6E3B] transition-colors">
              CAA Exam Login Backup
            </h2>
            <p className="mt-1.5 text-xs text-[#4D5B53] leading-relaxed">
              Direct NZQA Assessment Master backup login link for exam day.
            </p>
          </a>

          <a
            href={STUDENT_LINKS.litNumWorkshops}
            target="_blank"
            rel="noopener noreferrer"
            className="group surface-card rounded-3xl p-6 hover:bg-[#E6EDE8]/65 transition-colors"
          >
            <span className="h-10 w-10 rounded-xl bg-[#E6EDE8] text-[#0A6E3B] inline-flex items-center justify-center mb-4">
              <CalendarClock className="h-5 w-5" />
            </span>
            <h2 className="font-display text-lg font-bold text-[#0B261A] group-hover:text-[#0A6E3B] transition-colors">
              Workshops Schedule
            </h2>
            <p className="mt-1.5 text-xs text-[#4D5B53] leading-relaxed">
              Drop-in Literacy and Numeracy preparation workshops at WSCW.
            </p>
          </a>
        </section>

        <section className="surface-card rounded-3xl p-5 sm:p-6">
          <h2 className="font-display text-base sm:text-lg font-bold text-[#0B261A] mb-4">
            CAA Exams: Need to Know
          </h2>
          <div className="rounded-2xl overflow-hidden bg-[#0B261A] aspect-[16/9]">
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
