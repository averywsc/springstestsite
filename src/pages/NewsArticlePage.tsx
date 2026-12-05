import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Calendar } from 'lucide-react';
import newsPosts from '../data/newsPosts.json';
import { PageHeader } from '../components/PageHeader';
import { RichContent } from '../components/RichContent';

export function NewsArticlePage() {
  const { slug } = useParams();
  const posts = newsPosts as any[];
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center space-y-5">
        <p className="text-xs font-semibold text-[#157A56]">College News Archive</p>
        <h1 className="font-display text-4xl font-bold text-[#111815]">Article in Historical Archive</h1>
        <p className="text-sm text-[#526059] leading-relaxed">
          This article predates the latest 100 indexed posts on the site. Browse recent news below.
        </p>
        <div className="pt-2">
          <Link to="/news" className="inline-block px-6 py-3 rounded-full bg-[#0B3D2E] text-white text-xs font-semibold">
            Back to College News
          </Link>
        </div>
      </div>
    );
  }

  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 4);

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow={`Published ${post.date.slice(0, 10)}`}
        title={post.title}
        breadcrumbs={[
          { label: 'News', to: '/news' },
          { label: post.title },
        ]}
      />

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <article className="lg:col-span-8 surface-card p-7 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#157A56]">
                  <Calendar className="h-3.5 w-3.5" />
                  {post.date.slice(0, 10)}
                </span>
                {post.categories.map((c: string) => (
                  <span key={c} className="rounded-full text-[11px] font-semibold px-2.5 py-0.5 bg-[#F4F7F5] text-[#526059]">
                    {c}
                  </span>
                ))}
              </div>
              <a
                href={post.originalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#526059] hover:text-[#0B3D2E]"
              >
                Original Permalink <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {post.featuredImage && (
              <figure className="mb-8 rounded-2xl overflow-hidden shadow-md">
                <img
                  src={post.featuredImage}
                  alt={post.title}
                  className="w-full max-h-[520px] object-cover"
                />
              </figure>
            )}

            <RichContent html={post.cleanHtml} />

            <div className="mt-10 pt-6">
              <Link
                to="/news"
                className="inline-flex items-center gap-2 rounded-full bg-[#F4F7F5] hover:bg-[#EAF0EC] px-5 py-2.5 text-xs font-semibold text-[#0B3D2E] transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to all College News
              </Link>
            </div>
          </article>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl bg-[#F4F7F5] p-6">
              <p className="text-xs font-semibold text-[#157A56] mb-4">More Recent Stories</p>
              <div className="space-y-3">
                {related.map((r) => (
                  <Link
                    key={r.id}
                    to={`/news/${r.slug}`}
                    className="block rounded-xl bg-white p-4 shadow-xs hover:shadow-md transition-all group"
                  >
                    <span className="text-[11px] font-medium text-[#157A56]">{r.date.slice(0, 10)}</span>
                    <h3 className="font-display text-sm font-bold text-[#111815] group-hover:text-[#0B3D2E] mt-1 leading-snug">
                      {r.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
