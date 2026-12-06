import { useCallback, useEffect, useState } from 'react';
import { STUDENT_LINKS } from './studentPortal';
import { WSC_MEDIA } from '../config/media';

export type StudentThemeMode = 'light' | 'dark';
export type StudentSizeId = 'compact' | 'standard' | 'large';
export type StudentFontId =
  | 'jakarta'
  | 'inter'
  | 'dmsans'
  | 'space'
  | 'outfit'
  | 'sora'
  | 'manrope'
  | 'lora'
  | 'playfair'
  | 'mono';
export type StudentClockMode = 'off' | '12h' | '24h';
export type StudentSearchEngine = 'google' | 'duckduckgo' | 'ecosia' | 'bing';
export type StudentDockStyle = 'minimal' | 'glass' | 'solid';
export type StudentIconColorMode = 'theme' | 'custom' | 'original';
export type StudentHeroAlign = 'center' | 'left' | 'right';
export type StudentHeroVPos = 'top' | 'center' | 'bottom';
export type StudentWallpaperId =
  | 'school-collage'
  | 'campus-main'
  | 'campus-arch'
  | 'library'
  | 'solid'
  | 'custom';
export type StudentSectionId =
  | 'timetable'
  | 'showcase'
  | 'whatsOn'
  | 'explorePages'
  | 'utilities';

export const SECTION_LABELS: Record<StudentSectionId, string> = {
  timetable: 'My Timetable',
  showcase: 'Student Work Showcase',
  whatsOn: "What's On Today",
  explorePages: 'Explore Student Pages',
  utilities: 'Everyday Quick Links',
};

export const DEFAULT_SECTION_ORDER: StudentSectionId[] = [
  'timetable',
  'showcase',
  'whatsOn',
  'explorePages',
  'utilities',
];

export interface CustomShortcut {
  id: string;
  label: string;
  href: string;
  customIconDataUrl?: string | null;
}

export function getFaviconUrl(href: string): string | null {
  try {
    const parsed = new URL(href);
    return `https://www.google.com/s2/favicons?sz=128&domain=${encodeURIComponent(parsed.hostname)}`;
  } catch {
    return null;
  }
}

export interface StudentPrefs {
  theme: StudentThemeMode;
  primaryColor: string;
  secondaryColor: string;
  iconColorMode: StudentIconColorMode;
  iconBgColor: string;
  iconFgColor: string;
  customBgColor: string;
  customCardColor: string;
  customTextColor: string;
  customSearchBgColor: string;
  useCustomSurfaceColors: boolean;
  size: StudentSizeId;
  font: StudentFontId;
  wallpaper: StudentWallpaperId;
  customWallpaperDataUrl: string | null;
  overlayOpacity: number; // 15..88
  backdropBlur: number;   // 0..16 px
  greetingWord: string;
  studentName: string;
  clockMode: StudentClockMode;
  searchEngine: StudentSearchEngine;
  dockStyle: StudentDockStyle;
  heroAlign: StudentHeroAlign;
  heroVPos: StudentHeroVPos;
  dockAboveSearch: boolean;
  iconShape: 'rounded' | 'circle' | 'squircle';
  enabledApps: string[]; // Ordered list of dock item IDs (both built-in and custom shortcut IDs!)
  customShortcuts: CustomShortcut[];
  showSearchBar: boolean;
  showNextClass: boolean;
  showTimetable: boolean;
  showShowcase: boolean;
  showWhatsOn: boolean;
  showExplorePages: boolean;
  showUtilities: boolean;
  sectionOrder: StudentSectionId[];
  pairShowcaseAndToday: boolean;
  timetableDefaultView: 'week' | 'today';
  whatsOnCount: 3 | 5 | 8;
  showcaseAutoRotate: boolean;
}

export interface ColorPreset {
  id: string;
  label: string;
  primary: string;
  secondary: string;
}

export const COLOR_PRESETS: ColorPreset[] = [
  { id: 'emerald', label: 'Springs', primary: '#0A6E3B', secondary: '#EED06B' },
  { id: 'moana', label: 'Moana', primary: '#1B6482', secondary: '#7AC5E0' },
  { id: 'kapura', label: 'Kāpura', primary: '#B54B27', secondary: '#F0B68A' },
  { id: 'pohutukawa', label: 'Pōhutukawa', primary: '#9A2A3B', secondary: '#F0A8B2' },
  { id: 'kowhai', label: 'Kōwhai', primary: '#A67C10', secondary: '#F5DC7A' },
  { id: 'violet', label: 'Midnight', primary: '#5B45A8', secondary: '#C4B5FD' },
  { id: 'slate', label: 'Mono', primary: '#2F3B36', secondary: '#C8D6CF' },
];

