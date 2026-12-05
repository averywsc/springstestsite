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
 * Uses local, 100% alpha-transparent WSC & Ngā Puna o Waiōrea logos over the
 * local hongi backdrop (softly toned down so it's never glaring bright white),
 * with zero white rectangle pop-in on load.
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
      className="relative min-h-screen w-full overflow-x-hidden bg-[#0B1E15] flex flex-col justify-between select-none"
    >
      {/* Full-bleed Iconic Hongi Photograph (softly toned down to remove harsh white glare) */}
      <motion.div
        initial={{ scale: 1.03, opacity: 0.9 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.1, ease: EASE_SMOOTH }}
        className="fixed inset-0 pointer-events-none"
      >
        <img
          src={WSC_MEDIA.gatewayHongiBg}
          alt="Western Springs College and Ngā Puna o Waiōrea hongi"
          className="h-full w-full object-cover object-center scale-x-[-1] brightness-[0.93] contrast-[0.98]"
        />
        <div
          className="absolute inset-x-0 top-0 h-[42%]"
          style={{
            background:
              'linear-gradient(180deg, rgba(9, 26, 18, 0.8) 0%, rgba(9, 26, 18, 0.34) 55%, rgba(9, 26, 18, 0) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-[22%]"
          style={{
            background:
              'linear-gradient(0deg, rgba(9, 26, 18, 0.7) 0%, rgba(9, 26, 18, 0) 100%)',
          }}
        />
      </motion.div>

      {/* Clean Minimal Top Title */}
      <header className="relative z-20 pt-10 sm:pt-14 px-6 text-center text-[#F4F5F0]">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE_SMOOTH }}
          className="mx-auto max-w-2xl"
        >
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[#F4F5F0]">
            Western Springs College
            <span className="block font-medium text-xl sm:text-3xl text-[#F4F5F0]/88 mt-1">
              Ngā Puna o Waiōrea
            </span>
          </h1>
          <p className="mt-3 text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-[#EED06B]">
            Choose your path
          </p>
        </motion.div>
      </header>

      {/* True Alpha-Transparent Logos Floating Directly in the Band (Zero White Boxes) */}
      <main className="relative z-20 flex-1 flex items-center justify-center px-6 sm:px-12 lg:px-20 py-10">
        <div className="w-full max-w-[1320px] grid grid-cols-1 md:grid-cols-12 items-center gap-8 md:gap-4">
          {/* Left: Western Springs College */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: hovered === 'waiorea' ? 0.42 : 1 }}
            transition={{ duration: 0.4, ease: EASE_SMOOTH }}
            className="md:col-span-4 flex justify-center md:justify-start"
          >
            <motion.button
              type="button"
              onClick={handleEnterWsc}
              onMouseEnter={() => setHovered('wsc')}
              onMouseLeave={() => setHovered(null)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              aria-label="Enter Western Springs College"
              className="group flex flex-col items-center text-center px-6 py-5 rounded-2xl bg-[#F1F3EE]/92 md:bg-transparent cursor-pointer focus:outline-none"
            >
              <img
                src={WSC_MEDIA.logoWscStacked}
                alt="Western Springs College Whaia te Mātauranga"
                className="h-32 sm:h-36 lg:h-40 w-auto object-contain"
              />
              <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A6E3B] opacity-75 group-hover:opacity-100 transition-opacity">
                <span>Enter school</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </motion.button>
          </motion.div>

          {/* Sacred Hongi Centre Space */}
          <div className="hidden md:block md:col-span-4" aria-hidden="true" />

          {/* Right: Ngā Puna o Waiōrea */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: hovered === 'wsc' ? 0.42 : 1 }}
            transition={{ duration: 0.4, ease: EASE_SMOOTH }}
            className="md:col-span-4 flex justify-center md:justify-end"
          >
            <motion.a
              href={EXTERNAL_SERVICES.waiorea}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setHovered('waiorea')}
              onMouseLeave={() => setHovered(null)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              aria-label="Visit Ngā Puna o Waiōrea"
              className="group flex flex-col items-center text-center px-6 py-5 rounded-2xl bg-[#F1F3EE]/92 md:bg-transparent focus:outline-none"
            >
              <img
                src={WSC_MEDIA.logoWaiorea}
                alt="Ngā Puna o Waiōrea Whāia te Manu Mātauranga"
                className="h-28 sm:h-32 lg:h-36 w-auto object-contain"
              />
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A6E3B] opacity-75 group-hover:opacity-100 transition-opacity">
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
      <footer className="relative z-20 pb-6 px-6 text-center">
        <p className="text-xs font-medium text-[#F4F5F0]/75">
          100 Motions Road, Western Springs, Auckland
        </p>
        <p className="mt-1.5 sm:mt-0 sm:absolute sm:right-6 sm:bottom-6 text-[11px] text-[#D4E3D8]/65">
          Test site built by Avery Beuth :)
        </p>
      </footer>
    </motion.div>
  );
}
