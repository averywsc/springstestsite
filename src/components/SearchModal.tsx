import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, FileText, Newspaper, Search, Users, X, ArrowRight } from 'lucide-react';
import pagesContent from '../data/pagesContent.json';
import courseBooks from '../data/courseBooks.json';
import newsPosts from '../data/newsPosts.json';
import staffDirectory from '../data/staffDirectory.json';
import { GOVERNANCE_DOCUMENTS, FINANCIAL_REPORTS } from '../config/navigation';
import { EASE_SMOOTH } from './Motion';

interface SearchResult {
  id: string;
  category: 'Page' | 'Course' | 'News' | 'Department' | 'Document';
  title: string;
  subtitle: string;
  to?: string;
  href?: string;
}

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const index = useMemo<SearchResult[]>(() => {
    const items: SearchResult[] = [];

    Object.values(pagesContent).forEach((p: any) => {
      if (!p || p.type !== 'page' || ['cart', 'checkout', 'sample-page', 'welcome-to-western-springs-college'].includes(p.slug)) return;
      items.push({
        id: `page-${p.slug}`,
        category: 'Page',
        title: p.title,
        subtitle: (p.plainText || '').slice(0, 140),
        to: p.route,
      });
    });

    Object.values(courseBooks).forEach((cb: any) => {
      items.push({
        id: `cb-${cb.slug}`,
        category: 'Page',
        title: cb.title,
        subtitle: `${cb.subjects.length} subjects, full curriculum handbook`,
        to: cb.route,
      });
      cb.subjects.forEach((subj: any) => {
        items.push({
          id: `course-${cb.slug}-${subj.id}`,
          category: 'Course',
          title: `${subj.title}${subj.code ? ` (${subj.code})` : ''}`,
          subtitle: `${cb.title}: ${subj.summary.slice(0, 120)}`,
          to: `${cb.route}?subject=${encodeURIComponent(subj.id)}`,
        });
      });
    });

    (staffDirectory as any).departments.forEach((d: any) => {
      items.push({
        id: `dept-${d.id}`,
        category: 'Department',
        title: `${d.name} Department`,
        subtitle: d.plainText.slice(0, 130),
        to: `/about/our-people?dept=${encodeURIComponent(d.id)}`,
      });
    });

    GOVERNANCE_DOCUMENTS.forEach((doc, idx) => {
      items.push({
        id: `gov-${idx}`,
        category: 'Document',
        title: doc.label,
        subtitle: `Official PDF, ${doc.category}`,
        href: doc.url,
      });
    });
    FINANCIAL_REPORTS.forEach((rep) => {
      items.push({
        id: `fin-${rep.year}`,
        category: 'Document',
        title: rep.label,
        subtitle: `Audited Financial Statements (${rep.year})`,
        href: rep.url,
      });
    });

    (newsPosts as any[]).forEach((post) => {
      items.push({
        id: `news-${post.id}`,
        category: 'News',
        title: post.title,
        subtitle: `${post.date.slice(0, 10)}: ${post.excerpt.slice(0, 110)}`,
        to: `/news/${post.slug}`,
      });
    });

    return items;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return [
        { id: 'q1', category: 'Page' as const, title: 'Enrolment Information', subtitle: 'Domestic enrolment process, school zone, donations and key dates', to: '/enrolment' },
        { id: 'q2', category: 'Page' as const, title: 'Bell Times and School Day', subtitle: 'Monday, Wednesday, Friday and Tuesday, Thursday timetable', to: '/student-life/bell-times' },
        { id: 'q3', category: 'Page' as const, title: 'Our People Staff Directory', subtitle: 'Leadership and all 29 curriculum and support departments', to: '/about/our-people' },
        { id: 'q4', category: 'Page' as const, title: 'Senior NCEA Course Books', subtitle: 'Browse all 177 junior and senior subjects', to: '/learning/senior-ncea' },
        { id: 'q5', category: 'Page' as const, title: '2026 Campus Site Map', subtitle: 'Campus site map and floor plans for all buildings', to: '/student-life/campus-maps' },
        { id: 'q6', category: 'Page' as const, title: 'Board Meetings and Minutes', subtitle: '151 archived School Board meeting agendas and minutes', to: '/governance/board-meetings' },
      ];
    }

    const terms = q.split(/\s+/).filter(Boolean);
    return index
      .map((item) => {
        const hayTitle = item.title.toLowerCase();
        const haySub = item.subtitle.toLowerCase();
        let score = 0;
        for (const t of terms) {
          if (hayTitle.includes(t)) score += 6;
          else if (haySub.includes(t)) score += 2;
          else return null;
        }
        if (item.category === 'Page') score += 3;
        return { item, score };
      })
      .filter((x): x is { item: SearchResult; score: number } => x !== null)
      .sort((a, b) => b.score - a.score)
      .slice(0, 18)
      .map((x) => x.item);
  }, [query, index]);

  if (!isOpen) return null;

  const iconFor = (cat: SearchResult['category']) => {
    switch (cat) {
      case 'Course':
        return <BookOpen className="h-4 w-4 text-[#157A56]" />;
      case 'News':
        return <Newspaper className="h-4 w-4 text-[#D4A72C]" />;
      case 'Department':
        return <Users className="h-4 w-4 text-[#0B3D2E]" />;
      default:
        return <FileText className="h-4 w-4 text-[#526059]" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-[#07291F]/60 backdrop-blur-md flex items-start justify-center pt-16 sm:pt-24 px-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search Western Springs College"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: -10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.22, ease: EASE_SMOOTH }}
        className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 bg-[#F4F7F5]">
          <Search className="h-5 w-5 text-[#157A56] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pages, courses (e.g. Biology, Drama), staff, policies, news..."
            className="w-full bg-transparent text-base text-[#111815] placeholder:text-[#7A8882] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#EAF0EC] text-[#526059] hover:text-[#111815] cursor-pointer transition-colors"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[62vh] overflow-y-auto p-3 space-y-1">
          <div className="px-3 py-2 flex items-center justify-between text-xs text-[#526059]">
            <span className="font-semibold text-[#157A56]">
              {query.trim() ? `${results.length} matches found` : 'Popular Destinations'}
            </span>
            <span>Press Esc to close</span>
          </div>

          {results.length === 0 ? (
            <div className="px-6 py-12 text-center text-sm text-[#526059]">
              No matching pages, courses, or documents found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            results.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => {
                  if (r.href) {
                    window.open(r.href, '_blank', 'noopener,noreferrer');
                  } else if (r.to) {
                    navigate(r.to);
                  }
                  onClose();
                }}
                className="w-full text-left px-3.5 py-3 rounded-xl hover:bg-[#F4F7F5] transition-colors flex items-start gap-3.5 cursor-pointer group"
              >
                <div className="mt-0.5 shrink-0">{iconFor(r.category)}</div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm text-[#111815] group-hover:text-[#0B3D2E] truncate">
                      {r.title}
                    </span>
                    <span className="rounded-full text-[10px] font-semibold px-2 py-0.5 bg-[#EAF0EC] text-[#0B3D2E] shrink-0">
                      {r.category}
                    </span>
                  </div>
                  <p className="text-xs text-[#526059] mt-0.5 line-clamp-1">{r.subtitle}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-[#7A8882] group-hover:text-[#0B3D2E] shrink-0 mt-1 transition-transform group-hover:translate-x-0.5" />
              </button>
            ))
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
