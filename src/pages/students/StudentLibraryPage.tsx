import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BookMarked, BookOpen, Headphones, Lightbulb, Sparkles } from 'lucide-react';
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
      eyebrow="Whare Pukapuka"
      title="Library & E-Books"
      subtitle="Search the physical Western Springs College library catalogue, borrow Wheelers e-books and audiobooks, and access reading & study tools."
      actions={
        <Link
          to="/learning/library"
          className="inline-flex items-center gap-1.5 rounded-full bg-white/12 hover:bg-white/20 text-[#F4F5F0] px-4 py-2 text-xs font-semibold transition-colors"
        >
          About the Library
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      }
    >
      <div className="space-y-8">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Primary Library Platforms */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a
              href={STUDENT_LINKS.libraryCatalogue}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl bg-[#0B261A] text-[#F4F5F0] p-6 flex flex-col justify-between"
            >
              <div>
                <span className="h-11 w-11 rounded-xl bg-[#D9AC26]/20 text-[#EED06B] inline-flex items-center justify-center mb-4">
                  <BookOpen className="h-5 w-5" />
                </span>
                <h2 className="font-display text-xl font-bold text-[#F9FAF7]">
                  School Library Catalogue
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-[#D4E3D8]/85 leading-relaxed">
                  Search books, graphic novels, study guides, and research databases on the WSCW
                  Accessit dashboard.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#EED06B]">
                Open Library Home Page
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>

            <a
              href={STUDENT_LINKS.eLibraryWheelers}
              target="_blank"
              rel="noopener noreferrer"
              className="group surface-card p-6 flex flex-col justify-between hover:shadow-[0_0_0_1px_rgba(10,110,59,0.22),0_14px_32px_-14px_rgba(11,38,26,0.14)] transition-shadow duration-150"
            >
              <div>
                <span className="h-11 w-11 rounded-xl bg-[#E6EDE8] text-[#0A6E3B] inline-flex items-center justify-center mb-4">
                  <Headphones className="h-5 w-5" />
                </span>
                <h2 className="font-display text-xl font-bold text-[#0B261A] group-hover:text-[#0A6E3B] transition-colors">
                  Wheelers E-Library
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-[#4D5B53] leading-relaxed">
                  Borrow e-books and audiobooks 24/7 on your phone, tablet, or laptop with your
                  school login.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A6E3B]">
                Open E-Library
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>

            {/* Library Photo + Study Tools */}
            <div className="sm:col-span-2 surface-card overflow-hidden grid grid-cols-1 sm:grid-cols-12">
              <div className="sm:col-span-5 aspect-[16/10] sm:aspect-auto bg-[#0B261A]">
                <img
                  src={WSC_MEDIA.campusLibrary}
                  alt="Western Springs College Library space"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="sm:col-span-7 p-5 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0A6E3B]">
                    Reading &amp; Study Support
                  </p>
                  <h3 className="font-display text-base font-bold text-[#0B261A] mt-1">
                    Extra tools for research and reading
                  </h3>
                </div>
                <div className="mt-4 space-y-2">
                  <a
                    href={STUDENT_LINKS.readAndWriteHelp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl bg-[#F1F3EE] hover:bg-[#E6EDE8] px-3.5 py-2.5 text-xs font-semibold text-[#0B261A] transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Sparkles className="h-3.5 w-3.5 text-[#0A6E3B]" />
                      Google Read&amp;Write Toolbar Guide
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#0A6E3B]" />
                  </a>
                  <a
                    href={STUDENT_LINKS.digitalStudyTips}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl bg-[#F1F3EE] hover:bg-[#E6EDE8] px-3.5 py-2.5 text-xs font-semibold text-[#0B261A] transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Lightbulb className="h-3.5 w-3.5 text-[#0A6E3B]" />
                      Digital Study Tips Site
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#0A6E3B]" />
                  </a>
                  <Link
                    to="/learning/library"
                    className="flex items-center justify-between rounded-xl bg-[#F1F3EE] hover:bg-[#E6EDE8] px-3.5 py-2.5 text-xs font-semibold text-[#0B261A] transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <BookMarked className="h-3.5 w-3.5 text-[#0A6E3B]" />
                      Library Hours &amp; Information
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#0A6E3B]" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <WhatsOnTodayCard compact />
          </div>
        </section>
      </div>
    </StudentHubShell>
  );
}
