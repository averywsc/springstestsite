import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Clock, ExternalLink } from 'lucide-react';
import pagesContent from '../data/pagesContent.json';
import { PageHeader } from '../components/PageHeader';
import { RichContent } from '../components/RichContent';
import { Reveal, StaggerGrid, StaggerItem } from '../components/Motion';
import { EXTERNAL_SERVICES } from '../config/navigation';

export function ContactPage() {
  const page = (pagesContent as Record<string, any>)['contact-us'];

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="100 Motions Road, Western Springs"
        title="Contact Us"
        subtitle="Get in touch with our main school office, enrolment team, finance office, leadership, or report a student absence."
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-12 lg:py-16 space-y-12">
        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <StaggerItem>
            <div className="surface-card surface-card-hover p-6 h-full">
              <div className="h-10 w-10 rounded-xl bg-[#EAF0EC] text-[#0B3D2E] flex items-center justify-center mb-4">
                <Phone className="h-4 w-4" />
              </div>
              <p className="text-xs font-semibold text-[#157A56]">Phone</p>
              <a href="tel:+6498156730" className="block font-display text-xl font-bold text-[#111815] hover:text-[#0B3D2E] mt-1">
                +64 9 815 6730
              </a>
              <p className="text-xs text-[#526059] mt-1.5">School Office hours 8.00am to 4.00pm</p>
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="surface-card surface-card-hover p-6 h-full">
              <div className="h-10 w-10 rounded-xl bg-[#EAF0EC] text-[#0B3D2E] flex items-center justify-center mb-4">
                <Mail className="h-4 w-4" />
              </div>
              <p className="text-xs font-semibold text-[#157A56]">General Inquiries &amp; Absences</p>
              <a href="mailto:admin@wsc.school.nz" className="block font-display text-lg font-bold text-[#111815] hover:text-[#0B3D2E] mt-1 break-all">
                admin@wsc.school.nz
              </a>
              <p className="text-xs text-[#526059] mt-1.5">Report absences via email, phone, or school app</p>
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="surface-card surface-card-hover p-6 h-full">
              <div className="h-10 w-10 rounded-xl bg-[#EAF0EC] text-[#0B3D2E] flex items-center justify-center mb-4">
                <MapPin className="h-4 w-4" />
              </div>
              <p className="text-xs font-semibold text-[#157A56]">Campus Address</p>
              <p className="font-display text-xl font-bold text-[#111815] mt-1">100 Motions Rd</p>
              <p className="text-xs text-[#526059] mt-1.5">Western Springs, Auckland 1022, New Zealand</p>
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="rounded-2xl bg-[#0B3D2E] text-white p-6 h-full shadow-lg">
              <div className="h-10 w-10 rounded-xl bg-white/15 text-[#F5DC8E] flex items-center justify-center mb-4">
                <Clock className="h-4 w-4" />
              </div>
              <p className="text-xs font-semibold text-[#F5DC8E]">Connect Online</p>
              <div className="mt-2.5 space-y-2 text-sm font-medium">
                <a href={EXTERNAL_SERVICES.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-[#F5DC8E]">
                  Facebook <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a href={EXTERNAL_SERVICES.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-[#F5DC8E]">
                  Instagram <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </StaggerItem>
        </StaggerGrid>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <Reveal className="lg:col-span-7">
            <article className="surface-card p-7 sm:p-10">
              <p className="text-xs font-semibold text-[#157A56] mb-3">Complete School Directory</p>
              <RichContent html={page.cleanHtml} />
            </article>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5 space-y-6">
            <div className="surface-card overflow-hidden">
              <div className="px-5 py-4 bg-[#F4F7F5] flex items-center justify-between gap-3">
                <p className="text-xs font-semibold text-[#0B3D2E]">Campus Location Map</p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Western+Springs+College+100+Motions+Rd+Auckland+1022"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#157A56] hover:underline"
                >
                  Open in Google Maps <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <div className="aspect-[4/3] w-full bg-[#F4F7F5]">
                <iframe
                  title="Western Springs College Location Map"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=174.7095%2C-36.8665%2C174.7215%2C-36.8575&layer=mapnik&marker=-36.861965%2C174.715313"
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="surface-card p-5 space-y-3">
              <p className="text-xs font-semibold text-[#157A56]">2026 Campus Site Map</p>
              <Link to="/student-life/campus-maps" className="block rounded-xl overflow-hidden group">
                <img
                  src="https://westernsprings.school.nz/wp-content/uploads/2026/02/2026-CAMPUS-MAP.png"
                  alt="2026 Western Springs College Campus Site Map"
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </Link>
              <p className="text-xs text-[#526059]">
                View detailed building floor plans for the Ken Havill Centre, Gymnasium, Waiōrea Tari Waioteao, and Te Rehu.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
