import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { EASE_SMOOTH } from './Motion';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  actions?: React.ReactNode;
}

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  breadcrumbs = [],
  image,
  imageAlt,
  imageCaption,
  actions,
}: PageHeaderProps) {
  useEffect(() => {
    document.title = `${title} | Western Springs College`;
    return () => {
      document.title = 'Western Springs College | Ngā Puna o Waiōrea';
    };
  }, [title]);

  if (image) {
    return (
      <section className="bg-[#06291D] text-white overflow-hidden">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_SMOOTH }}
              className="lg:col-span-6"
            >
              {breadcrumbs.length > 0 && (
                <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-white/65">
                  <Link to="/home" className="hover:text-[#F5DC8E] transition-colors">
                    Home
                  </Link>
                  {breadcrumbs.map((crumb, idx) => (
                    <span key={idx} className="inline-flex items-center gap-1.5">
                      <ChevronRight className="h-3 w-3 opacity-50" />
                      {crumb.to ? (
                        <Link to={crumb.to} className="hover:text-[#F5DC8E] transition-colors">
                          {crumb.label}
                        </Link>
                      ) : (
                        <span className="text-[#F5DC8E]">{crumb.label}</span>
                      )}
                    </span>
                  ))}
                </nav>
              )}

              {eyebrow && (
                <p className="text-xs font-semibold text-[#F5DC8E] mb-3">{eyebrow}</p>
              )}
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.08] text-white">
                {title}
              </h1>
              {subtitle && (
                <p className="mt-4 text-base sm:text-lg text-white/80 leading-relaxed max-w-xl">
                  {subtitle}
                </p>
              )}
              {actions && <div className="mt-7 flex flex-wrap gap-3">{actions}</div>}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1, ease: EASE_SMOOTH }}
              className="lg:col-span-6"
            >
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl bg-[#07291F]">
                <img
                  src={image}
                  alt={imageAlt || title}
                  className="h-full w-full object-cover"
                />
                {imageCaption && (
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent px-5 py-3.5">
                    <p className="text-xs text-white/90">{imageCaption}</p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[#E6EDE8]">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE_SMOOTH }}
        >
          {breadcrumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-[#526059]">
              <Link to="/home" className="hover:text-[#0B3D2E] transition-colors">
                Home
              </Link>
              {breadcrumbs.map((crumb, idx) => (
                <span key={idx} className="inline-flex items-center gap-1.5">
                  <ChevronRight className="h-3 w-3 opacity-45" />
                  {crumb.to ? (
                    <Link to={crumb.to} className="hover:text-[#0B3D2E] transition-colors">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-[#0B3D2E] font-medium">{crumb.label}</span>
                  )}
                </span>
              ))}
            </nav>
          )}

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              {eyebrow && (
                <p className="text-xs font-semibold text-[#157A56] mb-2.5">{eyebrow}</p>
              )}
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.08] text-[#111815]">
                {title}
              </h1>
              {subtitle && (
                <p className="mt-4 text-base sm:text-lg text-[#526059] leading-relaxed">
                  {subtitle}
                </p>
              )}
            </div>
            {actions && <div className="flex flex-wrap gap-3 shrink-0">{actions}</div>}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