export const WALLPAPER_OPTIONS: Array<{
  id: Exclude<StudentWallpaperId, 'custom'>;
  label: string;
  src: string | null;
}> = [
  { id: 'school-collage', label: 'WSCW Campus & Waharoa', src: WSC_MEDIA.studentHeroBanner },
  { id: 'campus-main', label: 'Rebuilt Campus', src: WSC_MEDIA.campusMain },
  { id: 'campus-arch', label: 'Ken Havill Centre', src: WSC_MEDIA.campusExterior3 },
  { id: 'library', label: 'School Library', src: WSC_MEDIA.campusLibrary },
  { id: 'solid', label: 'Solid Colour Only', src: null },
];

export const SEARCH_ENGINES: Record<
  StudentSearchEngine,
  { label: string; placeholder: string; buildUrl: (q: string) => string }
> = {
  google: {
    label: 'Google',
    placeholder: 'Search Google or type a URL...',
    buildUrl: (q) => `https://www.google.com/search?q=${encodeURIComponent(q)}`,
  },
  duckduckgo: {
    label: 'DuckDuckGo',
    placeholder: 'Search DuckDuckGo or type a URL...',
    buildUrl: (q) => `https://duckduckgo.com/?q=${encodeURIComponent(q)}`,
  },
  ecosia: {
    label: 'Ecosia',
    placeholder: 'Search Ecosia or type a URL...',
    buildUrl: (q) => `https://www.ecosia.org/search?q=${encodeURIComponent(q)}`,
  },
  bing: {
    label: 'Bing',
    placeholder: 'Search Bing or type a URL...',
    buildUrl: (q) => `https://www.bing.com/search?q=${encodeURIComponent(q)}`,
  },
};

export interface StudentFontOption {
  id: StudentFontId;
  label: string;
  sample: string;
  displayStack: string;
  bodyStack: string;
}

export const STUDENT_FONTS: Record<StudentFontId, StudentFontOption> = {
  jakarta: {
    id: 'jakarta',
    label: 'Plus Jakarta',
    sample: 'Modern geometric',
    displayStack: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
    bodyStack: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
  },
  inter: {
    id: 'inter',
    label: 'Inter',
    sample: 'Clean neutral',
    displayStack: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
    bodyStack: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
  },
  dmsans: {
    id: 'dmsans',
    label: 'DM Sans',
    sample: 'Soft humanist',
    displayStack: '"DM Sans", -apple-system, BlinkMacSystemFont, sans-serif',
    bodyStack: '"DM Sans", -apple-system, BlinkMacSystemFont, sans-serif',
  },
  space: {
    id: 'space',
    label: 'Space Grotesk',
    sample: 'Sharp editorial',
    displayStack: '"Space Grotesk", -apple-system, BlinkMacSystemFont, sans-serif',
    bodyStack: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
  },
  outfit: {
    id: 'outfit',
    label: 'Outfit',
    sample: 'Rounded smooth',
    displayStack: '"Outfit", -apple-system, BlinkMacSystemFont, sans-serif',
    bodyStack: '"Outfit", -apple-system, BlinkMacSystemFont, sans-serif',
  },
  sora: {
    id: 'sora',
    label: 'Sora',
    sample: 'Crisp tech',
    displayStack: '"Sora", -apple-system, BlinkMacSystemFont, sans-serif',
    bodyStack: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
  },
  manrope: {
    id: 'manrope',
    label: 'Manrope',
    sample: 'Balanced sans',
    displayStack: '"Manrope", -apple-system, BlinkMacSystemFont, sans-serif',
    bodyStack: '"Manrope", -apple-system, BlinkMacSystemFont, sans-serif',
  },
  lora: {
    id: 'lora',
    label: 'Lora',
    sample: 'Warm serif',
    displayStack: '"Lora", Georgia, serif',
    bodyStack: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
  },
  playfair: {
    id: 'playfair',
    label: 'Playfair',
    sample: 'Classic serif',
    displayStack: '"Playfair Display", Georgia, serif',
    bodyStack: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
  },
  mono: {
    id: 'mono',
    label: 'JetBrains Mono',
    sample: 'Code minimal',
    displayStack: '"JetBrains Mono", ui-monospace, monospace',
    bodyStack: '"JetBrains Mono", ui-monospace, monospace',
  },
};

