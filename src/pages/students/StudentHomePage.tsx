import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  BellRing,
  BookOpen,
  Briefcase,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  FileText,
  FolderKanban,
  Globe,
  GraduationCap,
  HardDrive,
  Laptop,
  LogOut,
  Mail,
  Presentation,
  Search,
  Settings,
  Sparkles,
  X,
  type LucideIcon,
} from 'lucide-react';
import { WhatsOnTodayCard } from '../../components/WhatsOnTodayCard';
import { StudentWorkCarousel } from '../../components/StudentWorkCarousel';
import { TimetableSection } from '../../components/TimetableSection';
import { StudentCustomizeDrawer } from '../../components/StudentCustomizeDrawer';
import {
  formatReadableDate,
  formatShortDate,
  getAucklandTodayIso,
  STUDENT_LINKS,
} from '../../data/studentPortal';
import {
  ALL_DOCK_APPS,
  getFaviconUrl,
  getStudentRootStyle,
  SEARCH_ENGINES,
  SECTION_LABELS,
  useStudentPrefs,
  WALLPAPER_OPTIONS,
  type StudentSectionId,
} from '../../data/studentPrefs';
import { getNextClassStatus, useStudentTimetable } from '../../data/studentTimetable';
import { WSC_MEDIA } from '../../config/media';

const APP_ICONS: Record<string, LucideIcon> = {
  gmail: Mail,
  classroom: Laptop,
  drive: HardDrive,
  calendar: Calendar,
  portal: FolderKanban,
  notices: BellRing,
  gemini: Sparkles,
  docs: FileText,
  slides: Presentation,
  signout: LogOut,
  ncea: GraduationCap,
  library: BookOpen,
  careers: Briefcase,
};

const VISUAL_PAGES = [
  { title: 'NCEA & NZQA Guide', to: '/students/ncea', image: WSC_MEDIA.campusExterior2 },
  { title: 'School-Wide Events', to: '/students/events', image: WSC_MEDIA.sportsAwards },
  { title: 'Helpful Links', to: '/students/helpful-links', image: WSC_MEDIA.campusExterior3 },
  { title: 'Key Contacts', to: '/students/key-contacts', image: WSC_MEDIA.campusOurSchool },
  { title: 'Library & E-Books', to: '/students/library', image: WSC_MEDIA.campusLibrary },
  { title: 'Lit/Num Exam Info', to: '/students/litnum-exams', image: WSC_MEDIA.libraryWeek },
];

const QUICK_UTILITIES = [
  { label: 'Class Sign Out', href: STUDENT_LINKS.classSignOut },
  { label: 'Gemini AI', href: STUDENT_LINKS.gemini },
  { label: '2026 NCEA Timetable', href: STUDENT_LINKS.nzqaExamTimetable2026 },
  { label: 'Extension Form', href: STUDENT_LINKS.extensionRequestForm },
  { label: 'AI Guidelines', href: STUDENT_LINKS.aiGuidelines },
  { label: 'Connect to Wi-Fi', href: STUDENT_LINKS.wifiGuide },
];

function formatLiveClock(mode: '12h' | '24h') {
  return new Intl.DateTimeFormat('en-NZ', {
    timeZone: 'Pacific/Auckland',
    hour: mode === '24h' ? '2-digit' : 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: mode === '12h',
  }).format(new Date());
}

