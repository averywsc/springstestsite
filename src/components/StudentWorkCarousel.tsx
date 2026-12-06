import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { STUDENT_WORK_SHOWCASE } from '../data/studentPortal';

interface StudentWorkCarouselProps {
  autoRotate?: boolean;
}

/**
 * Serene, gallery-style rotating Student Work Showcase.
 * Full-bleed photography with quiet overlay typography and calm cross-fade.
 */
export function StudentWorkCarousel({ autoRotate = true }: StudentWorkCarouselProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(!autoRotate);

  useEffect(() => {
    setPaused(!autoRotate);
  }, [autoRotate]);

  useEffect(() => {
    if (paused) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % STUDENT_WORK_SHOWCASE.length);
    }, 7500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = STUDENT_WORK_SHOWCASE[activeIdx];
  const goPrev = () =>
    setActiveIdx((prev) => (prev - 1 + STUDENT_WORK_SHOWCASE.length) % STUDENT_WORK_SHOWCASE.length);
  const goNext = () => setActiveIdx((prev) => (prev + 1) % STUDENT_WORK_SHOWCASE.length);

  return (
    <section
      aria-label="Student Work Showcase"
      className="relative rounded-3xl overflow-hidden bg-[#0B261A] min-h-[340px] sm:min-h-[390px] h-full flex flex-col justify-between shadow-[0_14px_36px_-18px_rgba(11,38,26,0.28)]"
    >
      {/* Calm Cross-Fading Photography */}
      {STUDENT_WORK_SHOWCASE.map((item, idx) => (
        <img
          key={item.id}
          src={item.image}
          alt={item.title}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            idx === activeIdx ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        />
      ))}

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(11,38,26,0.34) 0%, rgba(11,38,26,0.08) 42%, rgba(11,38,26,0.84) 100%)',
        }}
      />

      {/* Quiet Top Bar */}
      <div className="relative z-10 p-5 sm:p-6 flex items-center justify-between gap-3">
        <span className="rounded-full bg-[#0B261A]/65 backdrop-blur-md px-3.5 py-1.5 text-[11px] font-medium text-[#EED06B]">
          Student Work Showcase (Placeholder)
        </span>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Resume rotation' : 'Pause rotation'}
            className="h-8 w-8 rounded-full bg-[#0B261A]/60 hover:bg-[#0B261A]/85 backdrop-blur-md text-[#F4F5F0] inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous student work"
            className="h-8 w-8 rounded-full bg-[#0B261A]/60 hover:bg-[#0B261A]/85 backdrop-blur-md text-[#F4F5F0] inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next student work"
            className="h-8 w-8 rounded-full bg-[#0B261A]/60 hover:bg-[#0B261A]/85 backdrop-blur-md text-[#F4F5F0] inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Calm Bottom Caption */}
      <div className="relative z-10 p-5 sm:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="max-w-lg">
          <p className="text-xs font-medium text-[#EED06B]">
            {current.discipline}
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F9FAF7] mt-1 leading-snug">
            {current.title}
          </h2>
          <p className="mt-1 text-xs text-[#D4E3D8]/85">
            {current.studentCredit}, {current.yearGroup}
          </p>
        </div>

        <Link
          to={current.to}
          className="self-start sm:self-end shrink-0 rounded-full bg-[#F9FAF7]/92 hover:bg-[#F9FAF7] text-[#0B261A] px-4 py-2 text-xs font-semibold transition-colors"
        >
          {current.ctaLabel}
        </Link>
      </div>
    </section>
  );
}
