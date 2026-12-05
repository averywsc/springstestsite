import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Download, FileText } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { EXTERNAL_SERVICES } from '../config/navigation';

export function ProspectusPage() {
  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Official Publications"
        title="Western Springs College Prospectus"
        subtitle="Browse the official Western Springs College Prospectus online or download the domestic and international editions as PDFs."
        breadcrumbs={[
          { label: 'Enrolment', to: '/enrolment' },
          { label: 'WSC Prospectus' },
        ]}
        actions={
          <>
            <a
              href={EXTERNAL_SERVICES.prospectusPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#0B3D2E] hover:bg-[#157A56] text-white px-5 py-2.5 text-xs font-semibold transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              Download WSC Prospectus PDF
            </a>
            <a
              href={EXTERNAL_SERVICES.onlineEnrolment}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#EAF0EC] hover:bg-[#0B3D2E] text-[#0B3D2E] hover:text-white px-5 py-2.5 text-xs font-semibold transition-colors"
            >
              Online Enrolment
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </>
        }
      />

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-12 lg:py-16 space-y-10">
        <section className="surface-card overflow-hidden">
          <div className="px-6 py-4 bg-[#F4F7F5] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <FileText className="h-4 w-4 text-[#157A56]" />
              <span className="text-xs font-semibold text-[#0B3D2E]">
                Interactive Prospectus Reader
              </span>
            </div>
            <a
              href={EXTERNAL_SERVICES.prospectusPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[#157A56] hover:underline inline-flex items-center gap-1"
            >
              Open in full browser tab <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
          <div className="w-full h-[78vh] min-h-[560px] bg-[#1C2722]">
            <iframe
              src={EXTERNAL_SERVICES.prospectusPdf}
              title="Western Springs College Prospectus"
              className="w-full h-full border-0"
            />
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <a
            href={EXTERNAL_SERVICES.internationalProspectus2026Pdf}
            target="_blank"
            rel="noopener noreferrer"
            className="surface-card surface-card-hover p-6 group"
          >
            <p className="text-xs font-semibold text-[#157A56]">2026 Edition PDF</p>
            <h2 className="font-display text-xl font-bold text-[#111815] group-hover:text-[#0B3D2E] mt-2">
              International Prospectus 2026
            </h2>
            <p className="text-xs text-[#526059] mt-2 leading-relaxed">
              Official guide for prospective international students and agents considering study at Western Springs College.
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#157A56]">
              <Download className="h-3.5 w-3.5" /> Download PDF
            </span>
          </a>

          <a
            href={EXTERNAL_SERVICES.internationalProspectus2025Pdf}
            target="_blank"
            rel="noopener noreferrer"
            className="surface-card surface-card-hover p-6 group"
          >
            <p className="text-xs font-semibold text-[#526059]">2025 Edition PDF</p>
            <h2 className="font-display text-xl font-bold text-[#111815] group-hover:text-[#0B3D2E] mt-2">
              International Prospectus 2025
            </h2>
            <p className="text-xs text-[#526059] mt-2 leading-relaxed">
              Previous edition archived for reference alongside current international programme details.
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#157A56]">
              <Download className="h-3.5 w-3.5" /> Download PDF
            </span>
          </a>

          <Link
            to="/enrolment"
            className="rounded-2xl bg-[#0B3D2E] hover:bg-[#157A56] text-white p-6 flex flex-col justify-between shadow-lg transition-colors"
          >
            <div>
              <p className="text-xs font-semibold text-[#F5DC8E]">Next Step</p>
              <h2 className="font-display text-xl font-bold text-white mt-2">Enrolment Process &amp; Zone</h2>
              <p className="text-xs text-white/80 mt-2 leading-relaxed">
                View in-zone and out-of-zone enrolment details, donations, BYOD, and open dates.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5DC8E]">
              Enrolment Information <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </section>
      </div>
    </div>
  );
}
