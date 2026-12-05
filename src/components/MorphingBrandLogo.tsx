import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { WSC_MEDIA } from '../config/media';
import { EASE_SMOOTH } from './Motion';

interface MorphingBrandLogoProps {
  /** Ref to the exact top-left navbar brand anchor */
  anchorRef: React.RefObject<HTMLDivElement | null>;
  /** When true (e.g. mega-menu or mobile drawer open), dock immediately */
  forceDocked?: boolean;
}

/**
 * Dead-centre hero lockup:
 *   [nice small authentic WSC crest]
 *   WESTERN SPRINGS COLLEGE   (one clean line in the bold logo font)
 *   WHĀIA TE MĀTAURANGA
 *
 * Smoothly glides diagonally from dead-centre of the screen directly into the
 * top-left corner of the navbar on scroll, merging seamlessly into the corner logo.
 */
export function MorphingBrandLogo({ anchorRef, forceDocked = false }: MorphingBrandLogoProps) {
  const { scrollY } = useScroll();
  const smoothScroll = useSpring(scrollY, {
    stiffness: 155,
    damping: 26,
    mass: 0.35,
  });

  const [metrics, setMetrics] = useState({
    startX: 720,
    startY: 450,
    endX: 98,
    endY: 37,
    endScale: 0.24,
  });

  useEffect(() => {
    const measure = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const rect = anchorRef.current?.getBoundingClientRect();

      const endX = rect ? rect.left + rect.width / 2 : 98;
      const endY = rect ? rect.top + rect.height / 2 : 37;

      setMetrics({
        startX: vw / 2,
        startY: vh * 0.43,
        endX,
        endY,
        endScale: vw < 640 ? 0.34 : 0.24,
      });
    };

    measure();
    window.addEventListener('resize', measure);
    const t = setTimeout(measure, 120);
    return () => {
      window.removeEventListener('resize', measure);
      clearTimeout(t);
    };
  }, [anchorRef]);

  const x = useTransform(smoothScroll, [0, 340], [metrics.startX, metrics.endX]);
  const y = useTransform(smoothScroll, [0, 340], [metrics.startY, metrics.endY]);
  const scale = useTransform(smoothScroll, [0, 340], [1, metrics.endScale]);
  const opacity = useTransform(smoothScroll, [235, 330], [1, 0]);
  const mottoOpacity = useTransform(smoothScroll, [0, 140], [1, 0]);

  if (forceDocked) return null;

  return (
    <motion.div
      style={{
        x,
        y,
        scale,
        opacity,
        translateX: '-50%',
        translateY: '-50%',
      }}
      className="fixed top-0 left-0 z-30 pointer-events-none will-change-transform text-center"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.85, ease: EASE_SMOOTH }}
        className="flex flex-col items-center px-4"
      >
        {/* Nice small authentic WSC tuna wave crest perched cleanly above the single-line title */}
        <img
          src={WSC_MEDIA.crestHero}
          alt=""
          aria-hidden="true"
          className="h-7 sm:h-9 md:h-10 w-auto object-contain mb-3 drop-shadow-[0_3px_14px_rgba(0,0,0,0.4)]"
        />

        {/* Single crisp line in the bold geometric logo font — softly toned down with subtle botanical green tint */}
        <span className="font-display font-extrabold uppercase whitespace-nowrap text-[clamp(1.05rem,4.3vw,4rem)] leading-none tracking-[0.035em] sm:tracking-[0.04em] text-[#D4E3D8] drop-shadow-[0_4px_26px_rgba(0,0,0,0.48)]">
          WESTERN SPRINGS COLLEGE
        </span>

        {/* Official school motto underneath with subtle warm kōwhai yellow glow */}
        <motion.span
          style={{ opacity: mottoOpacity }}
          className="mt-2.5 sm:mt-3 font-display font-semibold uppercase text-[clamp(0.66rem,1.25vw,1.02rem)] tracking-[0.22em] sm:tracking-[0.26em] text-[#E4C869] drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]"
        >
          WHAIA TE MĀTAURANGA
        </motion.span>
      </motion.div>
    </motion.div>
  );
}