export interface StudentDockApp {
  id: string;
  label: string;
  href?: string;
  to?: string;
  toneLight: string;
  toneDark: string;
}

export const ALL_DOCK_APPS: StudentDockApp[] = [
  {
    id: 'gmail',
    label: 'Gmail',
    href: STUDENT_LINKS.gmail,
    toneLight: 'bg-[#F4E6E4] text-[#9E342A]',
    toneDark: 'bg-[#361D1B] text-[#F0A49C]',
  },
  {
    id: 'classroom',
    label: 'Classroom',
    href: STUDENT_LINKS.classroom,
    toneLight: 'bg-[#DCEEE4] text-[#0A6E3B]',
    toneDark: 'bg-[#153526] text-[#7AD5A6]',
  },
  {
    id: 'drive',
    label: 'Drive',
    href: STUDENT_LINKS.drive,
    toneLight: 'bg-[#EFE9C8] text-[#7A5B0B]',
    toneDark: 'bg-[#332B13] text-[#EED06B]',
  },
  {
    id: 'calendar',
    label: 'Calendar',
    href: STUDENT_LINKS.calendar,
    toneLight: 'bg-[#DFECF4] text-[#1E5B80]',
    toneDark: 'bg-[#142D3B] text-[#8ACAE8]',
  },
  {
    id: 'portal',
    label: 'School Portal',
    href: STUDENT_LINKS.studentPortal,
    toneLight: 'bg-[#0B261A] text-[#EED06B]',
    toneDark: 'bg-[#1C3B2C] text-[#EED06B]',
  },
  {
    id: 'notices',
    label: 'Daily Notices',
    href: STUDENT_LINKS.dailyNotices,
    toneLight: 'bg-[#0A6E3B] text-[#F9FAF7]',
    toneDark: 'bg-[#0F4D2E] text-[#E6F4EC]',
  },
  {
    id: 'gemini',
    label: 'Gemini AI',
    href: STUDENT_LINKS.gemini,
    toneLight: 'bg-[#E7E3F3] text-[#4E3A85]',
    toneDark: 'bg-[#261E3C] text-[#BFAEE8]',
  },
  {
    id: 'docs',
    label: 'Google Docs',
    href: 'https://docs.google.com/',
    toneLight: 'bg-[#E1EBF6] text-[#1F5696]',
    toneDark: 'bg-[#172B42] text-[#8DC0F5]',
  },
  {
    id: 'slides',
    label: 'Google Slides',
    href: 'https://slides.google.com/',
    toneLight: 'bg-[#F5EBD6] text-[#94640E]',
    toneDark: 'bg-[#362811] text-[#F0CB75]',
  },
  {
    id: 'signout',
    label: 'Class Sign Out',
    href: STUDENT_LINKS.classSignOut,
    toneLight: 'bg-[#F2E6DA] text-[#8E4A1B]',
    toneDark: 'bg-[#362216] text-[#EBB086]',
  },
  {
    id: 'ncea',
    label: 'NCEA Explorer',
    href: STUDENT_LINKS.nceaExplorer,
    toneLight: 'bg-[#E4EFE9] text-[#0A6E3B]',
    toneDark: 'bg-[#143324] text-[#86D9AF]',
  },
  {
    id: 'library',
    label: 'Library',
    to: '/students/library',
    toneLight: 'bg-[#EAE7F2] text-[#553D80]',
    toneDark: 'bg-[#261F36] text-[#C5B4E8]',
  },
  {
    id: 'careers',
    label: 'Careers Hub',
    href: STUDENT_LINKS.careersHub,
    toneLight: 'bg-[#E2EFEA] text-[#176652]',
    toneDark: 'bg-[#13332B] text-[#83D6C1]',
  },
];

const STORAGE_KEY = 'wsc_student_prefs_v4';
const EVENT_NAME = 'wsc-student-prefs-change';

