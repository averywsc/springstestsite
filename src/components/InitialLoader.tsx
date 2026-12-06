import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { WSC_MEDIA } from '../config/media';
import { HERO_VIDEO_CONFIG } from '../config/heroVideo';
import { EASE_SMOOTH } from './Motion';

const CRITICAL_IMAGES = [
  WSC_MEDIA.gatewayHongiBg,
  WSC_MEDIA.logoWscStacked,
  WSC_MEDIA.logoWaiorea,
  WSC_MEDIA.logo,
  WSC_MEDIA.crestHero,
  HERO_VIDEO_CONFIG.posterSrc,
];

function preloadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = src;
    if (img.complete) {
      if (typeof img.decode === 'function') {
        img.decode().then(() => resolve()).catch(() => resolve());
      } else {
        resolve();
      }
      return;
    }
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(() => resolve()).catch(() => resolve());
      } else {
        resolve();
      }
    };
    img.onerror = () => resolve();
  });
}

/**
 * Tiny, minimal preloader that decodes critical gateway & brand images
 * before revealing the page so logos and photography appear cleanly at once.
 */
export function InitialLoader() {
  const { pathname } = useLocation();
  const isStudentHub = pathname.startsWith('/students') || pathname === '/student-hub';
  const [visible, setVisible] = useState(!isStudentHub);
  const [progress, setProgress] = useState(12);

  useEffect(() => {
    if (isStudentHub) {
      setVisible(false);
      return;
    }
    let cancelled = false;
    let loaded = 0;
    const total = CRITICAL_IMAGES.length;
    const startedAt = performance.now();

    const finish = () => {
      if (cancelled) return;
      setProgress(100);
      const elapsed = performance.now() - startedAt;
      const minDisplayMs = 360;
      const wait = Math.max(0, minDisplayMs - elapsed);
      window.setTimeout(() => {
        if (!cancelled) setVisible(false);
      }, wait + 120);
    };

    // Safety cap so slow connections never stall on the loader
    const safetyTimer = window.setTimeout(finish, 2400);

    Promise.all(
      CRITICAL_IMAGES.map((src) =>
        preloadImage(src).then(() => {
          if (cancelled) return;
          loaded += 1;
          setProgress(Math.round(12 + (loaded / total) * 88));
        })
      )
    ).then(() => {
      window.clearTimeout(safetyTimer);
      finish();
    });

    return () => {
      cancelled = true;
      window.clearTimeout(safetyTimer);
    };
  }, [isStudentHub]);

  if (isStudentHub) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="wsc-initial-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: EASE_SMOOTH }}
          aria-label="Loading Western Springs College"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0B1E15] select-none"
        >
          <motion.img
            src={WSC_MEDIA.crestHero}
            alt=""
            aria-hidden="true"
            initial={{ opacity: 0.65, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: EASE_SMOOTH }}
            className="h-9 w-auto object-contain"
          />

          <div className="mt-5 h-[2px] w-24 overflow-hidden rounded-full bg-[#D4E3D8]/15">
            <motion.div
              className="h-full rounded-full bg-[#D9AC26]"
              initial={{ width: '12%' }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