export function StudentHomePage() {
  const {
    prefs,
    updatePrefs,
    toggleApp,
    reorderApps,
    moveAppByStep,
    moveSection,
    addShortcut,
    updateShortcutIcon,
    removeShortcut,
    resetPrefs,
  } = useStudentPrefs();

  const { timetable, saveFromIcsText, loadDemo, clearTimetable } = useStudentTimetable();

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [arrangeMode, setArrangeMode] = useState(false);
  const [failedFavicons, setFailedFavicons] = useState<Record<string, boolean>>({});
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);
  const [showSafetySlides, setShowSafetySlides] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingGreeting, setEditingGreeting] = useState(false);
  const [greetingDraft, setGreetingDraft] = useState(prefs.greetingWord);
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(prefs.studentName);
  const [clockText, setClockText] = useState(() =>
    prefs.clockMode === 'off' ? '' : formatLiveClock(prefs.clockMode)
  );
  const [nowTick, setNowTick] = useState(0);
  const greetingInputRef = useRef<HTMLInputElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const todayLabel = formatReadableDate(getAucklandTodayIso());
  const isDark = prefs.theme === 'dark';
  const engine = SEARCH_ENGINES[prefs.searchEngine];

  const wallpaperSrc =
    prefs.wallpaper === 'custom' && prefs.customWallpaperDataUrl
      ? prefs.customWallpaperDataUrl
      : WALLPAPER_OPTIONS.find((w) => w.id === prefs.wallpaper)?.src ?? WSC_MEDIA.studentHeroBanner;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    document.title = 'Student Hub | Western Springs College';
  }, []);

  useEffect(() => {
    setGreetingDraft(prefs.greetingWord);
  }, [prefs.greetingWord]);

  useEffect(() => {
    setNameDraft(prefs.studentName);
    if (prefs.studentName.trim()) setEditingName(false);
  }, [prefs.studentName]);

  useEffect(() => {
    if (prefs.clockMode === 'off') {
      setClockText('');
      return;
    }
    const tick = () => {
      setClockText(formatLiveClock(prefs.clockMode as '12h' | '24h'));
      setNowTick((t) => (t + 1) % 60);
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [prefs.clockMode]);

  const nextStatus = useMemo(
    () => (timetable ? getNextClassStatus(timetable.lessons) : { kind: 'none' as const }),
    [timetable, nowTick]
  );

  // Ordered active dock items (built-in apps + custom shortcuts in the student's exact saved order)
  const orderedDockItems = useMemo(() => {
    return prefs.enabledApps
      .map((id) => {
        const builtIn = ALL_DOCK_APPS.find((a) => a.id === id);
        if (builtIn) return { ...builtIn, customIconDataUrl: null, isCustom: false as const };
        const custom = prefs.customShortcuts.find((s) => s.id === id);
        if (custom) {
          return {
            id: custom.id,
            label: custom.label,
            href: custom.href,
            to: undefined,
            toneLight: '',
            toneDark: '',
            customIconDataUrl: custom.customIconDataUrl || null,
            isCustom: true as const,
          };
        }
        return null;
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [prefs.enabledApps, prefs.customShortcuts]);

  const commitGreeting = () => {
    const trimmed = greetingDraft.trim();
    updatePrefs({ greetingWord: trimmed || 'Kia ora' });
    setGreetingDraft(trimmed || 'Kia ora');
    setEditingGreeting(false);
  };

  const commitName = () => {
    const trimmed = nameDraft.trim();
    updatePrefs({ studentName: trimmed });
    setEditingName(false);
  };

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    const looksLikeUrl = /^(https?:\/\/)?[a-z0-9-]+(\.[a-z0-9-]+)+(\/.*)?$/i.test(q);
    const dest = looksLikeUrl
      ? q.startsWith('http://') || q.startsWith('https://')
        ? q
        : `https://${q}`
      : engine.buildUrl(q);
    window.open(dest, '_blank', 'noopener,noreferrer');
  };

  // Icon shape class
  const shapeClass =
    prefs.iconShape === 'circle'
      ? 'rounded-full'
      : prefs.iconShape === 'rounded'
        ? 'rounded-xl'
        : 'rounded-2xl';

  // Sleek sizing presets
  const sizeConfig = {
    compact: {
      iconBox: `h-10 w-10 ${shapeClass}`,
      iconSvg: 'h-4.5 w-4.5',
      label: 'text-[11px]',
      tilePad: 'py-2.5 px-2 gap-1.5 min-w-[78px] sm:min-w-[88px]',
      heading: 'text-2xl sm:text-3xl',
      clock: 'text-sm sm:text-base',
      searchPad: 'py-2.5 px-4 text-sm',
      dockPad: 'px-3 py-2.5 sm:px-4 sm:py-3',
    },
    standard: {
      iconBox: `h-12 w-12 ${shapeClass}`,
      iconSvg: 'h-5 w-5',
      label: 'text-xs',
      tilePad: 'py-3 px-2.5 gap-2 min-w-[88px] sm:min-w-[104px]',
      heading: 'text-2xl sm:text-4xl',
      clock: 'text-base sm:text-lg',
      searchPad: 'py-3 sm:py-3.5 px-5 text-sm sm:text-[15px]',
      dockPad: 'px-4 py-3.5 sm:px-5 sm:py-4',
    },
    large: {
      iconBox: `h-14 w-14 ${shapeClass}`,
      iconSvg: 'h-6 w-6',
      label: 'text-[13px]',
      tilePad: 'py-3.5 px-3 gap-2.5 min-w-[100px] sm:min-w-[118px]',
      heading: 'text-3xl sm:text-5xl',
      clock: 'text-lg sm:text-xl',
      searchPad: 'py-3.5 sm:py-4 px-5 text-base',
      dockPad: 'px-5 py-4 sm:px-6 sm:py-5',
    },
  }[prefs.size];

  const dockContainerClass =
    prefs.dockStyle === 'minimal'
      ? 'bg-transparent'
      : prefs.dockStyle === 'solid'
        ? isDark
          ? 'bg-[#11221A] ring-1 ring-white/10 shadow-[0_24px_56px_-20px_rgba(0,0,0,0.6)]'
          : 'bg-[#F9FAF7]/96 shadow-[0_24px_56px_-20px_rgba(8,26,18,0.45)]'
        : 'bg-[#091A12]/48 backdrop-blur-2xl ring-1 ring-white/14 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.5)]';

  const dockTextClass =
    prefs.dockStyle === 'solid' && !isDark ? 'text-[#0B261A]' : 'text-[#F2F6F3]';

  const dockTileHover =
    prefs.dockStyle === 'solid' && !isDark
      ? 'hover:bg-[#E6EDE8] hover:-translate-y-0.5'
      : 'hover:bg-white/10 hover:-translate-y-0.5';

  const heroAlignClass =
    prefs.heroAlign === 'left'
      ? 'items-start text-left'
      : prefs.heroAlign === 'right'
        ? 'items-end text-right'
        : 'items-center text-center';

  const heroVPosClass =
    prefs.heroVPos === 'top'
      ? 'justify-start pt-10 sm:pt-14'
      : prefs.heroVPos === 'bottom'
        ? 'justify-end pb-10 sm:pb-14'
        : 'justify-center';

  const dockFlexJustify =
    prefs.heroAlign === 'left'
      ? 'justify-start'
      : prefs.heroAlign === 'right'
        ? 'justify-end'
        : 'justify-center';

  const overlayAlpha = prefs.overlayOpacity / 100;

  // Resolve each dock icon's colours according to iconColorMode (Theme / Custom / Original)
  const getIconColors = (item: (typeof orderedDockItems)[number]) => {
    if (prefs.iconColorMode === 'custom') {
      return {
        className: '',
        style: { backgroundColor: prefs.iconBgColor, color: prefs.iconFgColor },
      };
    }
    if (prefs.iconColorMode === 'theme' || item.isCustom) {
      return {
        className: '',
        style: {
          backgroundColor: `${prefs.primaryColor}E6`,
          color: prefs.secondaryColor,
          boxShadow: `0 8px 22px -10px ${prefs.primaryColor}`,
        },
      };
    }
    // Original app colours (clean vibrant light tiles in light mode, rich dark tiles in dark mode)
    return {
      className: isDark ? item.toneDark : item.toneLight,
      style: undefined,
    };
  };

  const searchBarStyle: React.CSSProperties = {
    backgroundColor: prefs.useCustomSurfaceColors
      ? prefs.customSearchBgColor
      : isDark
        ? 'rgba(12, 27, 20, 0.78)'
        : 'rgba(249, 250, 247, 0.92)',
    color: prefs.useCustomSurfaceColors
      ? prefs.customTextColor
      : isDark
        ? '#ECF3EE'
        : '#0B261A',
    boxShadow: `0 0 0 1.5px ${prefs.primaryColor}88, 0 18px 44px -16px rgba(0,0,0,0.45)`,
  };

  const searchBarNode = prefs.showSearchBar ? (
    <form
      onSubmit={handleSearch}
      className="w-full max-w-xl"
      role="search"
      aria-label={`Search ${engine.label}`}
    >
      <div
        style={searchBarStyle}
        className={`flex items-center gap-3 rounded-full backdrop-blur-2xl transition-all duration-200 ${sizeConfig.searchPad}`}
      >
        <Search className="h-4.5 w-4.5 shrink-0" style={{ color: prefs.primaryColor }} />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={engine.placeholder}
          style={
            {
              color: searchBarStyle.color,
              caretColor: prefs.primaryColor,
              '--sh-search-placeholder': prefs.useCustomSurfaceColors
                ? `${prefs.customTextColor}99`
                : isDark
                  ? `${prefs.secondaryColor}B3`
                  : `${prefs.primaryColor}B3`,
            } as React.CSSProperties
          }
          className="student-search-input w-full bg-transparent focus:outline-none"
        />
        {searchQuery && (
          <button
            type="submit"
            className="rounded-full px-3.5 py-1 text-xs font-semibold text-[#F9FAF7] shrink-0 transition-opacity hover:opacity-90 cursor-pointer"
            style={{ backgroundColor: prefs.primaryColor }}
          >
            Search
          </button>
        )}
      </div>
    </form>
  ) : null;

  const dockNode = (
    <div className={`w-full max-w-3xl rounded-3xl transition-colors ${sizeConfig.dockPad} ${dockContainerClass}`}>
      <div className={`flex flex-wrap items-center gap-1.5 sm:gap-2.5 ${dockFlexJustify}`}>
        {orderedDockItems.map((item, idx) => {
          const Icon = item.isCustom ? Globe : APP_ICONS[item.id] || FolderKanban;
          const iconCol = getIconColors(item);
          const customFavicon =
            item.isCustom && item.href && !failedFavicons[item.id]
              ? getFaviconUrl(item.href)
              : null;
          const isBeingDragged = draggedId === item.id;
          const isDragTarget = dragOverId === item.id && draggedId !== item.id;

          const inner = (
            <>
              <span
                className={`inline-flex items-center justify-center overflow-hidden ring-1 ring-white/15 transition-transform duration-150 ${sizeConfig.iconBox} ${iconCol.className} ${
                  arrangeMode ? 'icon-wiggle' : ''
                }`}
                style={iconCol.style}
              >
                {item.isCustom && item.customIconDataUrl ? (
                  <img
                    src={item.customIconDataUrl}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                ) : item.isCustom && customFavicon ? (
                  <img
                    src={customFavicon}
                    alt=""
                    onError={() =>
                      setFailedFavicons((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className="h-[62%] w-[62%] object-contain rounded-sm"
                  />
                ) : (
                  <Icon className={sizeConfig.iconSvg} />
                )}
              </span>
              <span className={`font-medium transition-colors ${sizeConfig.label} ${dockTextClass}`}>
                {item.label}
              </span>
            </>
          );

          const wrapperClass = `relative group flex flex-col items-center justify-center rounded-2xl transition-all duration-150 select-none ${sizeConfig.tilePad} ${
            arrangeMode ? 'cursor-grab active:cursor-grabbing' : dockTileHover
          } ${isBeingDragged ? 'opacity-40 scale-95' : ''} ${
            isDragTarget ? 'ring-2 ring-white/70 bg-white/15' : ''
          }`;

          return (
            <div
              key={item.id}
              draggable
              onDragStart={(e) => {
                setDraggedId(item.id);
                e.dataTransfer.effectAllowed = 'move';
                e.dataTransfer.setData('text/plain', item.id);
              }}
              onDragOver={(e) => {
                e.preventDefault();
                if (dragOverId !== item.id) setDragOverId(item.id);
              }}
              onDragLeave={() => {
                if (dragOverId === item.id) setDragOverId(null);
              }}
              onDrop={(e) => {
                e.preventDefault();
                const source = draggedId || e.dataTransfer.getData('text/plain');
                if (source && source !== item.id) {
                  reorderApps(source, item.id);
                }
                setDraggedId(null);
                setDragOverId(null);
              }}
              onDragEnd={() => {
                setDraggedId(null);
                setDragOverId(null);
              }}
              className="relative"
            >
              {arrangeMode ? (
                <div className={wrapperClass}>
                  {/* iOS-style remove badge */}
                  <button
                    type="button"
                    onClick={() =>
                      item.isCustom ? removeShortcut(item.id) : toggleApp(item.id)
                    }
                    aria-label={`Remove ${item.label}`}
                    className="absolute top-1 left-1 z-20 h-5 w-5 rounded-full bg-black/75 text-white hover:bg-[#B54B27] inline-flex items-center justify-center cursor-pointer"
                  >
                    <X className="h-3 w-3" />
                  </button>
                  {inner}
                  {/* Touch/keyboard step arrows */}
                  <div className="mt-1 flex items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => moveAppByStep(item.id, -1)}
                      aria-label={`Move ${item.label} left`}
                      className="h-5 w-5 rounded-full bg-black/45 hover:bg-black/70 text-white disabled:opacity-25 inline-flex items-center justify-center cursor-pointer"
                    >
                      <ChevronLeft className="h-3 w-3" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === orderedDockItems.length - 1}
                      onClick={() => moveAppByStep(item.id, 1)}
                      aria-label={`Move ${item.label} right`}
                      className="h-5 w-5 rounded-full bg-black/45 hover:bg-black/70 text-white disabled:opacity-25 inline-flex items-center justify-center cursor-pointer"
                    >
                      <ChevronRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              ) : item.to ? (
                <Link to={item.to} className={wrapperClass}>
                  {inner}
                </Link>
              ) : (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={wrapperClass}
                >
                  {inner}
                </a>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div
      data-theme={prefs.theme}
      data-custom-surfaces={prefs.useCustomSurfaceColors ? 'true' : 'false'}
      style={getStudentRootStyle(prefs)}
      className="student-hub-root min-h-screen flex flex-col transition-colors duration-200"
    >
      {/* 1. FULL-VIEWPORT (100dvh) SLEEK CUSTOMISABLE NEW TAB HERO */}
      <section
        className="relative min-h-[100dvh] flex flex-col justify-between overflow-hidden"
        style={{ backgroundColor: isDark ? '#091510' : '#0B261A' }}
      >
        {wallpaperSrc && (
          <img
            src={wallpaperSrc}
            alt="Western Springs College campus"
            className="absolute inset-0 h-full w-full object-cover object-center scale-102"
            style={prefs.backdropBlur > 0 ? { filter: `blur(${prefs.backdropBlur}px)` } : undefined}
          />
        )}

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: wallpaperSrc
              ? `linear-gradient(180deg, rgba(7,19,13,${Math.min(0.92, overlayAlpha + 0.14)}) 0%, rgba(7,19,13,${overlayAlpha}) 48%, rgba(7,19,13,${Math.min(0.95, overlayAlpha + 0.24)}) 100%)`
              : `linear-gradient(160deg, ${prefs.primaryColor}40 0%, #091811 100%)`,
          }}
        />

        {/* Ultra-Clean Full-Width Edge-to-Edge Top Bar */}
        <header className="relative z-10 w-full px-5 sm:px-8 lg:px-10 pt-5 sm:pt-7 flex items-center justify-between gap-3">
          <Link
            to="/home"
            onClick={() => sessionStorage.setItem('wsc_path_chosen', '1')}
            className="group flex items-center gap-2.5 transition-opacity hover:opacity-90"
            title="Go to Western Springs College main site"
          >
            <img
              src={WSC_MEDIA.crestHero}
              alt="Western Springs College"
              className="h-6 sm:h-7 w-auto object-contain drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
            />
            <span className="hidden sm:inline font-display text-xs font-semibold tracking-[0.08em] uppercase text-[#E2ECE6]/90 group-hover:text-white transition-colors">
              Western Springs College
            </span>
          </Link>

          <div className="flex items-center gap-1.5">
            <Link
              to="/students/te-reo-maori"
              className="rounded-full bg-black/25 hover:bg-black/45 backdrop-blur-md px-3.5 py-1.5 text-xs font-medium text-[#E8F0EB] transition-colors"
            >
              Te Reo Māori
            </Link>
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              aria-label="Customise student landing page"
              className="inline-flex items-center gap-1.5 rounded-full bg-white/14 hover:bg-white/24 backdrop-blur-md ring-1 ring-white/15 px-3.5 py-1.5 text-xs font-medium text-[#F9FAF7] transition-colors cursor-pointer"
            >
              <Settings className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Customise</span>
            </button>
          </div>
        </header>

        {/* Centerpiece: Clock+Seconds, Inline Editable Name Greeting, Next Class Pill, Search & Dock */}
        <div
          className={`relative z-10 flex-1 flex flex-col mx-auto w-full max-w-[1000px] px-5 sm:px-8 py-8 gap-6 sm:gap-7 ${heroAlignClass} ${heroVPosClass}`}
        >
          <div className={`flex flex-col gap-2 ${heroAlignClass}`}>
            {/* Compact Live Time with Seconds + Date */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              {prefs.clockMode !== 'off' && clockText && (
                <span
                  className={`font-display font-semibold tabular-nums tracking-[0.03em] text-[#F9FAF7] drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] ${sizeConfig.clock}`}
                >
                  {clockText}
                </span>
              )}
              <span
                className="text-xs sm:text-sm font-medium tracking-[0.02em]"
                style={{ color: prefs.secondaryColor }}
              >
                {todayLabel}
              </span>
            </div>

            {/* Inline Personalised Greeting: Double-click either "Kia ora" or your name anytime to edit */}
            <h1
              className={`font-display font-semibold tracking-[-0.03em] leading-[1.2] text-[#F9FAF7] drop-shadow-[0_3px_18px_rgba(0,0,0,0.4)] flex flex-wrap items-baseline gap-x-2 ${dockFlexJustify} ${sizeConfig.heading}`}
            >
              {editingGreeting ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    commitGreeting();
                  }}
                  className="inline-flex items-baseline"
                >
                  <span className="inline-grid items-baseline">
                    <span
                      aria-hidden="true"
                      className="invisible whitespace-pre col-start-1 row-start-1 py-1 px-0.5 leading-[1.2]"
                    >
                      {greetingDraft || 'Kia ora'}
                    </span>
                    <input
                      ref={greetingInputRef}
                      type="text"
                      value={greetingDraft}
                      maxLength={28}
                      onChange={(e) => setGreetingDraft(e.target.value)}
                      onBlur={commitGreeting}
                      onKeyDown={(e) => {
                        if (e.key === 'Escape') {
                          setGreetingDraft(prefs.greetingWord);
                          setEditingGreeting(false);
                        }
                      }}
                      placeholder="Kia ora"
                      aria-label="Edit greeting"
                      className="col-start-1 row-start-1 w-full bg-transparent text-[#F9FAF7] placeholder:text-white/50 focus:outline-none py-1 px-0.5 leading-[1.2]"
                    />
                  </span>
                  <span>,</span>
                </form>
              ) : (
                <span
                  onDoubleClick={() => {
                    setGreetingDraft(prefs.greetingWord);
                    setEditingGreeting(true);
                    setTimeout(() => {
                      greetingInputRef.current?.focus();
                      greetingInputRef.current?.select();
                    }, 20);
                  }}
                  title="Double-click to edit greeting"
                  className="select-none cursor-text hover:opacity-90 transition-opacity py-1 leading-[1.2]"
                >
                  {prefs.greetingWord || 'Kia ora'},
                </span>
              )}

              {editingName ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    commitName();
                  }}
                  className="inline-flex items-baseline"
                >
                  <span className="inline-grid items-baseline">
                    <span
                      aria-hidden="true"
                      className="invisible whitespace-pre col-start-1 row-start-1 py-1 px-0.5 leading-[1.2]"
                    >
                      {nameDraft || 'your name'}
                    </span>
                    <input
                      ref={nameInputRef}
                      type="text"
                      value={nameDraft}
                      maxLength={28}
                      onChange={(e) => setNameDraft(e.target.value)}
                      onBlur={commitName}
                      onKeyDown={(e) => {
                        if (e.key === 'Escape') {
                          setNameDraft(prefs.studentName);
                          setEditingName(false);
                        }
                      }}
                      placeholder="your name"
                      aria-label="Enter your name"
                      className="col-start-1 row-start-1 w-full bg-transparent text-[#F9FAF7] placeholder:text-white/50 focus:outline-none py-1 px-0.5 leading-[1.2]"
                    />
                  </span>
                </form>
              ) : prefs.studentName.trim() ? (
                <span
                  onDoubleClick={() => {
                    setNameDraft(prefs.studentName);
                    setEditingName(true);
                    setTimeout(() => {
                      nameInputRef.current?.focus();
                      nameInputRef.current?.select();
                    }, 20);
                  }}
                  title="Double-click to change your name"
                  className="select-none cursor-text hover:opacity-90 transition-opacity py-1 leading-[1.2]"
                >
                  {prefs.studentName}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setNameDraft('');
                    setEditingName(true);
                    setTimeout(() => nameInputRef.current?.focus(), 20);
                  }}
                  title="Click to enter your name"
                  className="text-white/55 hover:text-white/85 transition-colors cursor-text py-1 px-0.5 leading-[1.2]"
                >
                  your name
                </button>
              )}
            </h1>

            {/* Slick, Understated Live Next Class Line (matches the clean time readout) */}
            {prefs.showNextClass && (
              <a
                href="#student-timetable"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#E8F0EB]/85 hover:text-[#F9FAF7] drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] transition-colors"
              >
                <Clock className="h-3.5 w-3.5 shrink-0 opacity-75" />
                {nextStatus.kind === 'now' && nextStatus.lesson ? (
                  <span>
                    Now: {nextStatus.lesson.subject}
                    {nextStatus.lesson.room ? ` in ${nextStatus.lesson.room}` : ''} until{' '}
                    {nextStatus.lesson.endTime}
                  </span>
                ) : nextStatus.kind === 'next-today' && nextStatus.lesson ? (
                  <span>
                    Next: {nextStatus.lesson.subject}
                    {nextStatus.lesson.room ? ` in ${nextStatus.lesson.room}` : ''} at{' '}
                    {nextStatus.lesson.startTime}
                    {typeof nextStatus.minutesAway === 'number' && nextStatus.minutesAway <= 90
                      ? ` (${nextStatus.minutesAway}m)`
                      : ''}
                  </span>
                ) : nextStatus.kind === 'next-upcoming' && nextStatus.lesson ? (
                  <span>
                    Next: {formatShortDate(nextStatus.lesson.date).weekday}{' '}
                    {nextStatus.lesson.startTime}, {nextStatus.lesson.subject}
                    {nextStatus.lesson.room ? ` (${nextStatus.lesson.room})` : ''}
                  </span>
                ) : timetable ? (
                  <span>Timetable synced, no more classes this term</span>
                ) : (
                  <span className="opacity-75">Add your School.kiwi timetable</span>
                )}
              </a>
            )}
          </div>

          {prefs.dockAboveSearch ? (
            <>
              {dockNode}
              {searchBarNode}
            </>
          ) : (
            <>
              {searchBarNode}
              {dockNode}
            </>
          )}

          {arrangeMode && (
            <div className="flex flex-wrap items-center justify-center gap-3">
              <p className="text-xs text-[#E8F0EB]/85">
                Drag icons to reorder or use the arrows below each icon.
              </p>
              <button
                type="button"
                onClick={() => setArrangeMode(false)}
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-[#F9FAF7] shadow-md transition-opacity hover:opacity-90 cursor-pointer"
                style={{ backgroundColor: prefs.primaryColor }}
              >
                <Check className="h-3.5 w-3.5" />
                Done Arranging
              </button>
            </div>
          )}
        </div>

        {/* Quiet Bottom Scroll Cue */}
        <div className="relative z-10 pb-5 flex justify-center">
          <a
            href="#student-below-fold"
            className="inline-flex items-center gap-1.5 rounded-full bg-black/25 hover:bg-black/45 backdrop-blur-md px-3.5 py-1.5 text-[11.5px] font-medium text-[#E2ECE6]/85 transition-colors"
          >
            <span>Timetable, today &amp; showcase</span>
            <ChevronDown className="h-3.5 w-3.5" style={{ color: prefs.secondaryColor }} />
          </a>
        </div>
      </section>

      {/* BELOW THE FOLD — CUSTOMISABLE & REORDERABLE SECTIONS */}
      <main
        id="student-below-fold"
        className="flex-1 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10 py-16 sm:py-24 space-y-16 sm:space-y-20"
      >
        {(() => {
          const isSectionVisible = (id: StudentSectionId) =>
            id === 'timetable'
              ? prefs.showTimetable
              : id === 'showcase'
                ? prefs.showShowcase
                : id === 'whatsOn'
                  ? prefs.showWhatsOn
                  : id === 'explorePages'
                    ? prefs.showExplorePages
                    : prefs.showUtilities;

          const hideSection = (id: StudentSectionId) => {
            if (id === 'timetable') updatePrefs({ showTimetable: false });
            else if (id === 'showcase') updatePrefs({ showShowcase: false });
            else if (id === 'whatsOn') updatePrefs({ showWhatsOn: false });
            else if (id === 'explorePages') updatePrefs({ showExplorePages: false });
            else updatePrefs({ showUtilities: false });
          };

          const renderArrangeBar = (id: StudentSectionId) => {
            if (!arrangeMode) return null;
            const idx = prefs.sectionOrder.indexOf(id);
            return (
              <div className="mb-3 flex items-center justify-between gap-2 rounded-2xl bg-[#0B261A] text-[#F4F5F0] px-4 py-2 text-xs">
                <span className="font-semibold">{SECTION_LABELS[id]}</span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveSection(id, -1)}
                    aria-label={`Move ${SECTION_LABELS[id]} up`}
                    className="h-7 px-2.5 rounded-full bg-white/12 hover:bg-white/22 disabled:opacity-30 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <ChevronUp className="h-3.5 w-3.5" />
                    Up
                  </button>
                  <button
                    type="button"
                    disabled={idx === prefs.sectionOrder.length - 1}
                    onClick={() => moveSection(id, 1)}
                    aria-label={`Move ${SECTION_LABELS[id]} down`}
                    className="h-7 px-2.5 rounded-full bg-white/12 hover:bg-white/22 disabled:opacity-30 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <ChevronDown className="h-3.5 w-3.5" />
                    Down
                  </button>
                  <button
                    type="button"
                    onClick={() => hideSection(id)}
                    aria-label={`Hide ${SECTION_LABELS[id]}`}
                    className="h-7 px-2.5 rounded-full bg-[#B54B27]/80 hover:bg-[#B54B27] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                    Hide
                  </button>
                </div>
              </div>
            );
          };

          const renderSingleSection = (id: StudentSectionId) => {
            if (id === 'timetable') {
              return (
                <div key="timetable">
                  {renderArrangeBar('timetable')}
                  <TimetableSection
                    timetable={timetable}
                    onSaveIcs={saveFromIcsText}
                    onLoadDemo={loadDemo}
                    onClear={clearTimetable}
                    defaultView={prefs.timetableDefaultView}
                    primaryColor={prefs.primaryColor}
                    secondaryColor={prefs.secondaryColor}
                    isDark={isDark}
                  />
                </div>
              );
            }
            if (id === 'showcase') {
              return (
                <div key="showcase">
                  {renderArrangeBar('showcase')}
                  <StudentWorkCarousel autoRotate={prefs.showcaseAutoRotate} />
                </div>
              );
            }
            if (id === 'whatsOn') {
              return (
                <div key="whatsOn">
                  {renderArrangeBar('whatsOn')}
                  <WhatsOnTodayCard compact upcomingCount={prefs.whatsOnCount} />
                </div>
              );
            }
            if (id === 'explorePages') {
              return (
                <section key="explorePages" aria-label="Student Pages" className="space-y-6">
                  {renderArrangeBar('explorePages')}
                  <h2 className="font-display text-xl sm:text-2xl font-bold">
                    Explore WSCW Student Pages
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {VISUAL_PAGES.map((card) => (
                      <Link
                        key={card.to}
                        to={card.to}
                        className="group relative aspect-[16/10] rounded-3xl overflow-hidden bg-[#0B261A] shadow-[0_14px_34px_-16px_rgba(11,38,26,0.3)]"
                      >
                        <img
                          src={card.image}
                          alt={card.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-103"
                        />
                        <div
                          className="absolute inset-0"
                          style={{
                            background:
                              'linear-gradient(180deg, rgba(11,38,26,0.05) 0%, rgba(11,38,26,0.78) 100%)',
                          }}
                        />
                        <div className="absolute inset-x-0 bottom-0 p-6">
                          <div
                            className="h-[2.5px] w-8 mb-2 transition-all duration-200 group-hover:w-14"
                            style={{ backgroundColor: prefs.secondaryColor }}
                          />
                          <h3 className="font-display text-lg font-bold text-[#F9FAF7] leading-snug">
                            {card.title}
                          </h3>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              );
            }
            return (
              <section key="utilities" className="space-y-5">
                {renderArrangeBar('utilities')}
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  {QUICK_UTILITIES.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                        isDark
                          ? 'bg-[#13241C] hover:bg-[#1A3327] text-[#ECF3EE] ring-1 ring-white/8'
                          : 'bg-[#F9FAF7] hover:bg-[#E6EDE8] text-[#0B261A] shadow-[0_0_0_1px_rgba(11,38,26,0.06)]'
                      }`}
                    >
                      {item.label}
                    </a>
                  ))}
                  <button
                    type="button"
                    onClick={() => setShowSafetySlides((s) => !s)}
                    className="rounded-full px-4 py-2 text-xs font-semibold text-[#F9FAF7] transition-opacity hover:opacity-90 cursor-pointer"
                    style={{ backgroundColor: prefs.primaryColor }}
                  >
                    {showSafetySlides ? 'Hide Online Safety Slides' : 'Staying Safe Online'}
                  </button>
                </div>

                {showSafetySlides && (
                  <div className="surface-card rounded-3xl p-4 sm:p-5">
                    <div className="rounded-2xl overflow-hidden bg-[#0B261A] aspect-[16/9]">
                      <iframe
                        src={STUDENT_LINKS.stayingSafeOnlineSlides}
                        title="Staying safe online: who can help me?"
                        className="w-full h-full border-0"
                        allowFullScreen
                      />
                    </div>
                  </div>
                )}
              </section>
            );
          };

          const visibleOrder = prefs.sectionOrder.filter(isSectionVisible);
          const blocks: React.ReactNode[] = [];
          for (let i = 0; i < visibleOrder.length; i++) {
            const cur = visibleOrder[i];
            const next = visibleOrder[i + 1];
            const isAdjacentPair =
              prefs.pairShowcaseAndToday &&
              ((cur === 'showcase' && next === 'whatsOn') ||
                (cur === 'whatsOn' && next === 'showcase'));

            if (isAdjacentPair) {
              blocks.push(
                <section
                  key={`${cur}-${next}`}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
                >
                  <div className={cur === 'showcase' ? 'lg:col-span-7' : 'lg:col-span-5'}>
                    {renderSingleSection(cur)}
                  </div>
                  <div className={next === 'showcase' ? 'lg:col-span-7' : 'lg:col-span-5'}>
                    {renderSingleSection(next)}
                  </div>
                </section>
              );
              i++; // Consumed both adjacent sections
            } else {
              blocks.push(renderSingleSection(cur));
            }
          }
          return blocks;
        })()}
      </main>

      {/* Quiet WSC Branded Footer Strip */}
      <footer className="bg-[#0B261A] text-[#D4E3D8]/75">
        <div className="w-full px-5 sm:px-8 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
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
        arrangeMode={arrangeMode}
        onStartArrange={() => setArrangeMode((m) => !m)}
        onReset={resetPrefs}
      />
    </div>
  );
}