export const DEFAULT_STUDENT_PREFS: StudentPrefs = {
  theme: 'light',
  primaryColor: '#0A6E3B',
  secondaryColor: '#EED06B',
  iconColorMode: 'original',
  iconBgColor: '#0A6E3B',
  iconFgColor: '#F4F5F0',
  customBgColor: '#F1F3EE',
  customCardColor: '#F9FAF7',
  customTextColor: '#0B261A',
  customSearchBgColor: '#F9FAF7',
  useCustomSurfaceColors: false,
  size: 'standard',
  font: 'jakarta',
  wallpaper: 'school-collage',
  customWallpaperDataUrl: null,
  overlayOpacity: 52,
  backdropBlur: 0,
  greetingWord: 'Kia ora',
  studentName: '',
  clockMode: '12h',
  searchEngine: 'google',
  dockStyle: 'minimal',
  heroAlign: 'center',
  heroVPos: 'center',
  dockAboveSearch: false,
  iconShape: 'squircle',
  enabledApps: ['gmail', 'classroom', 'drive', 'calendar', 'portal', 'notices'],
  customShortcuts: [],
  showSearchBar: true,
  showNextClass: true,
  showTimetable: true,
  showShowcase: true,
  showWhatsOn: true,
  showExplorePages: true,
  showUtilities: true,
  sectionOrder: DEFAULT_SECTION_ORDER,
  pairShowcaseAndToday: true,
  timetableDefaultView: 'week',
  whatsOnCount: 3,
  showcaseAutoRotate: true,
};

function isValidHex(val: unknown): val is string {
  return typeof val === 'string' && /^#[0-9a-fA-F]{6}$/.test(val);
}

