import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

interface RichContentProps {
  html: string;
  className?: string;
}

/**
 * Renders sanitized verbatim HTML reconstructed from westernsprings.school.nz
 * while intercepting internal SPA links so navigation stays instant and seamless.
 */
export function RichContent({ html, className = '' }: RichContentProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href) return;

      // Let external, mailto, tel, and PDF/file links work normally
      if (
        href.startsWith('http://') ||
        href.startsWith('https://') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:')
      ) {
        return;
      }

      if (href.startsWith('#')) {
        const dest = document.getElementById(href.slice(1));
        if (dest) {
          e.preventDefault();
          dest.scrollIntoView({ behavior: 'smooth' });
        }
        return;
      }

      if (href.startsWith('/')) {
        e.preventDefault();
        navigate(href);
      }
    };

    el.addEventListener('click', handleClick);
    return () => el.removeEventListener('click', handleClick);
  }, [navigate, html]);

  return (
    <div
      ref={containerRef}
      className={`wsc-prose ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
