import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Search, Sun, Snowflake, Trophy } from 'lucide-react';
import pagesContent from '../data/pagesContent.json';
import { PageHeader } from '../components/PageHeader';
import { RichContent } from '../components/RichContent';
import { EASE_SMOOTH, Reveal } from '../components/Motion';
import { WSC_MEDIA } from '../config/media';

interface SportCode {
  id: string;
  name: string;
  season: 'summer' | 'winter';
  html: string;
  plain: string;
}

function stripTags(s: string) {
  return s.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
}

export function SportPage() {
  const [season, setSeason] = useState<'all' | 'summer' | 'winter'>('all');
  const [query, setQuery] = useState('');
  const [openIds, setOpenIds] = useState<Set<string>>(new Set());

  const page = (pagesContent as Record<string, any>)['western-springs-college-sport'];

  const parsed = useMemo(() => {
    const html: string = page?.cleanHtml || '';
    const summerIdx = html.search(/<h2\b[^>]*>[^<]*Summer/i);
    const winterIdx = html.search(/<h2\b[^>]*>[^<]*Winter/i);

    const introAndContactsHtml = summerIdx > 0 ? html.slice(0, summerIdx) : html;
    const summerBlock = summerIdx > 0 && winterIdx > summerIdx ? html.slice(summerIdx, winterIdx) : '';
    const winterBlock = winterIdx > 0 ? html.slice(winterIdx) : '';

    const extractCodes = (block: string, s: 'summer' | 'winter'): SportCode[] => {
      const parts = block.split(/(<h4\b[^>]*>[\s\S]*?<\/h4>)/i);
      const out: SportCode[] = [];
      let curName: string | null = null;
      let curHtml = '';
      const flush = () => {
        if (curName) {
          out.push({
            id: `${s}-${curName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
            name: curName,
            season: s,
            html: curHtml.trim(),
            plain: stripTags(curHtml),
          });
        }
        curHtml = '';
      };
      for (const p of parts) {
        const m = p.match(/^<h4\b[^>]*>([\s\S]*?)<\/h4>$/i);
        if (m) {
          flush();
          curName = stripTags(m[1]);
        } else if (curName !== null) {
          curHtml += p;
        }
      }
      flush();
      return out;
    };

    const summerCodes = extractCodes(summerBlock, 'summer');
    const winterCodes = extractCodes(winterBlock, 'winter');

    // Find registration link if present
    const regMatch = introAndContactsHtml.match(/<a\b[^>]*href=["']([^"']+)["'][^>]*>[^<]*REGISTER/i);

    return {
      introHtml: introAndContactsHtml,
      registrationUrl: regMatch ? regMatch[1] : null,
      summerCodes,
      winterCodes,
      allCodes: [...summerCodes, ...winterCodes],
    };
  }, [page]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return parsed.allCodes.filter((c) => {
      if (season !== 'all' && c.season !== season) return false;
      if (!q) return true;
      return c.name.toLowerCase().includes(q) || c.plain.toLowerCase().includes(q);
    });
  }, [parsed.allCodes, season, query]);

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="bg-[#FCFCFA]">
      <PageHeader
        eyebrow="Co-Curricular Athletics"
        title="Western Springs College Sport"
        subtitle={`Participate, compete, and connect across ${parsed.allCodes.length} summer and winter sporting codes at Western Springs College and Ngā Puna o Waiōrea.`}
        breadcrumbs={[
          { label: 'Student Life', to: '/student-life/life-at-springs' },
          { label: 'Sport' },
        ]}
        image={WSC_MEDIA.sportsAwards}
        imageAlt="Western Springs College Sports Awards"
        imageCaption="Western Springs College Sport and Athletics"
        actions={
          parsed.registrationUrl ? (
            <a
              href={parsed.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white text-[#06291D] hover:bg-[#E5B526] px-5 py-2.5 text-xs font-semibold transition-colors"
            >
              Register for Sports Codes
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : undefined
        }
      />

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-12 lg:py-16 space-y-12">
        {/* Top Intro & Contacts Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <Reveal className="lg:col-span-8 surface-card p-7 sm:p-10">
            <RichContent html={parsed.introHtml} />
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-4 space-y-5">
            <div className="rounded-3xl overflow-hidden shadow-lg aspect-[16/10] bg-[#06291D]">
              <img src={WSC_MEDIA.surfFestival} alt="NZ Schools Surf Festival" className="h-full w-full object-cover" />
            </div>
            <div className="rounded-3xl bg-[#06291D] text-white p-7 space-y-4 shadow-lg">
              <div className="flex items-center gap-2 text-[#F5DC8E]">
                <Trophy className="h-4 w-4" />
                <span className="text-xs font-semibold uppercase tracking-[0.14em]">Sports Quick Links</span>
              </div>
              <div className="space-y-2 text-sm">
                <Link to="/news?category=sports" className="block hover:text-[#F5DC8E] transition-colors">
                  Latest Sports News &amp; Results
                </Link>
                <Link to="/student-life/kindo-payments" className="block hover:text-[#F5DC8E] transition-colors">
                  Kindo Sports Payments
                </Link>
                <Link to="/student-life/campus-maps" className="block hover:text-[#F5DC8E] transition-colors">
                  Gymnasium &amp; Campus Fields Map
                </Link>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Interactive Sports Code Directory */}
        <section className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 rounded-3xl bg-[#F3F2EC] p-5 sm:p-6">
            <div className="inline-flex flex-wrap gap-1.5 rounded-full bg-white p-1.5 shadow-2xs self-start">
              {[
                { id: 'all' as const, label: `All Codes (${parsed.allCodes.length})`, icon: Trophy },
                { id: 'summer' as const, label: `Summer Terms 1 & 4 (${parsed.summerCodes.length})`, icon: Sun },
                { id: 'winter' as const, label: `Winter Terms 2 & 3 (${parsed.winterCodes.length})`, icon: Snowflake },
              ].map((t) => {
                const Icon = t.icon;
                const active = season === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSeason(t.id)}
                    className={`relative inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      active ? 'text-white' : 'text-[#505D56] hover:text-[#06291D]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="sportSeasonPill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#06291D]"
                      />
                    )}
                    <Icon className="h-3.5 w-3.5 relative z-10" />
                    <span className="relative z-10">{t.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="h-4 w-4 text-[#7A8882] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search a sport..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full text-sm bg-white shadow-2xs focus:outline-none focus:ring-2 focus:ring-[#008A45]/30"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((code) => {
              const isOpen = openIds.has(code.id);
              return (
                <article key={code.id} className="surface-card overflow-hidden">
                  <button
                    type="button"
                    onClick={() => toggle(code.id)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#F3F2EC]/60 transition-colors cursor-pointer"
                  >
                    <div>
                      <span
                        className={`inline-block rounded-full text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 mb-1.5 ${
                          code.season === 'summer'
                            ? 'bg-[#FFF5D6] text-[#8A6700]'
                            : 'bg-[#E6F4EC] text-[#006B35]'
                        }`}
                      >
                        {code.season === 'summer' ? 'Summer Terms 1 & 4' : 'Winter Terms 2 & 3'}
                      </span>
                      <h3 className="font-display text-lg font-bold text-[#0E1713]">{code.name}</h3>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 text-[#008A45] shrink-0 transition-transform duration-200 ${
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
                        transition={{ duration: 0.24, ease: EASE_SMOOTH }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-1">
                          <RichContent html={code.html} className="text-sm" />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
