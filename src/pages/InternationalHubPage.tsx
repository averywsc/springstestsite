import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Download, Quote } from 'lucide-react';
import pagesContent from '../data/pagesContent.json';
import { PageHeader } from '../components/PageHeader';
import { RichContent } from '../components/RichContent';
import { Reveal, StaggerGrid, StaggerItem } from '../components/Motion';
import { WSC_MEDIA } from '../config/media';
import { EXTERNAL_SERVICES } from '../config/navigation';

const TESTIMONIAL_SLUGS = [
  { slug: 'yukiko-hirate-japan-16-years', name: 'Yukiko Hirate', origin: 'Japan, 16 years' },
  { slug: 'asako-shimizu-japan-18-years', name: 'Asako Shimizu', origin: 'Japan, 18 years' },
  { slug: 'moe-ohori-japan-16-years', name: 'Moe Ohori', origin: 'Japan, 16 years' },
  { slug: 'charlene-rudolph-charly-germany-14-years', name: 'Charlene Rudolph (Charly)', origin: 'Germany, 14 years' },
  { slug: 'alexey-lavrov-russia-17-years', name: 'Alexey Lavrov', origin: 'Russia, 17 years' },
];

export function InternationalHubPage() {
  const pages = pagesContent as Record<string, any>;
  const page = pages['international-enrolment'];

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Study in Auckland"
        title="International Enrolment"
        subtitle="Welcome to Western Springs College. Discover a warm, inclusive, high achieving Auckland secondary school celebrated for creativity, academic pathways, and pastoral care."
        breadcrumbs={[{ label: 'International' }]}
        image={WSC_MEDIA.internationalAuckland}
        imageAlt="Auckland and Western Springs College international student community"
        imageCaption="Western Springs College, Auckland, New Zealand"
        actions={
          <>
            <a
              href={EXTERNAL_SERVICES.internationalProspectus2026Pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white text-[#0B3D2E] hover:bg-[#F5DC8E] px-5 py-2.5 text-xs font-semibold transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              2026 Prospectus PDF
            </a>
            <Link
              to="/international/student-stories"
              className="inline-flex items-center gap-2 rounded-full bg-white/15 hover:bg-white/25 text-white px-5 py-2.5 text-xs font-semibold transition-colors"
            >
              Watch Student Stories
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </>
        }
      />

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-12 lg:py-16 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <Reveal className="lg:col-span-8">
            <article className="surface-card p-7 sm:p-10">
              <RichContent html={page.cleanHtml} />
            </article>
          </Reveal>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl bg-[#F4F7F5] p-6">
              <p className="text-xs font-semibold text-[#157A56] mb-4">International Section</p>
              <ul className="space-y-2 text-sm font-medium">
                <li><Link to="/international/student-stories" className="block py-1.5 text-[#111815] hover:text-[#157A56]">International Student Stories (6 Films)</Link></li>
                <li><Link to="/international/support-contacts" className="block py-1.5 text-[#111815] hover:text-[#157A56]">Support &amp; Emergency Contacts</Link></li>
                <li><Link to="/international/procedures-and-policies" className="block py-1.5 text-[#111815] hover:text-[#157A56]">Quality Assurance &amp; Policies</Link></li>
                <li><Link to="/learning/senior-ncea" className="block py-1.5 text-[#111815] hover:text-[#157A56]">Academic Course Books (Years 9 to 13)</Link></li>
              </ul>
            </div>

            <div className="rounded-2xl bg-[#F4F7F5] p-6">
              <p className="text-xs font-semibold text-[#157A56] mb-4">Forms &amp; Downloads</p>
              <ul className="space-y-2.5 text-xs">
                <li>
                  <a
                    href={EXTERNAL_SERVICES.internationalProspectus2026Pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white hover:shadow-sm font-semibold text-[#111815] hover:text-[#0B3D2E] transition-all"
                  >
                    <Download className="h-3.5 w-3.5 mt-0.5 text-[#157A56] shrink-0" />
                    <span>International Prospectus 2026 (PDF)</span>
                  </a>
                </li>
                <li>
                  <a
                    href={EXTERNAL_SERVICES.internationalProspectus2025Pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white hover:shadow-sm font-semibold text-[#111815] hover:text-[#0B3D2E] transition-all"
                  >
                    <Download className="h-3.5 w-3.5 mt-0.5 text-[#157A56] shrink-0" />
                    <span>International Prospectus 2025 (PDF)</span>
                  </a>
                </li>
                {(page.documents || []).map((doc: any, i: number) => (
                  <li key={i}>
                    <a
                      href={doc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white hover:shadow-sm font-medium text-[#111815] hover:text-[#0B3D2E] transition-all"
                    >
                      <Download className="h-3.5 w-3.5 mt-0.5 text-[#157A56] shrink-0" />
                      <span className="break-words">{doc.label}</span>
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={EXTERNAL_SERVICES.nceaHandbookPdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white hover:shadow-sm font-medium text-[#111815] hover:text-[#0B3D2E] transition-all"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5 mt-0.5 text-[#157A56] shrink-0" />
                    <span>NCEA Assessment Handbook (PDF)</span>
                  </a>
                </li>
              </ul>
            </div>
          </aside>
        </div>

        <section>
          <Reveal className="mb-8">
            <p className="text-xs font-semibold text-[#157A56] mb-2">Student Voices</p>
            <h2 className="font-display text-3xl font-bold text-[#111815]">
              International Student Testimonials
            </h2>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIAL_SLUGS.map((t) => {
              const item = pages[t.slug];
              return (
                <StaggerItem key={t.slug}>
                  <blockquote className="surface-card surface-card-hover p-7 h-full flex flex-col justify-between">
                    <div>
                      <Quote className="h-5 w-5 text-[#D4A72C] mb-4" />
                      <p className="text-sm text-[#26312C] leading-relaxed">{item?.plainText || ''}</p>
                    </div>
                    <footer className="mt-6">
                      <p className="font-display text-base font-bold text-[#0B3D2E]">{t.name}</p>
                      <p className="text-xs text-[#526059] mt-0.5">{t.origin}</p>
                    </footer>
                  </blockquote>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </section>
      </div>
    </div>
  );
}
