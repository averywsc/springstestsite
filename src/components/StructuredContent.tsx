import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ChevronLeft, ChevronRight, Images, X } from 'lucide-react';
import { RichContent } from './RichContent';
import { EASE_SMOOTH, Reveal } from './Motion';

interface AccordionItem {
  id: string;
  title: string;
  html: string;
}

interface ParsedSection {
  id: string;
  title: string;
  anchorId?: string;
  bodyHtml: string;
  images: string[];
  accordions: AccordionItem[];
}

function stripTags(s: string) {
  return s.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&#8217;/g, "'").replace(/&#8211;/g, ' ').replace(/&#8230;/g, '...').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
}

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

/**
 * Parses sanitized verbatim WordPress HTML into clean visual sections,
 * automatic responsive photo galleries (for 3+ images), and animated accordions
 * (for 4+ H4 FAQ/topic lists) while preserving 100% of original text, links, and anchors.
 */
function parseStructuredHtml(rawHtml: string): ParsedSection[] {
  if (!rawHtml || !rawHtml.trim()) return [];

  // Split by top-level <h2> headings while retaining any meaningful id attribute
  const parts = rawHtml.split(/(<h2\b[^>]*>[\s\S]*?<\/h2>)/i);
  const rawSections: Array<{ title: string; anchorId?: string; html: string }> = [];

  let currentTitle = '';
  let currentAnchor: string | undefined;
  let buffer = '';

  const flush = () => {
    const trimmed = buffer.trim();
    if (trimmed || currentTitle) {
      rawSections.push({ title: currentTitle, anchorId: currentAnchor, html: trimmed });
    }
    buffer = '';
  };

  for (const part of parts) {
    const hm = part.match(/^<h2\b([^>]*)>([\s\S]*?)<\/h2>$/i);
    if (hm) {
      flush();
      const idMatch = hm[1].match(/\bid=["']([^"']+)["']/i);
      currentAnchor = idMatch ? idMatch[1] : undefined;
      currentTitle = stripTags(hm[2]);
    } else {
      buffer += part;
    }
  }
  flush();

  return rawSections
    .filter((s) => stripTags(s.html).length > 0 || s.html.includes('<img') || s.html.includes('<iframe') || s.title)
    .map((sec, idx) => {
      let html = sec.html;

      // Extract image gallery if section has >= 3 images
      const imgMatches = [...html.matchAll(/<img\b[^>]*src=["']([^"']+)["'][^>]*>/gi)];
      let galleryImages: string[] = [];
      if (imgMatches.length >= 3) {
        const seen = new Set<string>();
        galleryImages = imgMatches
          .map((m) => m[1])
          .filter((src) => {
            if (!src || seen.has(src)) return false;
            seen.add(src);
            return true;
          });
        // Remove raw stacked images from text flow since they now render in the sleek Lightbox Gallery
        html = html.replace(/<img\b[^>]*>/gi, '');
      }

      // Check for 4+ H4 subsections -> transform into clean animated accordions!
      const h4Parts = html.split(/(<h4\b[^>]*>[\s\S]*?<\/h4>)/i);
      const h4Count = h4Parts.filter((p) => /^<h4\b/i.test(p)).length;
      let accordions: AccordionItem[] = [];
      let introHtml = html;

      if (h4Count >= 4) {
        const introChunks: string[] = [];
        let curH4: string | null = null;
        let curBody = '';

        const flushH4 = () => {
          if (curH4 !== null) {
            const cleanBody = curBody.trim();
            if (stripTags(cleanBody).length > 0 || cleanBody.includes('<a') || cleanBody.includes('<img')) {
              accordions.push({
                id: `acc-${idx}-${slugify(curH4) || accordions.length}`,
                title: curH4,
                html: cleanBody,
              });
            }
          }
          curBody = '';
        };

        for (const p of h4Parts) {
          const m = p.match(/^<h4\b[^>]*>([\s\S]*?)<\/h4>$/i);
          if (m) {
            flushH4();
            curH4 = stripTags(m[1]);
          } else if (curH4 === null) {
            introChunks.push(p);
          } else {
            curBody += p;
          }
        }
        flushH4();
        introHtml = introChunks.join('').trim();
      }

      // Also detect any embedded id="dresscode" / id="stationery" / id="food" / id="enrol" / id="career" / id="em"
      const innerAnchor = sec.html.match(/\bid=["'](dresscode|stationery|food|enrol|career|em)["']/i)?.[1];

      return {
        id: sec.anchorId || innerAnchor || (sec.title ? slugify(sec.title) : `section-${idx}`),
        title: sec.title,
        anchorId: sec.anchorId || innerAnchor,
        bodyHtml: introHtml,
        images: galleryImages,
        accordions,
      };
    });
}

export function PhotoLightbox({
  images,
  index,
  onClose,
  onNavigate,
}: {
  images: string[];
  index: number | null;
  onClose: () => void;
  onNavigate: (nextIdx: number) => void;
}) {
  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((index + 1) % images.length);
      if (e.key === 'ArrowLeft') onNavigate((index - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, images.length, onClose, onNavigate]);

  if (index === null || !images[index]) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Photo lightbox"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-5 right-5 h-11 w-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer transition-colors"
        aria-label="Close photo"
      >
        <X className="h-5 w-5" />
      </button>

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((index - 1 + images.length) % images.length);
            }}
            className="absolute left-4 sm:left-8 h-12 w-12 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer transition-colors"
            aria-label="Previous photo"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((index + 1) % images.length);
            }}
            className="absolute right-4 sm:right-8 h-12 w-12 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer transition-colors"
            aria-label="Next photo"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      )}

      <div className="max-w-5xl max-h-[85vh] flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
        <motion.img
          key={images[index]}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25, ease: EASE_SMOOTH }}
          src={images[index]}
          alt={`Photo ${index + 1} of ${images.length}`}
          className="max-h-[78vh] max-w-full rounded-2xl object-contain shadow-2xl"
        />
        <p className="mt-4 text-xs font-medium text-white/75">
          {index + 1} / {images.length}
        </p>
      </div>
    </motion.div>
  );
}