function readStoredPrefs(): StudentPrefs {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STUDENT_PREFS;
    const p = JSON.parse(raw) as Partial<StudentPrefs>;
    const customShortcuts = Array.isArray(p.customShortcuts)
      ? p.customShortcuts.filter(
          (s) => s && typeof s.id === 'string' && typeof s.label === 'string' && typeof s.href === 'string'
        )
      : [];
    const validIds = new Set([
      ...ALL_DOCK_APPS.map((a) => a.id),
      ...customShortcuts.map((s) => s.id),
    ]);
    const enabledApps =
      Array.isArray(p.enabledApps) && p.enabledApps.length > 0
        ? p.enabledApps.filter((id) => validIds.has(id))
        : DEFAULT_STUDENT_PREFS.enabledApps;

    return {
      theme: p.theme === 'dark' ? 'dark' : 'light',
      primaryColor: isValidHex(p.primaryColor) ? p.primaryColor.toUpperCase() : DEFAULT_STUDENT_PREFS.primaryColor,
      secondaryColor: isValidHex(p.secondaryColor) ? p.secondaryColor.toUpperCase() : DEFAULT_STUDENT_PREFS.secondaryColor,
      iconColorMode:
        p.iconColorMode === 'theme' || p.iconColorMode === 'custom' ? p.iconColorMode : 'original',
      iconBgColor: isValidHex(p.iconBgColor) ? p.iconBgColor.toUpperCase() : DEFAULT_STUDENT_PREFS.iconBgColor,
      iconFgColor: isValidHex(p.iconFgColor) ? p.iconFgColor.toUpperCase() : DEFAULT_STUDENT_PREFS.iconFgColor,
      customBgColor: isValidHex(p.customBgColor) ? p.customBgColor.toUpperCase() : DEFAULT_STUDENT_PREFS.customBgColor,
      customCardColor: isValidHex(p.customCardColor) ? p.customCardColor.toUpperCase() : DEFAULT_STUDENT_PREFS.customCardColor,
      customTextColor: isValidHex(p.customTextColor) ? p.customTextColor.toUpperCase() : DEFAULT_STUDENT_PREFS.customTextColor,
      customSearchBgColor: isValidHex(p.customSearchBgColor)
        ? p.customSearchBgColor.toUpperCase()
        : DEFAULT_STUDENT_PREFS.customSearchBgColor,
      useCustomSurfaceColors: Boolean(p.useCustomSurfaceColors),
      size: p.size === 'compact' || p.size === 'large' ? p.size : 'standard',
      font: p.font && p.font in STUDENT_FONTS ? p.font : 'jakarta',
      wallpaper:
        p.wallpaper === 'custom' || WALLPAPER_OPTIONS.some((w) => w.id === p.wallpaper)
          ? (p.wallpaper as StudentWallpaperId)
          : 'school-collage',
      customWallpaperDataUrl:
        typeof p.customWallpaperDataUrl === 'string' && p.customWallpaperDataUrl.startsWith('data:image/')
          ? p.customWallpaperDataUrl
          : null,
      overlayOpacity:
        typeof p.overlayOpacity === 'number'
          ? Math.max(15, Math.min(88, p.overlayOpacity))
          : DEFAULT_STUDENT_PREFS.overlayOpacity,
      backdropBlur:
        typeof p.backdropBlur === 'number'
          ? Math.max(0, Math.min(16, p.backdropBlur))
          : DEFAULT_STUDENT_PREFS.backdropBlur,
      greetingWord:
        typeof p.greetingWord === 'string' && p.greetingWord.trim().length > 0
          ? p.greetingWord.slice(0, 28)
          : DEFAULT_STUDENT_PREFS.greetingWord,
      studentName: typeof p.studentName === 'string' ? p.studentName.slice(0, 32) : '',
      clockMode: p.clockMode === 'off' || p.clockMode === '24h' ? p.clockMode : '12h',
      searchEngine: p.searchEngine && p.searchEngine in SEARCH_ENGINES ? p.searchEngine : 'google',
      dockStyle: p.dockStyle === 'glass' || p.dockStyle === 'solid' ? p.dockStyle : 'minimal',
      heroAlign: p.heroAlign === 'left' || p.heroAlign === 'right' ? p.heroAlign : 'center',
      heroVPos: p.heroVPos === 'top' || p.heroVPos === 'bottom' ? p.heroVPos : 'center',
      dockAboveSearch: Boolean(p.dockAboveSearch),
      iconShape: p.iconShape === 'circle' || p.iconShape === 'rounded' ? p.iconShape : 'squircle',
      enabledApps: enabledApps.length > 0 ? enabledApps : DEFAULT_STUDENT_PREFS.enabledApps,
      customShortcuts,
      showSearchBar: p.showSearchBar !== false,
      showNextClass: p.showNextClass !== false,
      showTimetable: p.showTimetable !== false,
      showShowcase: p.showShowcase !== false,
      showWhatsOn: p.showWhatsOn !== false,
      showExplorePages: p.showExplorePages !== false,
      showUtilities: p.showUtilities !== false,
      sectionOrder: (() => {
        if (!Array.isArray(p.sectionOrder)) return DEFAULT_SECTION_ORDER;
        const valid = p.sectionOrder.filter((id): id is StudentSectionId =>
          DEFAULT_SECTION_ORDER.includes(id as StudentSectionId)
        );
        const missing = DEFAULT_SECTION_ORDER.filter((id) => !valid.includes(id));
        return [...valid, ...missing];
      })(),
      pairShowcaseAndToday: p.pairShowcaseAndToday !== false,
      timetableDefaultView: p.timetableDefaultView === 'today' ? 'today' : 'week',
      whatsOnCount: p.whatsOnCount === 5 || p.whatsOnCount === 8 ? p.whatsOnCount : 3,
      showcaseAutoRotate: p.showcaseAutoRotate !== false,
    };
  } catch {
    return DEFAULT_STUDENT_PREFS;
  }
}

function savePrefs(next: StudentPrefs) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
  window.dispatchEvent(new Event(EVENT_NAME));
}

