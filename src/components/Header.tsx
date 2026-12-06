import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Menu, Search, X } from 'lucide-react';
import {
  EXTERNAL_SERVICES,
  PRIMARY_NAVIGATION,
  type PrimaryNavSection,
} from '../config/navigation';
import { WSC_MEDIA } from '../config/media';
import { EASE_SMOOTH } from './Motion';
import { MorphingBrandLogo } from './MorphingBrandLogo';

interface HeaderProps {
  onOpenSearch: () => void;
}

export function Header({ onOpenSearch }: HeaderProps) {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [navHovered, setNavHovered] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const logoAnchorRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();

  const isHomePage = location.pathname === '/home';
  const { scrollY } = useScroll();
  // Smoothly cross-fade the top-left corner logo IN right as the dead-centre hero lockup glides into the corner
  const cornerLogoOpacity = useTransform(scrollY, [235, 330], [0, 1]);
  const cornerLogoScale = useTransform(scrollY, [235, 330], [0.9, 1]);

  useEffect(() => {
    setOpenMenuId(null);
    setMobileOpen(false);
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 260);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenuId(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenuId(null);
        setMobileOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenSearch();
      }
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKey);
    };
  }, [onOpenSearch]);

  const activeSection: PrimaryNavSection | undefined = PRIMARY_NAVIGATION.find(
    (s) => s.id === openMenuId && s.groups
  );

  const isMenuActive = Boolean(openMenuId || mobileOpen);
  const isTransparent = isHomePage && !scrolled && !isMenuActive && !navHovered;

  return (
    <>
      {isHomePage && <MorphingBrandLogo anchorRef={logoAnchorRef} forceDocked={isMenuActive} />}

      <header
        ref={headerRef}
        onMouseEnter={() => setNavHovered(true)}
        onMouseLeave={() => {
          setNavHovered(false);
          setOpenMenuId(null);
        }}
        className={`${isHomePage ? 'fixed' : 'sticky'} top-0 inset-x-0 z-40 transition-[background-color,box-shadow,backdrop-filter] duration-[900ms] ease-out ${
          isTransparent
            ? 'bg-[#F1F3EE]/0 backdrop-blur-none shadow-none'
            : 'bg-[#F1F3EE]/92 backdrop-blur-xl shadow-[0_1px_0_rgba(11,38,26,0.06),0_8px_28px_-14px_rgba(11,38,26,0.08)]'
        }`}
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12 h-[64px] sm:h-[74px] flex items-center justify-between gap-4 sm:gap-6">
          {/* Top-left corner official WSC logo: hidden on /home at scroll=0, smoothly merges in as centred title glides up */}
          <div ref={logoAnchorRef} className="shrink-0 w-[96px] sm:w-[108px] h-[34px] sm:h-[38px] flex items-center">
            <motion.div
              style={
                isHomePage && !isMenuActive
                  ? { opacity: cornerLogoOpacity, scale: cornerLogoScale }
                  : { opacity: 1, scale: 1 }
              }
              className="w-full h-full origin-left"
            >
              <Link
                to="/home"
                onClick={() => {
                  if (isHomePage) window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="flex items-center h-full w-full"
              >
                <img
                  src={WSC_MEDIA.logo}
                  alt="Western Springs College"
                  className="h-8 sm:h-9 w-auto object-contain object-left"
                />
              </Link>
            </motion.div>
          </div>

          {/* Primary Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
            {PRIMARY_NAVIGATION.map((section) => {
              const isOpen = openMenuId === section.id;
              const linkClass = isTransparent
                ? 'text-[#E3ECE6] hover:text-[#F9FAF7]'
                : isOpen
                  ? 'text-[#0A6E3B] bg-[#E6EDE8]'
                  : 'text-[#141D18] hover:text-[#0A6E3B]';

              if (section.to && !section.groups) {
                return (
                  <Link
                    key={section.id}
                    to={section.to}
                    onMouseEnter={() => setOpenMenuId(null)}
                    className={`px-3.5 py-2 rounded-lg text-[13.5px] font-medium transition-colors duration-700 ease-out ${linkClass}`}
                  >
                    {section.label}
                  </Link>
                );
              }

              return (
                <button
                  key={section.id}
                  type="button"
                  aria-expanded={isOpen}
                  onMouseEnter={() => setOpenMenuId(section.id)}
                  onClick={() => setOpenMenuId(isOpen ? null : section.id)}
                  className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-[13.5px] font-medium transition-colors duration-700 ease-out cursor-pointer ${linkClass}`}
                >
                  {section.label}
                  <ChevronDown
                    className={`h-3.5 w-3.5 opacity-60 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Clean Right Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              className={`inline-flex items-center justify-center h-9 w-9 sm:w-auto sm:px-3.5 sm:gap-2 rounded-full text-xs font-medium transition-colors duration-700 ease-out cursor-pointer ${
                isTransparent
                  ? 'bg-white/14 hover:bg-white/24 backdrop-blur-md text-[#E3ECE6]'
                  : 'bg-[#E6EDE8] hover:bg-[#DCE7DF] text-[#141D18]'
              }`}
              aria-label="Search website"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden xl:inline">Search</span>
            </button>

            <Link
              to="/students"
              className={`hidden sm:inline-flex items-center rounded-full px-3.5 py-2 text-xs font-semibold transition-colors duration-700 ease-out ${
                isTransparent
                  ? 'bg-white/14 hover:bg-white/24 backdrop-blur-md text-[#E3ECE6]'
                  : 'bg-[#E6EDE8] hover:bg-[#DCE7DF] text-[#0B261A]'
              }`}
            >
              Student Hub
            </Link>

            <a
              href={EXTERNAL_SERVICES.parentStudentPortal}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden md:inline-flex items-center gap-1 rounded-full px-3 py-2 text-xs font-medium transition-colors duration-700 ease-out ${
                isTransparent
                  ? 'text-[#E3ECE6] hover:text-[#F9FAF7]'
                  : 'text-[#4D5B53] hover:text-[#141D18]'
              }`}
            >
              Portal
              <ArrowUpRight className="h-3 w-3 opacity-60" />
            </a>

            <Link
              to="/enrolment"
              className="hidden sm:inline-flex items-center rounded-full px-5 py-2 text-xs font-semibold bg-[#0A6E3B] hover:bg-[#0B261A] text-[#F9FAF7] transition-colors"
            >
              Enrol
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden inline-flex items-center justify-center h-9 w-9 rounded-full transition-colors duration-700 ease-out cursor-pointer ${
                isTransparent
                  ? 'bg-white/14 hover:bg-white/24 backdrop-blur-md text-[#E3ECE6]'
                  : 'bg-[#E6EDE8] hover:bg-[#DCE7DF] text-[#141D18]'
              }`}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>

        {/* Clean Floating Desktop Mega-Menu */}
        <AnimatePresence>
          {activeSection && activeSection.groups && (
            <motion.div
              key={activeSection.id}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.28, ease: EASE_SMOOTH }}
              onMouseLeave={() => setOpenMenuId(null)}
              className="hidden lg:block absolute inset-x-0 top-full pt-2 px-8"
            >
              <div className="mx-auto max-w-[1220px] rounded-2xl bg-[#F9FAF7] shadow-[0_24px_64px_-16px_rgba(11,38,26,0.16),0_0_0_1px_rgba(11,38,26,0.06)] p-8">
                <div
                  className={`grid gap-10 ${
                    activeSection.groups.length === 3
                      ? 'grid-cols-3'
                      : activeSection.groups.length === 2
                        ? 'grid-cols-2 max-w-4xl'
                        : 'grid-cols-1 max-w-lg'
                  }`}
                >
                  {activeSection.groups.map((group, idx) => (
                    <div key={idx}>
                      {group.heading && (
                        <p className="text-xs font-semibold text-[#006B38] mb-3 px-3">
                          {group.heading}
                        </p>
                      )}
                      <ul className="space-y-0.5">
                        {group.items.map((item) => (
                          <li key={item.label}>
                            {item.external && item.href ? (
                              <a
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-start justify-between gap-3 py-2 px-3 rounded-lg hover:bg-[#F6F6F4] transition-colors"
                              >
                                <div>
                                  <span className="text-sm font-medium text-[#111312] group-hover:text-[#006B38] inline-flex items-center gap-1.5">
                                    {item.label}
                                    <ArrowUpRight className="h-3.5 w-3.5 opacity-40 group-hover:opacity-100" />
                                  </span>
                                  {item.description && (
                                    <p className="text-xs text-[#5A625E] mt-0.5">{item.description}</p>
                                  )}
                                </div>
                                {item.badge && (
                                  <span className="rounded text-[10px] font-semibold px-2 py-0.5 bg-[#F6F6F4] text-[#5A625E] shrink-0">
                                    {item.badge}
                                  </span>
                                )}
                              </a>
                            ) : (
                              <Link
                                to={item.to || '/home'}
                                onClick={() => setOpenMenuId(null)}
                                className="group block py-2 px-3 rounded-lg hover:bg-[#F6F6F4] transition-colors"
                              >
                                <span className="text-sm font-medium text-[#111312] group-hover:text-[#006B38]">
                                  {item.label}
                                </span>
                                {item.description && (
                                  <p className="text-xs text-[#5A625E] mt-0.5">{item.description}</p>
                                )}
                              </Link>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Clean Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: EASE_SMOOTH }}
              className="lg:hidden bg-[#F9FAF7] shadow-2xl overflow-hidden"
            >
              <div className="max-h-[calc(100vh-5rem)] overflow-y-auto px-5 py-5 space-y-1.5">
                {PRIMARY_NAVIGATION.map((section) => {
                  if (section.to && !section.groups) {
                    return (
                      <Link
                        key={section.id}
                        to={section.to}
                        className="block px-4 py-3 rounded-xl font-display text-base font-semibold text-[#111312] hover:bg-[#F6F6F4]"
                      >
                        {section.label}
                      </Link>
                    );
                  }
                  const expanded = mobileExpanded === section.id;
                  return (
                    <div key={section.id} className="rounded-xl overflow-hidden bg-[#F6F6F4]">
                      <button
                        type="button"
                        onClick={() => setMobileExpanded(expanded ? null : section.id)}
                        className="w-full px-4 py-3 flex items-center justify-between font-display text-base font-semibold text-[#111312] cursor-pointer"
                      >
                        <span>{section.label}</span>
                        <ChevronDown
                          className={`h-4 w-4 text-[#006B38] transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {expanded && section.groups && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="px-4 pb-4 space-y-4 overflow-hidden"
                          >
                            {section.groups.map((grp, idx) => (
                              <div key={idx}>
                                {grp.heading && (
                                  <p className="text-xs font-semibold text-[#006B38] mb-1.5">
                                    {grp.heading}
                                  </p>
                                )}
                                <ul className="space-y-1">
                                  {grp.items.map((item) => (
                                    <li key={item.label}>
                                      {item.external && item.href ? (
                                        <a
                                          href={item.href}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="inline-flex items-center gap-1.5 py-1.5 text-sm text-[#5A625E] hover:text-[#111312]"
                                        >
                                          {item.label}
                                          <ArrowUpRight className="h-3.5 w-3.5" />
                                        </a>
                                      ) : (
                                        <Link
                                          to={item.to || '/home'}
                                          className="block py-1.5 text-sm text-[#5A625E] hover:text-[#111312]"
                                        >
                                          {item.label}
                                        </Link>
                                      )}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}

                <div className="pt-4 space-y-2.5">
                  <Link
                    to="/students"
                    className="block text-center py-3 px-4 rounded-full bg-[#0A6E3B] text-[#F9FAF7] text-xs font-semibold"
                  >
                    Open Student Hub
                  </Link>
                  <div className="grid grid-cols-2 gap-2.5">
                    <Link
                      to="/enrolment"
                      className="text-center py-2.5 px-4 rounded-full bg-[#0B261A] text-[#F4F5F0] text-xs font-semibold"
                    >
                      Enrol at Springs
                    </Link>
                    <a
                      href={EXTERNAL_SERVICES.parentStudentPortal}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-center py-2.5 px-4 rounded-full bg-[#E6EDE8] text-[#0B261A] text-xs font-semibold"
                    >
                      School Portal
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