export function StructuredContent({ html }: { html: string }) {
  const sections = useMemo(() => parseStructuredHtml(html), [html]);
  const [openAccordions, setOpenAccordions] = useState<Set<string>>(new Set());
  const [lightboxState, setLightboxState] = useState<{ images: string[]; index: number } | null>(null);

  // Auto-open the first accordion item in any accordion list for immediate clarity
  useEffect(() => {
    const initial = new Set<string>();
    sections.forEach((sec) => {
      if (sec.accordions.length > 0) initial.add(sec.accordions[0].id);
    });
    setOpenAccordions(initial);
  }, [sections]);

  const toggleAcc = (id: string) => {
    setOpenAccordions((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const namedSections = sections.filter((s) => s.title && s.title.length < 70);

  return (
    <div className="space-y-7">
      {/* Quick Jump Pills whenever a page has 3+ distinct sections */}
      {namedSections.length >= 3 && (
        <div className="rounded-2xl bg-[#F3F2EC] p-4 sm:p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#008A45] mb-3">
            On this page
          </p>
          <div className="flex flex-wrap gap-2">
            {namedSections.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="rounded-full bg-white hover:bg-[#06291D] text-[#0E1713] hover:text-white px-4 py-1.5 text-xs font-medium shadow-2xs transition-colors"
              >
                {sec.title}
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Structured Elevated Section Cards */}
      {sections.map((sec) => (
        <Reveal key={sec.id}>
          <section id={sec.id} className="surface-card p-7 sm:p-9 space-y-6">
            {sec.title && (
              <h2 className="font-display text-2xl sm:text-[1.7rem] font-bold text-[#06291D] leading-snug">
                {sec.title}
              </h2>
            )}

            {sec.bodyHtml && stripTags(sec.bodyHtml).length > 0 && (
              <RichContent html={sec.bodyHtml} />
            )}

            {/* Clean Animated Accordions for dense H4 topic lists */}
            {sec.accordions.length > 0 && (
              <div className="space-y-2.5 pt-1">
                <div className="flex justify-end gap-3 text-xs pb-1">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenAccordions((prev) => {
                        const next = new Set(prev);
                        sec.accordions.forEach((a) => next.add(a.id));
                        return next;
                      })
                    }
                    className="font-semibold text-[#008A45] hover:underline cursor-pointer"
                  >
                    Expand all ({sec.accordions.length})
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenAccordions((prev) => {
                        const next = new Set(prev);
                        sec.accordions.forEach((a) => next.delete(a.id));
                        return next;
                      })
                    }
                    className="text-[#505D56] hover:text-[#0E1713] cursor-pointer"
                  >
                    Collapse
                  </button>
                </div>

                {sec.accordions.map((acc) => {
                  const isOpen = openAccordions.has(acc.id);
                  return (
                    <div key={acc.id} className="rounded-2xl bg-[#F3F2EC]/80 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => toggleAcc(acc.id)}
                        aria-expanded={isOpen}
                        className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#E8E6DC]/60 transition-colors cursor-pointer"
                      >
                        <span className="font-display text-base font-bold text-[#0E1713]">
                          {acc.title}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 text-[#008A45] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.24, ease: EASE_SMOOTH }}
                            className="overflow-hidden"
                          >
                            <div className="px-5 pb-5 pt-2 bg-white/75">
                              <RichContent html={acc.html} className="text-sm" />
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Clean Multi-Column Responsive Photo Grid with Lightbox */}
            {sec.images.length > 0 && (
              <div className="pt-2 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#008A45]">
                    <Images className="h-3.5 w-3.5" />
                    Photo Gallery ({sec.images.length} photos)
                  </span>
                  <span className="text-xs text-[#505D56]">Click any image to view full size</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {sec.images.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setLightboxState({ images: sec.images, index: i })}
                      className="group relative aspect-square rounded-xl overflow-hidden bg-[#F3F2EC] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#008A45]"
                    >
                      <img
                        src={src}
                        alt={`${sec.title || 'Western Springs College'} photo ${i + 1}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </section>
        </Reveal>
      ))}

      <AnimatePresence>
        {lightboxState && (
          <PhotoLightbox
            images={lightboxState.images}
            index={lightboxState.index}
            onClose={() => setLightboxState(null)}
            onNavigate={(nextIdx) =>
              setLightboxState((prev) => (prev ? { ...prev, index: nextIdx } : null))
            }
          />
        )}
      </AnimatePresence>
    </div>
  );
}
