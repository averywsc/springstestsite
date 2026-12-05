import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Images, Music, Palette, Sparkles, Theater, Users } from 'lucide-react';
import pagesContent from '../data/pagesContent.json';
import { PageHeader } from '../components/PageHeader';
import { RichContent } from '../components/RichContent';
import { PhotoLightbox } from '../components/StructuredContent';
import { EASE_SMOOTH, Reveal, StaggerGrid, StaggerItem } from '../components/Motion';
import { WSC_MEDIA } from '../config/media';

type ArtsTab = 'overview' | 'showcases' | 'involved' | 'gallery';

const ARTS_FACULTY = [
  {
    discipline: 'Dance',
    icon: Sparkles,
    staff: ['Chloe Davison (Co-HOD Dance)', 'Samantha Wood Rawnsley (Co-HOD Dance)'],
    image: WSC_MEDIA.danceShowcase,
  },
  {
    discipline: 'Drama',
    icon: Theater,
    staff: ['Robert Pollock (HOD Drama)', 'Kayleigh Haworth'],
    image: WSC_MEDIA.campusDrama,
  },
  {
    discipline: 'Music',
    icon: Music,
    staff: ['Carmel McGill Wright (HOD Music)', 'Victoria Chellew', 'Margaret Robertson'],
    image: WSC_MEDIA.musicMonth,
  },
  {
    discipline: 'Visual Arts',
    icon: Palette,
    staff: ['Danielle Teleiai (HOD Art)', 'Ashley Heelam', 'Sophie Bannan', 'TeRina Kapa-Vivian', 'Scott Ludvigson'],
    image: WSC_MEDIA.visualArtExhibition,
  },
  {
    discipline: 'Media',
    icon: Users,
    staff: ['Louise Ryan (HOD Media)', 'Claire Thomas (on leave)', 'Gilly Luxton', 'Max Lloyd-Bell'],
    image: WSC_MEDIA.danceWhakamana,
  },
];

