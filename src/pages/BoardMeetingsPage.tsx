import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, FileText, Search } from 'lucide-react';
import boardMeetings from '../data/boardMeetings.json';
import { PageHeader } from '../components/PageHeader';

export function BoardMeetingsPage() {
  const data = boardMeetings as any;
  const years = Object.keys(data.byYear);
  const [selectedYear, setSelectedYear] = useState<string>('ALL');
  const [query, setQuery] = useState('');

  const filteredByYear = useMemo(() => {
    const q = query.trim().toLowerCase();
    const result: Array<[string, any[]]> = [];

    for (const yr of years) {
      if (selectedYear !== 'ALL' && yr !== selectedYear) continue;
      const docs = (data.byYear[yr] as any[]).filter(
        (doc) => !q || doc.label.toLowerCase().includes(q) || doc.url.toLowerCase().includes(q)
      );
      if (docs.length > 0) result.push([yr, docs]);
    }
    return result;
  }, [data.byYear, years, selectedYear, query]);

  const totalVisible = filteredByYear.reduce((acc, [, list]) => acc + list.length, 0);

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Co-Governance Archive"
        title="School Board Meetings & Minutes"
        subtitle={`Complete public archive of ${data.totalDocuments} Board of Trustees and School Board meeting minutes, pānui, and governance documents.`}
        breadcrumbs={[
          { label: 'About', to: '/about/our-story' },
          { label: 'School Board', to: '/governance/school-board' },
          { label: 'Board Meetings' },
        ]}
        actions={
          <Link
            to="/governance/school-board"
            className="inline-flex items-center gap-2 rounded-full bg-[#0B3D2E] hover:bg-[#157A56] text-white px-5 py-2.5 text-xs font-semibold transition-colors"
          >
            School Board &amp; Financial Reports
          </Link>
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
                placeholder="Filter by month, year, or meeting title..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm bg-white shadow-xs focus:outline-none focus:ring-2 focus:ring-[#157A56]/30"
              />
            </div>
            <span className="text-xs font-medium text-[#526059]">
              Showing {totalVisible} of {data.totalDocuments} official PDFs
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedYear('ALL')}
              aria-pressed={selectedYear === 'ALL'}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-all ${
                selectedYear === 'ALL'
                  ? 'bg-[#0B3D2E] text-white shadow-sm'
                  : 'bg-white text-[#526059] hover:text-[#0B3D2E] shadow-xs'
              }`}
            >
              All Years
            </button>
            {years.map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => setSelectedYear(yr)}
                aria-pressed={selectedYear === yr}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-all ${
                  selectedYear === yr
                    ? 'bg-[#0B3D2E] text-white shadow-sm'
                    : 'bg-white text-[#526059] hover:text-[#0B3D2E] shadow-xs'
                }`}
              >
                {yr} ({data.byYear[yr].length})
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {filteredByYear.map(([yr, docs]) => (
            <section key={yr} className="surface-card overflow-hidden">
              <div className="px-6 py-4 bg-[#F4F7F5] flex items-center justify-between">
                <h2 className="font-display text-xl font-bold text-[#0B3D2E]">{yr}</h2>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#526059]">
                  {docs.length} {docs.length === 1 ? 'document' : 'documents'}
                </span>
              </div>
              <div className="p-3 space-y-1">
                {docs.map((doc: any, idx: number) => (
                  <a
                    key={idx}
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-3 rounded-xl flex items-center justify-between gap-4 hover:bg-[#F4F7F5] transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <FileText className="h-4 w-4 text-[#157A56] shrink-0" />
                      <span className="text-sm font-medium text-[#111815] group-hover:text-[#0B3D2E] truncate">
                        {doc.label}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF0EC] group-hover:bg-[#0B3D2E] text-[#0B3D2E] group-hover:text-white px-3 py-1 text-[11px] font-semibold shrink-0 transition-colors">
                      <Download className="h-3 w-3" />
                      PDF
                    </span>
                  </a>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
