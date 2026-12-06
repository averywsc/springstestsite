import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Headphones } from 'lucide-react';
import { StudentHubShell } from '../../components/StudentHubShell';
import { WhatsOnTodayCard } from '../../components/WhatsOnTodayCard';
import { STUDENT_LINKS } from '../../data/studentPortal';
import { WSC_MEDIA } from '../../config/media';

export function StudentLibraryPage() {
  useEffect(() => {
    document.title = 'Library & E-Books | WSCW Student Hub';
  }, []);

  return (
    <StudentHubShell
      title="Library & E-Books"
      subtitle="Search the Western Springs College catalogue, borrow Wheelers e-books, and find reading tools."
      heroImage={WSC_MEDIA.campusLibrary}
      actions={
        <Link
          to="/learning/library"
          className="rounded-full bg-[#F9FAF7]/15 hover:bg-[#F9FAF7]/25 backdrop-blur-md text-[#F4F5F0] px-4 py-2 text-xs font-medium transition-colors"
        >
          About the Library
        </Link>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a
              href={STUDENT_LINKS.libraryCatalogue}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-3xl bg-[#0B261A] hover:bg-[#0F3323] text-[#F4F5F0] p-6 sm:p-7 flex flex-col justify-between transition-colors"
            >
              <div>
                <span className="h-11 w-11 rounded-2xl bg-[#D9AC26]/20 text-[#EED06B] inline-flex items-center justify-center mb-4">
                  <BookOpen className="h-5 w-5" />
                </span>
                <h2 className="font-display text-xl font-bold text-[#F9FAF7]">
                  Library Catalogue
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-[#D4E3D8]/85 leading-relaxed">
                  Search books, graphic novels, and study guides on the WSCW Accessit dashboard.
                </p>
              </div>
              <span className="mt-6 text-xs font-semibold text-[#EED06B]">
                Open Accessit Library
              </span>
            </a>

            <a
              href={STUDENT_LINKS.eLibraryWheelers}
              target="_blank"
              rel="noopener noreferrer"
              className="group surface-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between hover:bg-[#E6EDE8]/65 transition-colors"
            >
              <div>
                <span className="h-11 w-11 rounded-2xl bg-[#E6EDE8] text-[#0A6E3B] inline-flex items-center justify-center mb-4">
                  <Headphones className="h-5 w-5" />
                </span>
                <h2 className="font-display text-xl font-bold text-[#0B261A] group-hover:text-[#0A6E3B] transition-colors">
                  Wheelers E-Library
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-[#4D5B53] leading-relaxed">
                  Borrow e-books and audiobooks anytime with your school login.
                </p>
              </div>
              <span className="mt-6 text-xs font-semibold text-[#0A6E3B]">Open E-Library</span>
            </a>
          </div>

          <div className="surface-card rounded-3xl p-6 flex flex-wrap items-center justify-between gap-3">
            <p className="font-display text-sm font-bold text-[#0B261A]">Reading and study help</p>
            <div className="flex flex-wrap gap-2">
              <a
                href={STUDENT_LINKS.readAndWriteHelp}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#F1F3EE] hover:bg-[#E6EDE8] px-3.5 py-2 text-xs font-medium text-[#0B261A] transition-colors"
              >
                Google Read&amp;Write
              </a>
              <a
                href={STUDENT_LINKS.digitalStudyTips}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#F1F3EE] hover:bg-[#E6EDE8] px-3.5 py-2 text-xs font-medium text-[#0B261A] transition-colors"
              >
                Digital Study Tips
              </a>
              <Link
                to="/learning/library"
                className="rounded-full bg-[#E6EDE8] hover:bg-[#DCE7DF] px-3.5 py-2 text-xs font-semibold text-[#0A6E3B] transition-colors"
              >
                Library Hours
              </Link>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <WhatsOnTodayCard compact />
        </div>
      </div>
    </StudentHubShell>
  );
}
