import { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  type HTMLMotionProps,
} from 'framer-motion';

export const EASE_SMOOTH: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface RevealProps extends HTMLMotionProps<'div'> {
  delay?: number;
  y?: number;
}

export function Reveal({
  children,
  delay = 0,
  y = 22,
  className = '',
  ...rest
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.65, delay, ease: EASE_SMOOTH }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGrid({
  children,
  className = '',
  stagger = 0.08,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.58, ease: EASE_SMOOTH },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxImage({
  src,
  alt,
  className = '',
  aspect = 'aspect-[16/10]',
}: {
  src: string;
  alt: string;
  className?: string;
  aspect?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden rounded-xl bg-[#0B1F17] ${aspect} ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        style={{ y }}
        className="h-[114%] w-full object-cover -mt-[7%] will-change-transform"
        loading="lazy"
      />
    </div>
  );
}
