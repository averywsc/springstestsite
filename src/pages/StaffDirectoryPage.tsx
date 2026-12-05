import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Users } from 'lucide-react';
import staffDirectory from '../data/staffDirectory.json';
import { PageHeader } from '../components/PageHeader';
import { RichContent } from '../components/RichContent';
import { Reveal } from '../components/Motion';
import { WSC_MEDIA } from '../config/media';

export function StaffDirectoryPage() {
  const data = staffDirectory as any;
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState<string>('all');

  useEffect(() => {
    const dept = searchParams.get('dept');
    if (dept) setSelectedDept(dept);
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.departments.filter((d: any) => {
      if (selectedDept !== 'all' && d.id !== selectedDept) return false;
      if (!q) return true;
      return d.name.toLowerCase().includes(q) || d.plainText.toLowerCase().includes(q);
    });
  }, [data.departments, query, selectedDept]);

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Leadership and Faculty"
        title="Our People"
        subtitle="Meet the Senior Leadership Team and dedicated teachers and support staff across all 29 departments at Western Springs College and Ngā Puna o Waiōrea."
        breadcrumbs={[
          { label: 'About', to: '/about/our-story' },
          { label: 'Our People' },
        ]}
        image={WSC_MEDIA.campusOurSchool}
        imageAlt="Western Springs College campus and community"
        imageCaption="Western Springs College and Ngā Puna o Waiōrea"
      />

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-12 lg:py-16 space-y-10">
        {data.introHtml && (
          <Reveal>
            <section className="surface-card p-7 sm:p-10">
              <p className="text-xs font-semibold text-[#157A56] mb-3">Leadership and School Structure</p>
              <RichContent html={data.introHtml} />
            </section>
          </Reveal>
        )}

        <section className="space-y-6">
          <div className="rounded-2xl bg-[#F4F7F5] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="h-4 w-4 text-[#7A8882] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search staff name, role, email, or department..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm bg-white shadow-xs focus:outline-none focus:ring-2 focus:ring-[#157A56]/30"
              />
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#526059]">
              <Users className="h-4 w-4 text-[#157A56]" />
              <span>
                Showing {filtered.length} of {data.departments.length} departments
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedDept('all')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                selectedDept === 'all'
                  ? 'bg-[#0B3D2E] text-white shadow-sm'
                  : 'bg-[#F4F7F5] text-[#526059] hover:bg-[#EAF0EC] hover:text-[#0B3D2E]'
              }`}
            >
              All Departments ({data.departments.length})
            </button>
            {data.departments.map((d: any) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setSelectedDept(d.id)}
                className={`px-3.5 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  selectedDept === d.id
                    ? 'bg-[#0B3D2E] text-white shadow-sm'
                    : 'bg-[#F4F7F5] text-[#526059] hover:bg-[#EAF0EC] hover:text-[#0B3D2E]'
                }`}
              >
                {d.name}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((dept: any) => (
              <article key={dept.id} className="surface-card p-6 sm:p-7">
                <h2 className="font-display text-xl font-bold text-[#0B3D2E] mb-4">
                  {dept.name}
                </h2>
                <RichContent html={dept.html} className="text-sm" />
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
