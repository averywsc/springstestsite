import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, ChevronDown, Download, Search } from 'lucide-react';
import courseBooks from '../data/courseBooks.json';
import { PageHeader } from '../components/PageHeader';
import { RichContent } from '../components/RichContent';
import { EXTERNAL_SERVICES } from '../config/navigation';
import { EASE_SMOOTH } from '../components/Motion';

interface CourseBookPageProps {
  bookSlug:
    | 'year-9-course-selection'
    | 'year-10-course-selection'
    | 'year-11-course-book'
    | 'year-12-ncea-level-2-course-book'
    | 'year-13-ncea-level-3-course-book';
}

const BOOK_TABS = [
  { slug: 'year-9-course-selection', label: 'Year 9', to: '/learning/courses/year-9' },
  { slug: 'year-10-course-selection', label: 'Year 10', to: '/learning/courses/year-10' },
  { slug: 'year-11-course-book', label: 'Year 11', to: '/learning/courses/year-11' },
  { slug: 'year-12-ncea-level-2-course-book', label: 'Year 12 (L2)', to: '/learning/courses/year-12' },
  { slug: 'year-13-ncea-level-3-course-book', label: 'Year 13 (L3)', to: '/learning/courses/year-13' },
] as const;

export function CourseBookPage({ bookSlug }: CourseBookPageProps) {
  const book = (courseBooks as Record<string, any>)[bookSlug];
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [showIntro, setShowIntro] = useState(true);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());

  const activeSubjectParam = searchParams.get('subject');

  useEffect(() => {
    if (activeSubjectParam) {
      setExpandedIds((prev) => new Set(prev).add(activeSubjectParam));
      setTimeout(() => {
        document.getElementById(`subj-${activeSubjectParam}`)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else if (book?.subjects?.length) {
      setExpandedIds(new Set([book.subjects[0].id]));
    }
  }, [bookSlug, activeSubjectParam]);

  const filteredSubjects = useMemo(() => {
    if (!book?.subjects) return [];
    const q = query.trim().toLowerCase();
    if (!q) return book.subjects;
    return book.subjects.filter(
      (s: any) =>
        s.title.toLowerCase().includes(q) ||
        (s.code && s.code.toLowerCase().includes(q)) ||
        s.summary.toLowerCase().includes(q) ||
        s.html.toLowerCase().includes(q)
    );
  }, [book, query]);

  const toggleSubject = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  if (!book) return null;

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Curriculum and Academic Handbook"
        title={book.title.replace('–', '')}
        subtitle={`Complete course descriptions, learning outcomes, assessment standards, and equipment requirements across ${book.subjects.length} subjects (${book.wordCount.toLocaleString()} words preserved from Western Springs College).`}
        breadcrumbs={[
          { label: 'Teaching & Learning', to: '/learning/philosophy' },
          { label: 'Course Books', to: '/learning/senior-ncea' },
          { label: book.title.replace('–', '') },
        ]}
        actions={
          <a
            href={EXTERNAL_SERVICES.nceaHandbookDoc}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#0B3D2E] hover:bg-[#157A56] text-white px-5 py-2.5 text-xs font-semibold transition-colors"
          >
            NCEA Assessment Handbook
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        }
      />

      {/* Pill Year Switcher */}
      <div className="bg-white">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 flex flex-wrap items-center justify-between gap-4 pt-6">
          <div className="flex flex-wrap items-center gap-2">
            {BOOK_TABS.map((tab) => {
              const active = tab.slug === bookSlug;
              return (
                <Link
                  key={tab.slug}
                  to={tab.to}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                    active
                      ? 'bg-[#0B3D2E] text-white shadow-sm'
                      : 'bg-[#F4F7F5] text-[#526059] hover:text-[#0B3D2E] hover:bg-[#EAF0EC]'
                  }`}
                >
                  {tab.label}
                </Link>
              );
            })}
          </div>
          <Link to="/learning/senior-ncea" className="text-xs font-semibold text-[#157A56] hover:underline">
            Senior NCEA Course Information
          </Link>
        </div>
      </div>

      {/* Two-Column Interactive Handbook */}
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Sticky Subject Index */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
            <div className="rounded-2xl bg-[#F4F7F5] p-5">
              <label htmlFor="course-search" className="block text-xs font-semibold text-[#157A56] mb-2.5">
                Filter {book.subjects.length} Subjects
              </label>
              <div className="relative">
                <Search className="h-4 w-4 text-[#7A8882] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="course-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search subject, code, keyword..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm bg-white shadow-xs focus:outline-none focus:ring-2 focus:ring-[#157A56]/30"
                />
              </div>

              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="text-[#526059]">
                  Showing {filteredSubjects.length} of {book.subjects.length}
                </span>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setExpandedIds(new Set(filteredSubjects.map((s: any) => s.id)))}
                    className="text-[#0B3D2E] hover:underline font-semibold cursor-pointer"
                  >
                    Expand all
                  </button>
                  <button
                    type="button"
                    onClick={() => setExpandedIds(new Set())}
                    className="text-[#526059] hover:text-[#111815] cursor-pointer"
                  >
                    Collapse
                  </button>
                </div>
              </div>

              <nav
                aria-label="Subject jump list"
                className="mt-4 max-h-[50vh] overflow-y-auto space-y-1 pr-1"
              >
                {filteredSubjects.map((s: any) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setExpandedIds((prev) => new Set(prev).add(s.id));
                      setSearchParams({ subject: s.id }, { replace: true });
                      setTimeout(() => {
                        document.getElementById(`subj-${s.id}`)?.scrollIntoView({ behavior: 'smooth' });
                      }, 40);
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs hover:bg-white text-[#26312C] hover:text-[#0B3D2E] flex items-center justify-between gap-2 transition-colors cursor-pointer"
                  >
                    <span className="truncate font-medium">{s.title}</span>
                    {s.code && (
                      <span className="rounded-full bg-[#EAF0EC] px-2 py-0.5 text-[10px] font-semibold text-[#0B3D2E] shrink-0">
                        {s.code}
                      </span>
                    )}
                  </button>
                ))}
              </nav>
            </div>

            {book.documents && book.documents.length > 0 && (
              <div className="rounded-2xl bg-[#F4F7F5] p-5">
                <p className="text-xs font-semibold text-[#157A56] mb-3">Course Documents</p>
                <ul className="space-y-2">
                  {book.documents.map((doc: any, i: number) => (
                    <li key={i}>
                      <a
                        href={doc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-start gap-2 text-xs text-[#111815] hover:text-[#157A56] font-medium"
                      >
                        <Download className="h-3.5 w-3.5 mt-0.5 shrink-0 text-[#157A56]" />
                        <span className="break-words">{doc.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>

          {/* Right Column */}
          <div className="lg:col-span-8 space-y-6">
            {book.introHtml && (
              <section className="surface-card overflow-hidden">
                <button
                  type="button"
                  onClick={() => setShowIntro(!showIntro)}
                  className="w-full px-6 py-5 bg-[#F4F7F5] flex items-center justify-between text-left cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <BookOpen className="h-4 w-4 text-[#157A56]" />
                    <span className="font-display text-base font-bold text-[#111815]">
                      Course Selection Guide &amp; Important Information
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 text-[#526059] transition-transform duration-200 ${showIntro ? 'rotate-180' : ''}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {showIntro && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.28, ease: EASE_SMOOTH }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 sm:p-8">
                        <RichContent html={book.introHtml} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </section>
            )}

            <section className="space-y-3.5">
              {filteredSubjects.length === 0 ? (
                <div className="surface-card p-12 text-center text-sm text-[#526059]">
                  No subjects match &ldquo;{query}&rdquo;. Clear the search box to browse all {book.subjects.length} subjects.
                </div>
              ) : (
                filteredSubjects.map((subj: any) => {
                  const isOpen = expandedIds.has(subj.id);
                  return (
                    <article
                      key={subj.id}
                      id={`subj-${subj.id}`}
                      className="surface-card overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => toggleSubject(subj.id)}
                        aria-expanded={isOpen}
                        className="w-full px-6 py-5 flex items-start justify-between gap-4 text-left hover:bg-[#F4F7F5]/60 transition-colors cursor-pointer"
                      >
                        <div className="min-w-0">
                          {subj.code && (
                            <span className="inline-block rounded-full text-[11px] font-semibold px-2.5 py-0.5 bg-[#0B3D2E] text-[#F5DC8E] mb-2">
                              {subj.code}
                            </span>
                          )}
                          <h2 className="font-display text-lg sm:text-xl font-bold text-[#111815]">
                            {subj.title}
                          </h2>
                          {!isOpen && (
                            <p className="mt-1.5 text-xs text-[#526059] line-clamp-2">
                              {subj.summary}
                            </p>
                          )}
                        </div>
                        <ChevronDown
                          className={`h-5 w-5 text-[#157A56] shrink-0 mt-1 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25, ease: EASE_SMOOTH }}
                            className="overflow-hidden"
                          >
                            <div className="px-6 sm:px-8 pb-8 pt-2">
                              <RichContent html={subj.html} />
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </article>
                  );
                })
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
