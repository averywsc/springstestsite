import { Link } from 'react-router-dom';
import { ArrowRight, Download, FileText } from 'lucide-react';
import pagesContent from '../data/pagesContent.json';
import { FINANCIAL_REPORTS, GOVERNANCE_DOCUMENTS } from '../config/navigation';
import { PageHeader } from '../components/PageHeader';
import { RichContent } from '../components/RichContent';
import { Reveal } from '../components/Motion';

export function SchoolBoardPage() {
  const page = (pagesContent as Record<string, any>)['school-board'];

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Co-Governance"
        title="School Board & Co-Governance"
        subtitle="Western Springs College and Ngā Puna o Waiōrea are governed under an Alternative Constitution, a unique co-governance partnership in New Zealand state education."
        breadcrumbs={[
          { label: 'About', to: '/about/our-story' },
          { label: 'School Board' },
        ]}
        actions={
          <Link
            to="/governance/board-meetings"
            className="inline-flex items-center gap-2 rounded-full bg-[#0B3D2E] hover:bg-[#157A56] text-white px-5 py-2.5 text-xs font-semibold transition-colors"
          >
            Board Meeting Minutes (151 PDFs)
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        }
      />

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 space-y-8">
            <Reveal>
              <article className="surface-card p-7 sm:p-10">
                <RichContent html={page.cleanHtml} />
              </article>
            </Reveal>

            <Reveal delay={0.1}>
              <section id="financial-accounts" className="surface-card overflow-hidden">
                <div className="px-7 py-5 bg-[#F4F7F5]">
                  <p className="text-xs font-semibold text-[#157A56]">Public Accountability</p>
                  <h2 className="font-display text-2xl font-bold text-[#111815] mt-1">
                    Audited Financial Accounts (2017 to 2024)
                  </h2>
                </div>
                <div className="p-3 space-y-1">
                  {FINANCIAL_REPORTS.map((rep) => (
                    <a
                      key={rep.year}
                      href={rep.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-3.5 rounded-xl flex items-center justify-between gap-4 hover:bg-[#F4F7F5] transition-colors group"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="rounded-full text-xs font-bold px-3 py-1 bg-[#EAF0EC] text-[#0B3D2E]">
                          {rep.year}
                        </span>
                        <span className="text-sm font-medium text-[#111815] group-hover:text-[#0B3D2E]">
                          {rep.label}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#157A56]">
                        <Download className="h-3.5 w-3.5" />
                        Download PDF
                      </span>
                    </a>
                  ))}
                </div>
              </section>
            </Reveal>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl bg-[#F4F7F5] p-6">
              <p className="text-xs font-semibold text-[#157A56] mb-4">Key Governance Documents</p>
              <div className="space-y-2.5">
                {GOVERNANCE_DOCUMENTS.map((doc) => (
                  <a
                    key={doc.label}
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-white hover:shadow-md transition-all group"
                  >
                    <FileText className="h-4 w-4 text-[#157A56] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-[#111815] group-hover:text-[#0B3D2E]">
                        {doc.label}
                      </p>
                      <p className="text-[11px] text-[#526059] mt-0.5">{doc.category} PDF</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#0B3D2E] text-white p-6 space-y-3 shadow-lg">
              <p className="text-xs font-semibold text-[#F5DC8E]">Related Governance Pages</p>
              <ul className="space-y-2.5 text-sm">
                <li><Link to="/governance/mission-statement" className="hover:text-[#F5DC8E] transition-colors">Mission Statement &amp; Charter</Link></li>
                <li><Link to="/governance/strategic-plan" className="hover:text-[#F5DC8E] transition-colors">Strategic Plan</Link></li>
                <li><Link to="/governance/annual-and-strategic-plan" className="hover:text-[#F5DC8E] transition-colors">Annual &amp; Strategic Plan</Link></li>
                <li><Link to="/about/ero-reports" className="hover:text-[#F5DC8E] transition-colors">ERO Reports</Link></li>
                <li><Link to="/policies" className="hover:text-[#F5DC8E] transition-colors">Our Policies (SchoolDocs)</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
