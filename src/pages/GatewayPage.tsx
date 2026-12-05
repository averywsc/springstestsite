import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { WSC_MEDIA } from '../config/media';
import { HERO_VIDEO_CONFIG } from '../config/heroVideo';
import { EXTERNAL_SERVICES } from '../config/navigation';
import { EASE_SMOOTH } from '../components/Motion';

/**
 * Iconic Starting Gateway Page at `/`
 * - Desktop: left/right transparent logos floating in the white band on either side of the hongi.
 * - Mobile: top title + unobstructed central window clearly revealing both faces doing hongi +
 *   sleek side-by-side path cards neatly docked near the bottom.
 */
export function GatewayPage() {
  const [hovered, setHovered] = useState<'wsc' | 'waiorea' | null>(null);
  const [entering, setEntering] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'Welcome to Western Springs College | Ngā Puna o Waiōrea';
  }, []);

  const handleEnterWsc = () => {
    sessionStorage.setItem('wsc_path_chosen', '1');
    setEntering(true);
    setTimeout(() => {
      navigate('/home');
    }, 280);
  };

  return (
    <motion.div
      animate={{ opacity: entering ? 0 : 1 }}
      transition={{ duration: 0.28, ease: EASE_SMOOTH }}
      className="relative min-h-[100dvh] w-full overflow-x-hidden bg-[#0B1E15] flex flex-col justify-between select-none"
    >
      {/* Full-bleed Iconic Hongi Photograph framed so both faces sit cleanly in center */}
      <motion.div
        initial={{ scale: 1.03, opacity: 0.9 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.1, ease: EASE_SMOOTH }}
        className="fixed inset-0 pointer-events-none"
      >
        <img
          src={WSC_MEDIA.gatewayHongiBg}
          alt="Western Springs College and Ngā Puna o Waiōrea hongi"
          className="h-full w-full object-cover object-[center_46%] md:object-center scale-x-[-1] brightness-[0.93] contrast-[0.98]"
        />
        <div
          className="absolute inset-x-0 top-0 h-[36%] md:h-[42%]"
          style={{
            background:
              'linear-gradient(180deg, rgba(9, 26, 18, 0.84) 0%, rgba(9, 26, 18, 0.36) 58%, rgba(9, 26, 18, 0) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-[34%] md:h-[22%]"
          style={{
            background:
              'linear-gradient(0deg, rgba(9, 26, 18, 0.82) 0%, rgba(9, 26, 18, 0.32) 55%, rgba(9, 26, 18, 0) 100%)',
          }}
        />
      </motion.div>

      {/* Clean Minimal Top Title */}
      <header className="relative z-20 pt-7 sm:pt-12 md:pt-14 px-5 sm:px-6 text-center text-[#F4F5F0]">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE_SMOOTH }}
          className="mx-auto max-w-2xl"
        >
          <h1 className="font-display text-[1.65rem] sm:text-4xl md:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[#F4F5F0] drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)]">
            Western Springs College
            <span className="block font-medium text-base sm:text-2xl md:text-3xl text-[#F4F5F0]/88 mt-1">
              Ngā Puna o Waiōrea
            </span>
          </h1>
          <p className="mt-2.5 sm:mt-3 text-[11px] sm:text-sm font-semibold tracking-[0.18em] uppercase text-[#EED06B]">
            Choose your path
          </p>
        </motion.div>
      </header>

      {/* Path Selectors:
          - Mobile: docked neatly at the bottom in a 2-column row so the hongi faces remain 100% visible in the middle
          - Desktop: floating on left/right ends of the white band around the central hongi */}
      <main className="relative z-20 flex-1 flex items-end md:items-center justify-center px-4 sm:px-8 lg:px-20 pb-3 pt-24 md:py-10">
        <div className="w-full max-w-[1320px] grid grid-cols-2 md:grid-cols-12 items-stretch md:items-center gap-3 sm:gap-5 md:gap-4">
          {/* Left: Western Springs College */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: hovered === 'waiorea' ? 0.42 : 1 }}
            transition={{ duration: 0.4, ease: EASE_SMOOTH }}
            className="col-span-1 md:col-span-4 flex justify-center md:justify-start"
          >
            <motion.button
              type="button"
              onClick={handleEnterWsc}
              onMouseEnter={() => setHovered('wsc')}
              onMouseLeave={() => setHovered(null)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              aria-label="Enter Western Springs College"
              className="group w-full md:w-auto flex flex-col items-center justify-between text-center px-3 py-4 sm:px-5 sm:py-5 md:px-6 rounded-2xl bg-[#F1F3EE]/92 backdrop-blur-md shadow-[0_14px_34px_-10px_rgba(9,26,18,0.5)] md:bg-transparent md:backdrop-blur-none md:shadow-none cursor-pointer focus:outline-none"
            >
              <div className="flex-1 flex items-center justify-center">
                <img
                  src={WSC_MEDIA.logoWscStacked}
                  alt="Western Springs College Whaia te Mātauranga"
                  className="h-[5.25rem] sm:h-28 md:h-36 lg:h-40 w-auto object-contain"
                />
              </div>
              <span className="mt-2.5 sm:mt-3 inline-flex items-center gap-1 sm:gap-1.5 text-[11px] sm:text-xs font-semibold text-[#0A6E3B] opacity-85 group-hover:opacity-100 transition-opacity">
                <span>Enter school</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </motion.button>
          </motion.div>

          {/* Sacred Hongi Centre Space on Desktop */}
          <div className="hidden md:block md:col-span-4" aria-hidden="true" />

          {/* Right: Ngā Puna o Waiōrea */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: hovered === 'wsc' ? 0.42 : 1 }}
            transition={{ duration: 0.4, ease: EASE_SMOOTH }}
            className="col-span-1 md:col-span-4 flex justify-center md:justify-end"
          >
            <motion.a
              href={EXTERNAL_SERVICES.waiorea}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setHovered('waiorea')}
              onMouseLeave={() => setHovered(null)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              aria-label="Visit Ngā Puna o Waiōrea"
              className="group w-full md:w-auto flex flex-col items-center justify-between text-center px-3 py-4 sm:px-5 sm:py-5 md:px-6 rounded-2xl bg-[#F1F3EE]/92 backdrop-blur-md shadow-[0_14px_34px_-10px_rgba(9,26,18,0.5)] md:bg-transparent md:backdrop-blur-none md:shadow-none focus:outline-none"
            >
              <div className="flex-1 flex items-center justify-center">
                <img
                  src={WSC_MEDIA.logoWaiorea}
                  alt="Ngā Puna o Waiōrea Whāia te Manu Mātauranga"
                  className="h-[4.5rem] sm:h-24 md:h-32 lg:h-36 w-auto object-contain"
                />
              </div>
              <span className="mt-2.5 sm:mt-4 inline-flex items-center gap-1 sm:gap-1.5 text-[11px] sm:text-xs font-semibold text-[#0A6E3B] opacity-85 group-hover:opacity-100 transition-opacity">
                <span>Visit Waiōrea</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </motion.a>
          </motion.div>
        </div>
      </main>

      {/* Silently warm up the hero drone video in browser cache while user is on the gateway */}
      <video
        src={HERO_VIDEO_CONFIG.src}
        preload="auto"
        muted
        playsInline
        aria-hidden="true"
        className="hidden"
      />

      {/* Quiet Minimal Footer */}
      <footer className="relative z-20 pb-4 sm:pb-6 pt-1 px-5 text-center">
        <p className="text-[11px] sm:text-xs font-medium text-[#F4F5F0]/75">
          100 Motions Road, Western Springs, Auckland
        </p>
        <p className="mt-1 sm:mt-0 sm:absolute sm:right-6 sm:bottom-6 text-[10.5px] sm:text-[11px] text-[#D4E3D8]/65">
          Concept built by Avery Beuth :)
        </p>
      </footer>
    </motion.div>
  );
}