function stripTags(s: string) {
  return s.replace(/<[^>]+>/g, ' ').replace(/&#8211;/g, ' ').replace(/&#8217;/g, "'").replace(/&#8230;/g, '...').replace(/\s+/g, ' ').trim();
}

export function ArtsPage() {
  const [activeTab, setActiveTab] = useState<ArtsTab>('overview');
  const [galleryFilter, setGalleryFilter] = useState<'all' | 'addams' | 'junior' | 'visual'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const page = (pagesContent as Record<string, any>)['arts'];

  // Parse all authentic sections & 47 original photographs from the Arts page without losing a word
  const parsed = useMemo(() => {
    const html: string = page?.cleanHtml || '';
    const parts = html.split(/(<h2\b[^>]*>[\s\S]*?<\/h2>)/i);
    const map: Record<string, { html: string; images: string[] }> = {};
    let cur = 'Intro';
    for (const part of parts) {
      const m = part.match(/^<h2\b[^>]*>([\s\S]*?)<\/h2>$/i);
      if (m) {
        cur = stripTags(m[1]);
      } else {
        const imgs = [...part.matchAll(/<img\b[^>]*src=["']([^"']+)["'][^>]*>/gi)].map((x) => x[1]);
        const textOnlyHtml = part.replace(/<img\b[^>]*>/gi, '').trim();
        map[cur] = {
          html: ((map[cur]?.html || '') + '\n' + textOnlyHtml).trim(),
          images: [...(map[cur]?.images || []), ...imgs],
        };
      }
    }

    const addamsKey = Object.keys(map).find((k) => k.toLowerCase().includes('addams')) || '';
    const shakespeareKey = Object.keys(map).find((k) => k.toLowerCase().includes('shakespeare')) || '';
    const juniorKey = Object.keys(map).find((k) => k.toLowerCase().includes('junior arts')) || '';
    const visualKey = Object.keys(map).find((k) => k.toLowerCase().includes('visual arts')) || '';

    const involvedKeys = [
      'College Productions',
      'Dance Events/Groups',
      'Media',
      'Music',
      'Drama Productions',
    ];

    return {
      introHtml: map['Intro']?.html || '',
      addams: { title: addamsKey || 'School Production: The Addams Family', ...(map[addamsKey] || { html: '', images: [] }) },
      shakespeare: { title: shakespeareKey || 'Sheilah Winn Shakespeare Festival', ...(map[shakespeareKey] || { html: '', images: [] }) },
      junior: { title: juniorKey || 'Junior Arts Festival', ...(map[juniorKey] || { html: '', images: [] }) },
      visual: { title: visualKey || 'Visual Arts', ...(map[visualKey] || { html: '', images: [] }) },
      involved: involvedKeys
        .filter((k) => map[k] && stripTags(map[k].html).length > 0)
        .map((k) => ({ title: k, html: map[k].html })),
    };
  }, [page]);

  const galleryPhotos = useMemo(() => {
    const addams = parsed.addams.images.map((src) => ({ src, group: 'addams' as const, label: 'The Addams Family Musical' }));
    const junior = parsed.junior.images.map((src) => ({ src, group: 'junior' as const, label: 'Junior Arts Festival' }));
    const visual = [
      { src: WSC_MEDIA.visualArtExhibition, group: 'visual' as const, label: 'Senior Visual Arts Exhibition 2026' },
      { src: WSC_MEDIA.danceShowcase, group: 'visual' as const, label: 'WSCW Dance Showcase' },
      { src: WSC_MEDIA.musicMonth, group: 'visual' as const, label: 'New Zealand Music Month' },
      { src: WSC_MEDIA.danceWhakamana, group: 'visual' as const, label: 'Whakamana Dance Workshop' },
      ...parsed.visual.images.map((src) => ({ src, group: 'visual' as const, label: 'Visual Arts' })),
    ];
    const all = [...visual, ...addams, ...junior];
    if (galleryFilter === 'all') return all;
    return all.filter((item) => item.group === galleryFilter);
  }, [parsed, galleryFilter]);

  const tabs: Array<{ id: ArtsTab; label: string }> = [
    { id: 'overview', label: 'Overview & Faculty' },
    { id: 'showcases', label: 'Showcases & Festivals' },
    { id: 'involved', label: 'Get Involved' },
    { id: 'gallery', label: `Photo Gallery (${parsed.addams.images.length + parsed.junior.images.length + parsed.visual.images.length + 4})` },
  ];

  return (
    <div className="bg-[#FCFCFA]">
      <PageHeader
        eyebrow="Creative Excellence"
        title="The Arts at Western Springs"
        subtitle="Putting critical, evaluative, and creative thinking centre stage across Dance, Drama, Music, Media, and Visual Arts alongside TAPAC Theatre."
        breadcrumbs={[
          { label: 'Student Life', to: '/student-life/life-at-springs' },
          { label: 'The Arts' },
        ]}
        image={WSC_MEDIA.danceShowcase}
        imageAlt="Western Springs College Dance Showcase"
        imageCaption="WSCW Dance Showcase, Performing Arts at Springs"
        actions={
          <Link
            to="/news?category=arts-news"
            className="group inline-flex items-center gap-2 rounded-full bg-white text-[#06291D] hover:bg-[#E5B526] px-5 py-2.5 text-xs font-semibold transition-colors"
          >
            Arts News &amp; Updates
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        }
      />

      {/* Sleek Animated Tab Navigation */}
      <div className="bg-[#FCFCFA] sticky top-[76px] z-30 py-4 backdrop-blur-xl bg-[#FCFCFA]/92 shadow-[0_6px_24px_-12px_rgba(6,41,29,0.08)]">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex flex-wrap gap-1.5 rounded-full bg-[#F3F2EC] p-1.5">
            {tabs.map((tab) => {
              const isActive = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-5 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    isActive ? 'text-white' : 'text-[#505D56] hover:text-[#06291D]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="artsTabPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#06291D] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
          <Link to="/about/our-campus" className="text-xs font-semibold text-[#008A45] hover:underline">
            Explore TAPAC &amp; Studio Facilities
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
        <AnimatePresence mode="wait">
          {/* TAB 1: OVERVIEW & ARTS FACULTY */}
          {activeTab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: EASE_SMOOTH }}
              className="space-y-14"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7 surface-card p-8 sm:p-10">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#008A45] mb-3">
                    Creative Arts &amp; Industries
                  </p>
                  <RichContent html={parsed.introHtml} />
                </div>

                <div className="lg:col-span-5 space-y-5">
                  <div className="rounded-3xl overflow-hidden shadow-xl aspect-[4/3] bg-[#06291D]">
                    <img
                      src={WSC_MEDIA.visualArtExhibition}
                      alt="Senior Visual Arts Exhibition 2026"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="rounded-3xl bg-[#06291D] text-white p-7 shadow-lg">
                    <p className="font-display text-xl font-semibold text-[#F5DC8E] leading-snug">
                      &ldquo;We know what we are, but know not what we may be.&rdquo;
                    </p>
                    <p className="mt-2 text-xs text-white/75">Hamlet, Act IV, Scene V</p>
                  </div>
                </div>
              </div>

              {/* Clean 5-Discipline Faculty Cards */}
              <section>
                <div className="mb-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#008A45] mb-2">
                    Arts Staff &amp; Leadership
                  </p>
                  <h2 className="font-display text-3xl font-bold text-[#0E1713]">
                    Five creative disciplines
                  </h2>
                </div>

                <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
                  {ARTS_FACULTY.map((dept) => {
                    const Icon = dept.icon;
                    return (
                      <StaggerItem key={dept.discipline}>
                        <article className="surface-card surface-card-hover overflow-hidden h-full flex flex-col group">
                          <div className="aspect-[4/3] overflow-hidden bg-[#06291D]">
                            <img
                              src={dept.image}
                              alt={`${dept.discipline} at Western Springs College`}
                              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                              loading="lazy"
                            />
                          </div>
                          <div className="p-5 flex-1 flex flex-col">
                            <div className="flex items-center gap-2 text-[#008A45] mb-2">
                              <Icon className="h-4 w-4" />
                              <h3 className="font-display text-lg font-bold text-[#0E1713]">
                                {dept.discipline}
                              </h3>
                            </div>
                            <ul className="space-y-1 text-xs text-[#505D56] leading-relaxed">
                              {dept.staff.map((name) => (
                                <li key={name}>{name}</li>
                              ))}
                            </ul>
                          </div>
                        </article>
                      </StaggerItem>
                    );
                  })}
                </StaggerGrid>
              </section>
            </motion.div>
          )}

          {/* TAB 2: SHOWCASES & FESTIVALS */}
          {activeTab === 'showcases' && (
            <motion.div
              key="showcases"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: EASE_SMOOTH }}
              className="space-y-8"
            >
              {[
                {
                  eyebrow: 'School Production at TAPAC Theatre',
                  title: parsed.addams.title,
                  html: parsed.addams.html,
                  images: parsed.addams.images,
                  filterKey: 'addams' as const,
                },
                {
                  eyebrow: 'National Competition',
                  title: parsed.shakespeare.title,
                  html: parsed.shakespeare.html,
                  images: [],
                  filterKey: 'all' as const,
                },
                {
                  eyebrow: 'Junior Co-Curricular Showcase',
                  title: parsed.junior.title,
                  html: parsed.junior.html,
                  images: parsed.junior.images,
                  filterKey: 'junior' as const,
                },
              ].map((show) => (
                <Reveal key={show.title}>
                  <article className="surface-card p-7 sm:p-10 space-y-6">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#008A45]">
                        {show.eyebrow}
                      </p>
                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0E1713] mt-1.5">
                        {show.title}
                      </h2>
                    </div>

                    <RichContent html={show.html} />

                    {show.images.length > 0 && (
                      <div className="space-y-4 pt-2">
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          {show.images.slice(0, 4).map((src, i) => (
                            <button
                              key={src}
                              type="button"
                              onClick={() => {
                                setGalleryFilter(show.filterKey);
                                setActiveTab('gallery');
                              }}
                              className="group aspect-[4/3] rounded-2xl overflow-hidden bg-[#F3F2EC] cursor-pointer"
                            >
                              <img
                                src={src}
                                alt={`${show.title} preview ${i + 1}`}
                                loading="lazy"
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                            </button>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setGalleryFilter(show.filterKey);
                            setActiveTab('gallery');
                          }}
                          className="inline-flex items-center gap-2 rounded-full bg-[#F3F2EC] hover:bg-[#06291D] text-[#06291D] hover:text-white px-5 py-2 text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <Images className="h-3.5 w-3.5" />
                          View all {show.images.length} photos in gallery
                        </button>
                      </div>
                    )}
                  </article>
                </Reveal>
              ))}
            </motion.div>
          )}

          {/* TAB 3: GET INVOLVED */}
          {activeTab === 'involved' && (
            <motion.div
              key="involved"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: EASE_SMOOTH }}
              className="space-y-8"
            >
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#008A45] mb-2">
                  Co-Curricular Opportunities
                </p>
                <h2 className="font-display text-3xl font-bold text-[#0E1713]">
                  Get involved in the Arts
                </h2>
                <p className="mt-2 text-sm text-[#505D56] leading-relaxed">
                  Junior and senior students across Western Springs College and Ngā Puna o Waiōrea
                  can join productions, ensembles, dance groups, film teams, and exhibitions throughout the year.
                </p>
              </div>

              <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {parsed.involved.map((grp) => (
                  <StaggerItem key={grp.title}>
                    <article className="surface-card surface-card-hover p-7 h-full">
                      <h3 className="font-display text-xl font-bold text-[#06291D] mb-4">
                        {grp.title}
                      </h3>
                      <RichContent html={grp.html} className="text-sm" />
                    </article>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </motion.div>
          )}

          {/* TAB 4: FILTERABLE LIGHTBOX PHOTO GALLERY (ALL 47+ PHOTOS ORGANIZED CLEANLY!) */}
          {activeTab === 'gallery' && (
            <motion.div
              key="gallery"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: EASE_SMOOTH }}
              className="space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'all' as const, label: 'All Arts Photos' },
                    { id: 'visual' as const, label: 'Recent Showcases & Visual Arts' },
                    { id: 'addams' as const, label: `The Addams Family (${parsed.addams.images.length})` },
                    { id: 'junior' as const, label: `Junior Arts Festival (${parsed.junior.images.length})` },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setGalleryFilter(f.id)}
                      className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        galleryFilter === f.id
                          ? 'bg-[#06291D] text-white shadow-sm'
                          : 'bg-[#F3F2EC] text-[#505D56] hover:text-[#06291D]'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
                <span className="text-xs text-[#505D56]">Click any photo for fullscreen view</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {galleryPhotos.map((photo, idx) => (
                  <button
                    key={`${photo.src}-${idx}`}
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#F3F2EC] shadow-xs hover:shadow-xl transition-all cursor-pointer"
                  >
                    <img
                      src={photo.src}
                      alt={`${photo.label} ${idx + 1}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3.5 py-2.5 opacity-0 group-hover:opacity-100 transition-opacity text-left">
                      <span className="text-[11px] font-medium text-white">{photo.label}</span>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <PhotoLightbox
            images={galleryPhotos.map((p) => p.src)}
            index={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onNavigate={(nextIdx) => setLightboxIndex(nextIdx)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
