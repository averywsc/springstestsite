import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Search } from 'lucide-react';
import newsPosts from '../data/newsPosts.json';
import newsCategories from '../data/newsCategories.json';
import { PageHeader } from '../components/PageHeader';
import { StaggerGrid, StaggerItem } from '../components/Motion';

const FEATURED_CAT_SLUGS = [
  'news',
  'newsletter',
  'arts-news',
  'sports',
  'student-success',
  'sustainability',
  'bot',
  'principals-notes',
  'international-news',
  'alumni-news',
  'library',
  'music',
  'careers',
  'rebuild',
];

export function NewsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCat = searchParams.get('category') || 'all';
  const [query, setQuery] = useState('');

  const posts = newsPosts as any[];
  const cats = newsCategories as any[];

  const displayCats = useMemo(() => {
    const bySlug = new Map(cats.map((c) => [c.slug, c]));
    return FEATURED_CAT_SLUGS.map((s) => bySlug.get(s)).filter(Boolean);
  }, [cats]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      if (activeCat !== 'all' && !p.categorySlugs.includes(activeCat)) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.plainText.toLowerCase().includes(q)
      );
    });
  }, [posts, activeCat, query]);

  const activeCatObj = cats.find((c) => c.slug === activeCat);

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Springs Journal"
        title={activeCatObj ? `News: ${activeCatObj.name}` : 'College News'}
        subtitle="Latest stories, Principal's notes, newsletters, arts showcases, sports achievements, and School Board pānui."
        breadcrumbs={[
          { label: 'News & Events', to: '/news' },
          ...(activeCatObj ? [{ label: activeCatObj.name }] : []),
        ]}
        actions={
          <>
            <Link
              to="/news/newsletter-issues"
              className="inline-flex items-center gap-2 rounded-full bg-[#0B3D2E] hover:bg-[#157A56] text-white px-5 py-2.5 text-xs font-semibold transition-colors"
            >
              Newsletter Issues
            </Link>
            <Link
              to="/news/daily-notices"
              className="inline-flex items-center gap-2 rounded-full bg-[#EAF0EC] hover:bg-[#0B3D2E] text-[#0B3D2E] hover:text-white px-5 py-2.5 text-xs font-semibold transition-colors"
            >
              Daily Notices
            </Link>
          </>
        }
      />

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-12 lg:py-16 space-y-8">
        <div className="rounded-2xl bg-[#F4F7F5] p-5 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="h-4 w-4 text-[#7A8882] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search latest 100 news articles..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm bg-white shadow-xs focus:outline-none focus:ring-2 focus:ring-[#157A56]/30"
              />
            </div>
            <span className="text-xs font-medium text-[#526059]">
              Showing {filtered.length} articles
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSearchParams({})}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-all ${
                activeCat === 'all'
                  ? 'bg-[#0B3D2E] text-white shadow-sm'
                  : 'bg-white text-[#526059] hover:text-[#0B3D2E] shadow-xs'
              }`}
            >
              All Stories
            </button>
            {displayCats.map((cat: any) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSearchParams({ category: cat.slug })}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-all ${
                  activeCat === cat.slug
                    ? 'bg-[#0B3D2E] text-white shadow-sm'
                    : 'bg-white text-[#526059] hover:text-[#0B3D2E] shadow-xs'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="surface-card p-12 text-center space-y-4">
            <p className="text-sm text-[#526059]">
              No matching articles found in the latest 100 stories for this filter.
            </p>
            <div className="flex justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSearchParams({});
                }}
                className="px-5 py-2.5 rounded-full bg-[#0B3D2E] text-white text-xs font-semibold cursor-pointer"
              >
                Reset Filters
              </button>
              <a
                href={`https://westernsprings.school.nz/category/${activeCat}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#EAF0EC] text-[#0B3D2E] text-xs font-semibold"
              >
                Browse Historical Archive <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        ) : (
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" stagger={0.04}>
            {filtered.map((post) => (
              <StaggerItem key={post.id}>
                <article className="surface-card surface-card-hover overflow-hidden h-full flex flex-col group">
                  {post.featuredImage && (
                    <Link to={`/news/${post.slug}`} className="block aspect-[16/10] overflow-hidden bg-[#F4F7F5]">
                      <img
                        src={post.featuredImage}
                        alt={post.title}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        loading="lazy"
                      />
                    </Link>
                  )}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-2.5">
                        <span className="text-xs font-semibold text-[#157A56]">
                          {post.date.slice(0, 10)}
                        </span>
                        {post.categories.slice(0, 2).map((c: string) => (
                          <span
                            key={c}
                            className="rounded-full text-[10px] font-semibold px-2.5 py-0.5 bg-[#F4F7F5] text-[#526059]"
                          >
                            {c}
                          </span>
                        ))}
                      </div>
                      <h2 className="font-display text-lg font-bold text-[#111815] group-hover:text-[#0B3D2E] leading-snug transition-colors">
                        <Link to={`/news/${post.slug}`}>{post.title}</Link>
                      </h2>
                      <p className="mt-2.5 text-sm text-[#526059] leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                    <Link
                      to={`/news/${post.slug}`}
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#157A56]"
                    >
                      Read Full Story
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        )}
      </div>
    </div>
  );
}