export function useStudentPrefs() {
  const [prefs, setPrefs] = useState<StudentPrefs>(() => readStoredPrefs());

  useEffect(() => {
    const sync = () => setPrefs(readStoredPrefs());
    window.addEventListener(EVENT_NAME, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(EVENT_NAME, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const updatePrefs = useCallback((patch: Partial<StudentPrefs>) => {
    setPrefs((prev) => {
      const next = { ...prev, ...patch };
      savePrefs(next);
      return next;
    });
  }, []);

  const toggleApp = useCallback((appId: string) => {
    setPrefs((prev) => {
      const exists = prev.enabledApps.includes(appId);
      if (exists && prev.enabledApps.length <= 1) return prev;
      const enabledApps = exists
        ? prev.enabledApps.filter((id) => id !== appId)
        : [...prev.enabledApps, appId];
      const next = { ...prev, enabledApps };
      savePrefs(next);
      return next;
    });
  }, []);

  const reorderApps = useCallback((fromId: string, toId: string) => {
    if (fromId === toId) return;
    setPrefs((prev) => {
      const list = [...prev.enabledApps];
      const fromIdx = list.indexOf(fromId);
      const toIdx = list.indexOf(toId);
      if (fromIdx === -1 || toIdx === -1) return prev;
      const [moved] = list.splice(fromIdx, 1);
      list.splice(toIdx, 0, moved);
      const next = { ...prev, enabledApps: list };
      savePrefs(next);
      return next;
    });
  }, []);

  const moveAppByStep = useCallback((appId: string, delta: -1 | 1) => {
    setPrefs((prev) => {
      const list = [...prev.enabledApps];
      const idx = list.indexOf(appId);
      const target = idx + delta;
      if (idx === -1 || target < 0 || target >= list.length) return prev;
      const [moved] = list.splice(idx, 1);
      list.splice(target, 0, moved);
      const next = { ...prev, enabledApps: list };
      savePrefs(next);
      return next;
    });
  }, []);

  const moveSection = useCallback((sectionId: StudentSectionId, delta: -1 | 1) => {
    setPrefs((prev) => {
      const list = [...prev.sectionOrder];
      const idx = list.indexOf(sectionId);
      const target = idx + delta;
      if (idx === -1 || target < 0 || target >= list.length) return prev;
      const [moved] = list.splice(idx, 1);
      list.splice(target, 0, moved);
      const next = { ...prev, sectionOrder: list };
      savePrefs(next);
      return next;
    });
  }, []);

  const addShortcut = useCallback(
    (label: string, rawHref: string, customIconDataUrl?: string | null) => {
      const cleanLabel = label.trim().slice(0, 24);
      const trimmed = rawHref.trim();
      if (!cleanLabel || !trimmed) return;
      const href = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
      const id = `custom-${Date.now()}`;
      setPrefs((prev) => {
        const next: StudentPrefs = {
          ...prev,
          customShortcuts: [
            ...prev.customShortcuts,
            {
              id,
              label: cleanLabel,
              href,
              customIconDataUrl: customIconDataUrl || null,
            },
          ],
          enabledApps: [...prev.enabledApps, id],
        };
        savePrefs(next);
        return next;
      });
    },
    []
  );

  const updateShortcutIcon = useCallback((id: string, customIconDataUrl: string | null) => {
    setPrefs((prev) => {
      const next: StudentPrefs = {
        ...prev,
        customShortcuts: prev.customShortcuts.map((s) =>
          s.id === id ? { ...s, customIconDataUrl } : s
        ),
      };
      savePrefs(next);
      return next;
    });
  }, []);

  const removeShortcut = useCallback((id: string) => {
    setPrefs((prev) => {
      const next: StudentPrefs = {
        ...prev,
        customShortcuts: prev.customShortcuts.filter((s) => s.id !== id),
        enabledApps: prev.enabledApps.filter((a) => a !== id),
      };
      savePrefs(next);
      return next;
    });
  }, []);

  const resetPrefs = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    setPrefs(DEFAULT_STUDENT_PREFS);
    window.dispatchEvent(new Event(EVENT_NAME));
  }, []);

  return {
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
  };
}

export function getStudentRootStyle(prefs: StudentPrefs): React.CSSProperties {
  const font = STUDENT_FONTS[prefs.font];
  const isDark = prefs.theme === 'dark';

  const bg = prefs.useCustomSurfaceColors
    ? prefs.customBgColor
    : isDark
      ? '#0B1712'
      : '#F1F3EE';
  const card = prefs.useCustomSurfaceColors
    ? prefs.customCardColor
    : isDark
      ? '#13241C'
      : '#F9FAF7';
  const ink = prefs.useCustomSurfaceColors
    ? prefs.customTextColor
    : isDark
      ? '#ECF3EE'
      : '#0B261A';

  return {
    '--sh-bg': bg,
    '--sh-card': card,
    '--sh-subtle': isDark ? '#1A2F25' : '#E6EDE8',
    '--sh-ink': ink,
    '--sh-muted': isDark ? '#9DB3A6' : '#4D5B53',
    '--sh-primary': prefs.primaryColor,
    '--sh-secondary': prefs.secondaryColor,
    '--sh-font-display': font.displayStack,
    '--sh-font-body': font.bodyStack,
    fontFamily: font.bodyStack,
  } as React.CSSProperties;
}
