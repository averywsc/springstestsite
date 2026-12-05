import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, Pause, Play } from 'lucide-react';
import { HERO_VIDEO_CONFIG } from '../config/heroVideo';
import { EASE_SMOOTH } from './Motion';

// Clean text-free lush aerial forest segment of the temporary placeholder video (skips opening title card)
const PLACEHOLDER_START_SEC = 14;
const PLACEHOLDER_END_SEC = 94;

/**
 * Decoupled Cinematic Aerial Drone Video Hero.
 * Automatically seeks past any opening text card on placeholder footage and loops cleanly
 * over lush green aerial forest canopy. Driven strictly by src/config/heroVideo.ts.
 */
export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoReady, setVideoReady] = useState(!HERO_VIDEO_CONFIG.isPlaceholder);
  const { scrollY } = useScroll();

  const smoothScroll = useSpring(scrollY, {
    stiffness: 150,
    damping: 26,
    mass: 0.35,
  });

  const videoScale = useTransform(smoothScroll, [0, 750], [1.02, 1.12]);
  const videoY = useTransform(smoothScroll, [0, 750], ['0%', '8%']);
  const chromeOpacity = useTransform(smoothScroll, [0, 200], [1, 0]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const handleLoadedMetadata = () => {
      if (HERO_VIDEO_CONFIG.isPlaceholder && el.duration > PLACEHOLDER_START_SEC + 5) {
        el.currentTime = PLACEHOLDER_START_SEC;
      } else {
        setVideoReady(true);
      }
      if (!prefersReduced) {
        el.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      } else {
        el.pause();
        setIsPlaying(false);
      }
    };

    const handleSeeked = () => {
      setVideoReady(true);
    };

    const handleTimeUpdate = () => {
      if (HERO_VIDEO_CONFIG.isPlaceholder && el.currentTime >= PLACEHOLDER_END_SEC) {
        el.currentTime = PLACEHOLDER_START_SEC;
      }
    };

    el.addEventListener('loadedmetadata', handleLoadedMetadata);
    el.addEventListener('seeked', handleSeeked);
    el.addEventListener('timeupdate', handleTimeUpdate);

    if (el.readyState >= 1) {
      handleLoadedMetadata();
    }

    return () => {
      el.removeEventListener('loadedmetadata', handleLoadedMetadata);
      el.removeEventListener('seeked', handleSeeked);
      el.removeEventListener('timeupdate', handleTimeUpdate);
    };
  }, []);

  const togglePlayback = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      aria-label="Western Springs College Campus Aerial Hero"
      className="relative w-full h-[120vh] min-h-[760px] bg-[#0B291C] text-white"
    >
      <h1 className="sr-only">Western Springs College, Whaia te Mātauranga</h1>

      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between">
        {/* Full-bleed lush green aerial forest footage (fades in smoothly once past intro card) */}
        <motion.div
          style={{ scale: videoScale, y: videoY }}
          className="absolute inset-0 will-change-transform bg-[#0B291C]"
        >
          <video
            ref={videoRef}
            className={`h-full w-full object-cover object-center transition-opacity duration-500 ${
              videoReady ? 'opacity-100' : 'opacity-0'
            }`}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
          >
            <source src={HERO_VIDEO_CONFIG.src} type={HERO_VIDEO_CONFIG.mimeType} />
          </video>
        </motion.div>

        {/* Clean dark emerald vignette for crisp typography */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(8,29,19,0.52) 0%, rgba(8,29,19,0.28) 48%, rgba(8,29,19,0.72) 100%)',
          }}
        />

        {/* Top Spacer clearing transparent floating navbar */}
        <div className="h-[74px] shrink-0" />

        {/* Open Middle Stage where MorphingBrandLogo sits cleanly centered */}
        <div className="flex-1" aria-hidden="true" />

        {/* Minimal Bottom Bar */}
        <motion.div
          style={{ opacity: chromeOpacity }}
          className="relative z-30 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12 pb-10 sm:pb-12"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.75, delay: 0.2, ease: EASE_SMOOTH }}
              className="text-xs sm:text-sm font-medium text-white/85"
            >
              Ngā Puna o Waiōrea, 100 Motions Road, Auckland
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.75, delay: 0.28, ease: EASE_SMOOTH }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <Link
                to="/enrolment"
                className="group inline-flex items-center gap-2 rounded-full bg-[#0A6E3B] hover:bg-[#0D8547] text-[#F9FAF7] px-6 py-2.5 text-sm font-semibold shadow-lg transition-colors"
              >
                Enrolment
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/enrolment/prospectus"
                className="inline-flex items-center rounded-full bg-white/14 hover:bg-white/24 backdrop-blur-md px-5 py-2.5 text-sm font-medium text-[#F4F5F0] transition-colors"
              >
                Prospectus
              </Link>
              <button
                type="button"
                onClick={togglePlayback}
                className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-white/14 hover:bg-white/24 backdrop-blur-md text-[#F4F5F0] transition-colors cursor-pointer"
                aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </button>
              <a
                href="#welcome-springs"
                aria-label="Scroll to explore"
                className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-white/14 hover:bg-white/24 backdrop-blur-md text-[#F4F5F0] transition-colors"
              >
                <motion.span
                  animate={{ y: [0, 3, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <ArrowDown className="h-4 w-4" />
                </motion.span>
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
