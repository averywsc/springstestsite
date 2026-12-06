import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Settings } from 'lucide-react';
import { WSC_MEDIA } from '../config/media';
import { getStudentRootStyle, useStudentPrefs } from '../data/studentPrefs';
import { StudentCustomizeDrawer } from './StudentCustomizeDrawer';

interface StudentHubShellProps {
  title: string;
  subtitle?: string;
  heroImage?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}

const HUB_TABS = [
  { label: 'Home', to: '/students', exact: true },
  { label: 'Events', to: '/students/events' },
  { label: 'NCEA Guide', to: '/students/ncea' },
  { label: 'Helpful Links', to: '/students/helpful-links' },
  { label: 'Contacts', to: '/students/key-contacts' },
  { label: 'Library', to: '/students/library' },
  { label: 'Lit/Num', to: '/students/litnum-exams' },
  { label: 'Te Reo Māori', to: '/students/te-reo-maori' },
];

/**
 * Standalone, calm shell for Student Hub subpages (/students/*).
 * Inherits the student's saved Light/Dark theme, primary/secondary colours, and font.
 */
export function StudentHubShell({
  title,
  subtitle,
  heroImage = WSC_MEDIA.studentHeroBanner,
  actions,
  children,
}: StudentHubShellProps) {
  const { pathname } = useLocation();
  const {
    prefs,
    updatePrefs,
    toggleApp,
    moveAppByStep,
    moveSection,
    addShortcut,
    updateShortcutIcon,
    removeShortcut,
    resetPrefs,
  } = useStudentPrefs();
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return (
    <div
      data-theme={prefs.theme}
      data-custom-surfaces={prefs.useCustomSurfaceColors ? 'true' : 'false'}
      style={getStudentRootStyle(prefs)}
      className="student-hub-root min-h-screen flex flex-col transition-colors duration-200"
    >
      {/* Minimal Standalone WSC Student Top Bar (Full-Width Edge-to-Edge) */}
      <header className="bg-[#0B261A] text-[#F4F5F0]">
        <div className="w-full px-5 sm:px-8 lg:px-10 h-[60px] flex items-center justify-between gap-4">
          <Link to="/students" className="flex items-center gap-2.5 shrink-0">
            <img
              src={WSC_MEDIA.crestHero}
              alt="Western Springs College"
              className="h-6 w-auto object-contain"
            />
            <span className="font-display text-xs sm:text-sm font-bold tracking-[0.04em] uppercase text-[#D4E3D8]">
              Springs Student Hub
            </span>
          </Link>

          <nav aria-label="Student Hub Sections" className="hidden lg:flex items-center gap-1">
            {HUB_TABS.map((tab) => {
              const isActive = tab.exact
                ? pathname === tab.to
                : pathname === tab.to || pathname.startsWith(`${tab.to}/`);
              return (
                <Link
                  key={tab.to}
                  to={tab.to}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                    isActive
                      ? 'text-[#F9FAF7]'
                      : 'text-[#D4E3D8]/85 hover:text-[#F9FAF7] hover:bg-white/10'
                  }`}
                  style={isActive ? { backgroundColor: prefs.primaryColor } : undefined}
                >
                  {tab.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/home"
              onClick={() => sessionStorage.setItem('wsc_path_chosen', '1')}
              className="rounded-full bg-white/10 hover:bg-white/18 px-3.5 py-1.5 text-xs font-medium transition-colors"
              style={{ color: prefs.secondaryColor }}
            >
              Main Site
            </Link>
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              aria-label="Customise student hub"
              className="h-8 w-8 rounded-full text-[#F9FAF7] inline-flex items-center justify-center transition-opacity hover:opacity-90 cursor-pointer"
              style={{ backgroundColor: prefs.primaryColor }}
            >
              <Settings className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Compact Scrollable Tabs on Tablet/Mobile */}
        <div className="lg:hidden px-4 sm:px-8 pb-3">
          <nav
            aria-label="Student Hub Mobile Sections"
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar"
          >
            {HUB_TABS.map((tab) => {
              const isActive = tab.exact
                ? pathname === tab.to
                : pathname === tab.to || pathname.startsWith(`${tab.to}/`);
              return (
                <Link
                  key={tab.to}
                  to={tab.to}
                  className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                    isActive ? 'text-[#F9FAF7]' : 'bg-white/8 text-[#D4E3D8]/85'
                  }`}
                  style={isActive ? { backgroundColor: prefs.primaryColor } : undefined}
                >
                  {tab.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-[1200px] px-4 sm:px-8 pt-7 pb-14 space-y-8">
        {/* Serene Photographic Page Banner */}
        <section className="relative rounded-3xl overflow-hidden bg-[#0B261A] min-h-[190px] sm:min-h-[220px] flex items-end shadow-[0_14px_34px_-16px_rgba(11,38,26,0.28)]">
          <img
            src={heroImage}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(11,38,26,0.25) 0%, rgba(11,38,26,0.82) 100%)',
            }}
          />
          <div className="relative z-10 w-full p-6 sm:p-9 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div
                className="h-[3px] w-10 rounded-full mb-3"
                style={{ backgroundColor: prefs.secondaryColor }}
                aria-hidden="true"
              />
              <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-[-0.025em] text-[#F4F5F0] leading-tight">
                {title}
              </h1>
              {subtitle && (
                <p className="mt-2 text-sm text-[#D4E3D8]/90 leading-relaxed">{subtitle}</p>
              )}
            </div>
            {actions && <div className="flex flex-wrap items-center gap-2.5 shrink-0">{actions}</div>}
          </div>
        </section>

        <div>{children}</div>
      </main>

      {/* Quiet Minimal Student Footer */}
      <footer className="bg-[#0B261A] text-[#D4E3D8]/75">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-3">
            <img
              src={WSC_MEDIA.crestHero}
              alt=""
              aria-hidden="true"
              className="h-4 w-auto object-contain opacity-85"
            />
            <span>Western Springs College, Ngā Puna o Waiōrea</span>
          </div>
          <p className="text-[11px] text-[#D4E3D8]/55">Concept built by Avery Beuth :)</p>
        </div>
      </footer>

      <StudentCustomizeDrawer
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        prefs={prefs}
        onUpdate={updatePrefs}
        onToggleApp={toggleApp}
        onMoveApp={moveAppByStep}
        onMoveSection={moveSection}
        onAddShortcut={addShortcut}
        onUpdateShortcutIcon={updateShortcutIcon}
        onRemoveShortcut={removeShortcut}
        onReset={resetPrefs}
      />
    </div>
  );
}
