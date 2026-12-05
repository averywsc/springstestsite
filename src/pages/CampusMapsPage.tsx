import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, ExternalLink, MapPin } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { EASE_SMOOTH } from '../components/Motion';

interface BuildingPlan {
  id: string;
  name: string;
  subtitle: string;
  pdfUrl: string;
  images: Array<{ label: string; src: string }>;
}

const CAMPUS_PLANS: BuildingPlan[] = [
  {
    id: 'campus',
    name: '2026 Campus Site Map',
    subtitle: 'Full overview of 100 Motions Road, entrances, Ken Havill Centre, TAPAC, Waiōrea and sports fields',
    pdfUrl: 'https://westernsprings.school.nz/wp-content/uploads/2026/02/2026-CAMPUS-MAP.pdf',
    images: [
      {
        label: '2026 Western Springs College Campus Site Map',
        src: 'https://westernsprings.school.nz/wp-content/uploads/2026/02/2026-CAMPUS-MAP.png',
      },
    ],
  },
  {
    id: 'ken-havill',
    name: 'Ken Havill Centre for Learning',
    subtitle: 'Three storey primary academic building with Ground, Level 2, and Level 3 learning pods',
    pdfUrl: 'https://westernsprings.school.nz/wp-content/uploads/2023/02/Kevin-Havill-Centre-for-Learning.pdf',
    images: [
      { label: 'Level 1 Floor Plan', src: 'https://westernsprings.school.nz/wp-content/uploads/2023/02/Level-1@2x-80.jpg' },
      { label: 'Level 2 Floor Plan', src: 'https://westernsprings.school.nz/wp-content/uploads/2023/02/Level-2@2x-80.jpg' },
      { label: 'Level 3 Floor Plan', src: 'https://westernsprings.school.nz/wp-content/uploads/2023/02/Artboard-3@2x-80.jpg' },
    ],
  },
  {
    id: 'gymnasium',
    name: 'Gymnasium',
    subtitle: 'Indoor courts, sports facilities and health and PE teaching areas',
    pdfUrl: 'https://westernsprings.school.nz/wp-content/uploads/2020/04/GYMNASIUM.pdf',
    images: [
      { label: 'Gymnasium Level 1', src: 'https://westernsprings.school.nz/wp-content/uploads/2020/04/Artboard-6-100.jpg' },
      { label: 'Gymnasium Level 2', src: 'https://westernsprings.school.nz/wp-content/uploads/2020/04/Artboard-7-100.jpg' },
    ],
  },
  {
    id: 'waiorea',
    name: 'Waiōrea Tari Waioteao',
    subtitle: 'Ngā Puna o Waiōrea administration and learning spaces',
    pdfUrl: 'https://westernsprings.school.nz/wp-content/uploads/2020/04/WAIOREA-TARI-WAIOTEAO.pdf',
    images: [
      { label: 'Waiōrea Tari Waioteao Plan 1', src: 'https://westernsprings.school.nz/wp-content/uploads/2020/04/Artboard-4-100.jpg' },
      { label: 'Waiōrea Tari Waioteao Plan 2', src: 'https://westernsprings.school.nz/wp-content/uploads/2020/04/Artboard-5-100.jpg' },
    ],
  },
  {
    id: 'te-rehu',
    name: 'Te Rehu',
    subtitle: 'Te Rehu building floor plan',
    pdfUrl: 'https://westernsprings.school.nz/wp-content/uploads/2020/04/TE-REHU.pdf',
    images: [
      { label: 'Te Rehu Floor Plan', src: 'https://westernsprings.school.nz/wp-content/uploads/2020/04/Artboard-8-100.jpg' },
    ],
  },
];

export function CampusMapsPage() {
  const [activeId, setActiveId] = useState<string>('campus');
  const active = CAMPUS_PLANS.find((p) => p.id === activeId) || CAMPUS_PLANS[0];

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Campus Wayfinding"
        title="Finding Your Way Around"
        subtitle="Explore the 2026 campus site map and detailed floor plans for the Ken Havill Centre for Learning, Gymnasium, Waiōrea Tari Waioteao, and Te Rehu."
        breadcrumbs={[
          { label: 'Student Life', to: '/student-life/life-at-springs' },
          { label: 'Finding Your Way Around' },
        ]}
        actions={
          <a
            href={CAMPUS_PLANS[0].pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#0B3D2E] hover:bg-[#157A56] text-white px-5 py-2.5 text-xs font-semibold transition-colors"
          >
            <Download className="h-3.5 w-3.5" />
            Download 2026 Site Map PDF
          </a>
        }
      />

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
        <div className="flex flex-wrap gap-2 mb-8">
          {CAMPUS_PLANS.map((plan) => (
            <button
              key={plan.id}
              type="button"
              onClick={() => setActiveId(plan.id)}
              className={`px-4 py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                plan.id === activeId
                  ? 'bg-[#0B3D2E] text-white shadow-sm'
                  : 'bg-[#F4F7F5] text-[#526059] hover:bg-[#EAF0EC] hover:text-[#0B3D2E]'
              }`}
            >
              {plan.name}
            </button>
          ))}
        </div>

        <motion.section
          key={active.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: EASE_SMOOTH }}
          className="surface-card overflow-hidden"
        >
          <div className="px-6 sm:px-8 py-6 bg-[#F4F7F5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#111815]">{active.name}</h2>
              <p className="text-sm text-[#526059] mt-1">{active.subtitle}</p>
            </div>
            <a
              href={active.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#0B3D2E] hover:bg-[#157A56] text-white px-5 py-2.5 text-xs font-semibold shrink-0 transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              Download Floor Plan PDF
            </a>
          </div>

          <div className="p-6 sm:p-8 space-y-8">
            {active.images.map((img) => (
              <figure key={img.src} className="rounded-2xl overflow-hidden bg-[#F4F7F5] p-4">
                <div className="px-2 pb-3 flex items-center justify-between">
                  <figcaption className="text-xs font-semibold text-[#0B3D2E]">{img.label}</figcaption>
                  <a
                    href={img.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#526059] hover:text-[#0B3D2E]"
                  >
                    Open full resolution <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
                <div className="rounded-xl overflow-hidden bg-white p-2 shadow-xs">
                  <img src={img.src} alt={img.label} className="w-full h-auto object-contain" />
                </div>
              </figure>
            ))}
          </div>
        </motion.section>

        <section className="mt-10 rounded-2xl bg-[#0B3D2E] text-white p-7 sm:p-8 shadow-xl">
          <div className="flex items-center gap-2 mb-5">
            <MapPin className="h-4 w-4 text-[#F5DC8E]" />
            <h3 className="font-display text-xl font-bold text-white">All Printable Campus Maps and Floor Plans</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {CAMPUS_PLANS.map((plan) => (
              <a
                key={plan.id}
                href={plan.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-white/8 hover:bg-white/16 transition-colors flex flex-col justify-between gap-3"
              >
                <span className="text-sm font-semibold text-white">{plan.name}</span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5DC8E]">
                  <Download className="h-3.5 w-3.5" /> PDF
                </span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
