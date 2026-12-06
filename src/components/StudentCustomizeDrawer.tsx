import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  GripHorizontal,
  ImagePlus,
  Moon,
  Plus,
  RotateCcw,
  Sun,
  Trash2,
  X,
} from 'lucide-react';
import {
  ALL_DOCK_APPS,
  COLOR_PRESETS,
  SEARCH_ENGINES,
  SECTION_LABELS,
  STUDENT_FONTS,
  WALLPAPER_OPTIONS,
  type StudentClockMode,
  type StudentDockStyle,
  type StudentFontId,
  type StudentHeroAlign,
  type StudentHeroVPos,
  type StudentIconColorMode,
  type StudentPrefs,
  type StudentSearchEngine,
  type StudentSectionId,
  type StudentSizeId,
} from '../data/studentPrefs';
import { ColorPickerControl } from './ColorPickerControl';

interface StudentCustomizeDrawerProps {
  open: boolean;
  onClose: () => void;
  prefs: StudentPrefs;
  onUpdate: (patch: Partial<StudentPrefs>) => void;
  onToggleApp: (appId: string) => void;
  onMoveApp: (appId: string, delta: -1 | 1) => void;
  onMoveSection: (sectionId: StudentSectionId, delta: -1 | 1) => void;
  onAddShortcut: (label: string, href: string, customIconDataUrl?: string | null) => void;
  onUpdateShortcutIcon?: (id: string, customIconDataUrl: string | null) => void;
  onRemoveShortcut: (id: string) => void;
  arrangeMode?: boolean;
  onStartArrange?: () => void;
  onReset: () => void;
}

type DrawerTab = 'colours' | 'layout' | 'icons' | 'sections';

function compressIconToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read icon file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid icon image'));
      img.onload = () => {
        const size = 128;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) return reject(new Error('Canvas unavailable'));
        const scale = Math.min(size / img.width, size / img.height);
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        ctx.drawImage(img, Math.round((size - w) / 2), Math.round((size - h) / 2), w, h);
        resolve(canvas.toDataURL('image/png'));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image'));
      img.onload = () => {
        const maxW = 1920;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) return reject(new Error('Canvas unavailable'));
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function StudentCustomizeDrawer({
  open,
  onClose,
  prefs,
  onUpdate,
  onToggleApp,
  onMoveApp,
  onMoveSection,
  onAddShortcut,
  onUpdateShortcutIcon,
  onRemoveShortcut,
  arrangeMode,
  onStartArrange,
  onReset,
}: StudentCustomizeDrawerProps) {
  const [tab, setTab] = useState<DrawerTab>('colours');
  const [shortcutLabel, setShortcutLabel] = useState('');
  const [shortcutUrl, setShortcutUrl] = useState('');
  const [shortcutIconDataUrl, setShortcutIconDataUrl] = useState<string | null>(null);
  const [editingIconForId, setEditingIconForId] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const wallpaperInputRef = useRef<HTMLInputElement | null>(null);
  const newIconInputRef = useRef<HTMLInputElement | null>(null);
  const existingIconInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const isDark = prefs.theme === 'dark';

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shortcutLabel.trim() || !shortcutUrl.trim()) return;
    onAddShortcut(shortcutLabel, shortcutUrl, shortcutIconDataUrl);
    setShortcutLabel('');
    setShortcutUrl('');
    setShortcutIconDataUrl(null);
  };

  const handleNewShortcutIcon = async (file: File | undefined) => {
    if (!file) return;
    try {
      const dataUrl = await compressIconToDataUrl(file);
      setShortcutIconDataUrl(dataUrl);
    } catch {
      // Ignore bad image
    }
  };

  const handleExistingShortcutIcon = async (file: File | undefined) => {
    if (!file || !editingIconForId || !onUpdateShortcutIcon) return;
    try {
      const dataUrl = await compressIconToDataUrl(file);
      onUpdateShortcutIcon(editingIconForId, dataUrl);
    } catch {
      // Ignore bad image
    } finally {
      setEditingIconForId(null);
    }
  };

  const handleWallpaperUpload = async (file: File | undefined) => {
    if (!file) return;
    setUploadError(null);
    try {
      const dataUrl = await compressImageToDataUrl(file);
      onUpdate({ customWallpaperDataUrl: dataUrl, wallpaper: 'custom' });
    } catch {
      setUploadError('Could not load that image. Try a JPG, PNG, or WebP.');
    }
  };

  const pillInactive = isDark
    ? 'bg-white/8 text-[#C5D6CC] hover:bg-white/14'
    : 'bg-[#F1F3EE] text-[#4D5B53] hover:bg-[#E6EDE8]';

  const inputBase = `w-full rounded-xl px-3 py-2 text-xs focus:outline-none ${
    isDark
      ? 'bg-white/8 text-[#ECF3EE] placeholder:text-[#9DB3A6]/60 focus:ring-1 focus:ring-white/30'
      : 'bg-[#F1F3EE] text-[#0B261A] placeholder:text-[#4D5B53]/65 focus:ring-1 focus:ring-[#0A6E3B]'
  }`;

  const getAppLabel = (id: string) =>
    ALL_DOCK_APPS.find((a) => a.id === id)?.label ||
    prefs.customShortcuts.find((s) => s.id === id)?.label ||
    id;

  return (
    <div
      className="fixed inset-0 z-[95] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Customise your student landing page"
    >
      <button
        type="button"
        aria-label="Close customisation panel"
        onClick={onClose}
        className="fixed inset-0 bg-black/45 backdrop-blur-[2px] cursor-pointer"
      />

      <aside
        className={`relative z-10 w-full max-w-md h-full overflow-y-auto p-6 flex flex-col justify-between shadow-2xl ${
          isDark ? 'bg-[#0F1E17] text-[#ECF3EE]' : 'bg-[#F9FAF7] text-[#0B261A]'
        }`}
      >
        <div className="space-y-5">
          {/* Header */}
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold">Customise New Tab</h2>
              <p className={`text-xs mt-0.5 ${isDark ? 'text-[#9DB3A6]' : 'text-[#4D5B53]'}`}>
                Saved privately in your browser
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close settings"
              className={`h-8 w-8 rounded-full inline-flex items-center justify-center transition-colors cursor-pointer ${
                isDark
                  ? 'bg-white/10 hover:bg-white/18 text-[#ECF3EE]'
                  : 'bg-[#E6EDE8] hover:bg-[#DCE7DF] text-[#0B261A]'
              }`}
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* 4 Clean Drawer Tabs */}
          <div
            className={`grid grid-cols-4 gap-1 rounded-2xl p-1 ${
              isDark ? 'bg-white/6' : 'bg-[#E6EDE8]'
            }`}
          >
            {[
              { id: 'colours' as const, label: 'Colours' },
              { id: 'layout' as const, label: 'Hero' },
              { id: 'icons' as const, label: 'Icons' },
              { id: 'sections' as const, label: 'Sections' },
            ].map((t) => {
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`rounded-xl py-2 px-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'text-[#F9FAF7]'
                      : isDark
                        ? 'text-[#C5D6CC] hover:text-white'
                        : 'text-[#4D5B53] hover:text-[#0B261A]'
                  }`}
                  style={active ? { backgroundColor: prefs.primaryColor } : undefined}
                >
                  {t.label}
                </button>
              );
            })}
          </div>

          {/* TAB 1: COLOURS & FONT */}
          {tab === 'colours' && (
            <div className="space-y-5">
              {/* Light / Dark */}
              <div>
                <p className="text-xs font-semibold mb-2">Appearance</p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onUpdate({ theme: 'light', useCustomSurfaceColors: false })}
                    className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                      prefs.theme === 'light' ? 'text-[#F9FAF7]' : pillInactive
                    }`}
                    style={prefs.theme === 'light' ? { backgroundColor: prefs.primaryColor } : undefined}
                  >
                    <Sun className="h-3.5 w-3.5" />
                    Light
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdate({ theme: 'dark', useCustomSurfaceColors: false })}
                    className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                      prefs.theme === 'dark' ? 'text-[#F9FAF7]' : pillInactive
                    }`}
                    style={prefs.theme === 'dark' ? { backgroundColor: prefs.primaryColor } : undefined}
                  >
                    <Moon className="h-3.5 w-3.5" />
                    Dark
                  </button>
                </div>
              </div>

              {/* Quick Palettes */}
              <div>
                <p className="text-xs font-semibold mb-2">Quick Colour Presets</p>
                <div className="grid grid-cols-3 gap-2">
                  {COLOR_PRESETS.map((preset) => {
                    const isMatch =
                      prefs.primaryColor.toUpperCase() === preset.primary.toUpperCase() &&
                      prefs.secondaryColor.toUpperCase() === preset.secondary.toUpperCase();
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() =>
                          onUpdate({
                            primaryColor: preset.primary,
                            secondaryColor: preset.secondary,
                            iconBgColor: preset.primary,
                            iconFgColor: '#F9FAF7',
                          })
                        }
                        className={`flex items-center gap-2 rounded-xl px-2.5 py-2 text-[11px] font-semibold transition-colors cursor-pointer ${
                          isMatch
                            ? isDark
                              ? 'bg-white/16 text-white ring-1 ring-white/30'
                              : 'bg-[#E6EDE8] text-[#0B261A] ring-1 ring-[#0B261A]/25'
                            : pillInactive
                        }`}
                      >
                        <span className="flex items-center -space-x-1 shrink-0">
                          <span
                            className="h-3.5 w-3.5 rounded-full ring-1 ring-white/60"
                            style={{ backgroundColor: preset.primary }}
                          />
                          <span
                            className="h-3.5 w-3.5 rounded-full ring-1 ring-white/60"
                            style={{ backgroundColor: preset.secondary }}
                          />
                        </span>
                        <span className="truncate">{preset.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Primary & Secondary RGB Wheel / HEX / RGB Pickers */}
              <div className="space-y-2.5">
                <p className="text-xs font-semibold">Primary &amp; Secondary Colours</p>
                <ColorPickerControl
                  label="Primary Colour"
                  value={prefs.primaryColor}
                  onChange={(hex) => onUpdate({ primaryColor: hex })}
                  isDark={isDark}
                />
                <ColorPickerControl
                  label="Secondary Colour"
                  value={prefs.secondaryColor}
                  onChange={(hex) => onUpdate({ secondaryColor: hex })}
                  isDark={isDark}
                />
              </div>

              {/* Icon Colour Mode */}
              <div className="space-y-2.5">
                <p className="text-xs font-semibold">Icon Colours</p>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { id: 'theme', label: 'Match Theme' },
                      { id: 'custom', label: 'Custom' },
                      { id: 'original', label: 'Original' },
                    ] as Array<{ id: StudentIconColorMode; label: string }>
                  ).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => onUpdate({ iconColorMode: m.id })}
                      className={`rounded-xl py-2 px-2 text-[11px] font-semibold transition-colors cursor-pointer ${
                        prefs.iconColorMode === m.id ? 'text-[#F9FAF7]' : pillInactive
                      }`}
                      style={
                        prefs.iconColorMode === m.id
                          ? { backgroundColor: prefs.primaryColor }
                          : undefined
                      }
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                {prefs.iconColorMode === 'custom' && (
                  <div className="space-y-2 pt-1">
                    <ColorPickerControl
                      label="Icon Fill Colour"
                      value={prefs.iconBgColor}
                      onChange={(hex) => onUpdate({ iconBgColor: hex })}
                      isDark={isDark}
                    />
                    <ColorPickerControl
                      label="Icon Symbol Colour"
                      value={prefs.iconFgColor}
                      onChange={(hex) => onUpdate({ iconFgColor: hex })}
                      isDark={isDark}
                    />
                  </div>
                )}
              </div>

              {/* Optional Custom Surface Colours (Page BG, Cards, Text) */}
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onUpdate({ useCustomSurfaceColors: !prefs.useCustomSurfaceColors })
                  }
                  className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${pillInactive}`}
                >
                  <span>Custom Page, Card &amp; Text Colours</span>
                  <span
                    className={`h-5 w-9 rounded-full p-0.5 transition-colors inline-flex items-center ${
                      prefs.useCustomSurfaceColors ? 'justify-end' : 'justify-start bg-black/20'
                    }`}
                    style={
                      prefs.useCustomSurfaceColors
                        ? { backgroundColor: prefs.primaryColor }
                        : undefined
                    }
                  >
                    <span className="h-4 w-4 rounded-full bg-white shadow-sm" />
                  </span>
                </button>

                {prefs.useCustomSurfaceColors && (
                  <div className="space-y-2">
                    <ColorPickerControl
                      label="Page Background"
                      value={prefs.customBgColor}
                      onChange={(hex) => onUpdate({ customBgColor: hex })}
                      isDark={isDark}
                    />
                    <ColorPickerControl
                      label="Card Surface"
                      value={prefs.customCardColor}
                      onChange={(hex) => onUpdate({ customCardColor: hex })}
                      isDark={isDark}
                    />
                    <ColorPickerControl
                      label="Search Bar Background"
                      value={prefs.customSearchBgColor}
                      onChange={(hex) => onUpdate({ customSearchBgColor: hex })}
                      isDark={isDark}
                    />
                    <ColorPickerControl
                      label="Text Colour"
                      value={prefs.customTextColor}
                      onChange={(hex) => onUpdate({ customTextColor: hex })}
                      isDark={isDark}
                    />
                  </div>
                )}
              </div>

              {/* 10 Curated Fonts */}
              <div>
                <p className="text-xs font-semibold mb-2">Font ({Object.keys(STUDENT_FONTS).length} options)</p>
                <div className="grid grid-cols-2 gap-2">
                  {(Object.keys(STUDENT_FONTS) as StudentFontId[]).map((id) => {
                    const f = STUDENT_FONTS[id];
                    const active = prefs.font === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => onUpdate({ font: id })}
                        className={`rounded-xl px-3 py-2 text-left transition-colors cursor-pointer ${
                          active ? 'text-[#F9FAF7]' : pillInactive
                        }`}
                        style={{
                          fontFamily: f.displayStack,
                          backgroundColor: active ? prefs.primaryColor : undefined,
                        }}
                      >
                        <span className="block text-xs font-bold leading-tight">{f.label}</span>
                        <span className="block text-[10px] opacity-80 mt-0.5">{f.sample}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: HERO & LAYOUT */}
          {tab === 'layout' && (
            <div className="space-y-5">
              {/* Greeting & Student Name */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-semibold mb-2">Greeting</label>
                  <input
                    type="text"
                    value={prefs.greetingWord}
                    maxLength={28}
                    onChange={(e) => onUpdate({ greetingWord: e.target.value })}
                    onBlur={() => {
                      if (!prefs.greetingWord.trim()) onUpdate({ greetingWord: 'Kia ora' });
                    }}
                    placeholder="Kia ora"
                    className={inputBase}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-2">Your Name</label>
                  <input
                    type="text"
                    value={prefs.studentName}
                    maxLength={32}
                    onChange={(e) => onUpdate({ studentName: e.target.value })}
                    placeholder="Enter your name"
                    className={inputBase}
                  />
                </div>
              </div>

              {/* Wallpaper + Upload Image */}
              <div className="space-y-2">
                <p className="text-xs font-semibold">Background Wallpaper</p>
                <div className="grid grid-cols-2 gap-2">
                  {WALLPAPER_OPTIONS.map((wp) => {
                    const active = prefs.wallpaper === wp.id;
                    return (
                      <button
                        key={wp.id}
                        type="button"
                        onClick={() => onUpdate({ wallpaper: wp.id })}
                        className={`rounded-xl px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                          active ? 'text-[#F9FAF7]' : pillInactive
                        }`}
                        style={active ? { backgroundColor: prefs.primaryColor } : undefined}
                      >
                        {wp.label}
                      </button>
                    );
                  })}

                  <input
                    ref={wallpaperInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleWallpaperUpload(e.target.files?.[0])}
                  />
                  <button
                    type="button"
                    onClick={() => wallpaperInputRef.current?.click()}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      prefs.wallpaper === 'custom' ? 'text-[#F9FAF7]' : pillInactive
                    }`}
                    style={
                      prefs.wallpaper === 'custom'
                        ? { backgroundColor: prefs.primaryColor }
                        : undefined
                    }
                  >
                    <ImagePlus className="h-3.5 w-3.5" />
                    Upload Image
                  </button>
                </div>

                {prefs.customWallpaperDataUrl && (
                  <div className="flex items-center justify-between text-[11px] pt-0.5">
                    <span className="opacity-75">Custom image saved locally</span>
                    <button
                      type="button"
                      onClick={() =>
                        onUpdate({ customWallpaperDataUrl: null, wallpaper: 'school-collage' })
                      }
                      className="text-[#B54B27] font-semibold hover:underline cursor-pointer"
                    >
                      Remove image
                    </button>
                  </div>
                )}
                {uploadError && <p className="text-[11px] text-[#B54B27]">{uploadError}</p>}
              </div>

              {/* Overlay Dim & Blur */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-semibold">Overlay Dim</span>
                    <span className="font-mono text-[11px] opacity-75">{prefs.overlayOpacity}%</span>
                  </div>
                  <input
                    type="range"
                    min={15}
                    max={88}
                    value={prefs.overlayOpacity}
                    onChange={(e) => onUpdate({ overlayOpacity: Number(e.target.value) })}
                    className="w-full cursor-pointer"
                    style={{ accentColor: prefs.primaryColor }}
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-semibold">Image Blur</span>
                    <span className="font-mono text-[11px] opacity-75">{prefs.backdropBlur}px</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={16}
                    value={prefs.backdropBlur}
                    onChange={(e) => onUpdate({ backdropBlur: Number(e.target.value) })}
                    className="w-full cursor-pointer"
                    style={{ accentColor: prefs.primaryColor }}
                  />
                </div>
              </div>

              {/* Dock Style & Icon Shape */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs font-semibold mb-2">Dock Style</p>
                  <div className="grid grid-cols-3 gap-1">
                    {(['minimal', 'glass', 'solid'] as StudentDockStyle[]).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => onUpdate({ dockStyle: st })}
                        className={`rounded-xl py-1.5 text-[11px] font-semibold capitalize transition-colors cursor-pointer ${
                          prefs.dockStyle === st ? 'text-[#F9FAF7]' : pillInactive
                        }`}
                        style={
                          prefs.dockStyle === st ? { backgroundColor: prefs.primaryColor } : undefined
                        }
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold mb-2">Icon Shape</p>
                  <div className="grid grid-cols-3 gap-1">
                    {(['squircle', 'circle', 'rounded'] as const).map((sh) => (
                      <button
                        key={sh}
                        type="button"
                        onClick={() => onUpdate({ iconShape: sh })}
                        className={`rounded-xl py-1.5 text-[11px] font-semibold capitalize transition-colors cursor-pointer ${
                          prefs.iconShape === sh ? 'text-[#F9FAF7]' : pillInactive
                        }`}
                        style={
                          prefs.iconShape === sh ? { backgroundColor: prefs.primaryColor } : undefined
                        }
                      >
                        {sh}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Placement: Alignment, Vertical Position & Size */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs font-semibold mb-2">Alignment</p>
                  <div className="grid grid-cols-3 gap-1">
                    {(['left', 'center', 'right'] as StudentHeroAlign[]).map((al) => (
                      <button
                        key={al}
                        type="button"
                        onClick={() => onUpdate({ heroAlign: al })}
                        className={`rounded-xl py-1.5 text-[11px] font-semibold capitalize transition-colors cursor-pointer ${
                          prefs.heroAlign === al ? 'text-[#F9FAF7]' : pillInactive
                        }`}
                        style={
                          prefs.heroAlign === al ? { backgroundColor: prefs.primaryColor } : undefined
                        }
                      >
                        {al}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold mb-2">Vertical Position</p>
                  <div className="grid grid-cols-3 gap-1">
                    {(['top', 'center', 'bottom'] as StudentHeroVPos[]).map((vp) => (
                      <button
                        key={vp}
                        type="button"
                        onClick={() => onUpdate({ heroVPos: vp })}
                        className={`rounded-xl py-1.5 text-[11px] font-semibold capitalize transition-colors cursor-pointer ${
                          prefs.heroVPos === vp ? 'text-[#F9FAF7]' : pillInactive
                        }`}
                        style={
                          prefs.heroVPos === vp ? { backgroundColor: prefs.primaryColor } : undefined
                        }
                      >
                        {vp}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Size & Order */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs font-semibold mb-2">Size</p>
                  <div className="grid grid-cols-3 gap-1">
                    {(['compact', 'standard', 'large'] as StudentSizeId[]).map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => onUpdate({ size: sz })}
                        className={`rounded-xl py-1.5 text-[11px] font-semibold capitalize transition-colors cursor-pointer ${
                          prefs.size === sz ? 'text-[#F9FAF7]' : pillInactive
                        }`}
                        style={prefs.size === sz ? { backgroundColor: prefs.primaryColor } : undefined}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold mb-2">Order</p>
                  <button
                    type="button"
                    onClick={() => onUpdate({ dockAboveSearch: !prefs.dockAboveSearch })}
                    className={`w-full rounded-xl py-1.5 px-2 text-[11px] font-semibold transition-colors cursor-pointer ${pillInactive}`}
                  >
                    {prefs.dockAboveSearch ? 'Icons above Search' : 'Search above Icons'}
                  </button>
                </div>
              </div>

              {/* Clock & Search Engine */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs font-semibold mb-2">Live Clock</p>
                  <div className="grid grid-cols-3 gap-1">
                    {(['off', '12h', '24h'] as StudentClockMode[]).map((cm) => (
                      <button
                        key={cm}
                        type="button"
                        onClick={() => onUpdate({ clockMode: cm })}
                        className={`rounded-xl py-1.5 text-[11px] font-semibold uppercase transition-colors cursor-pointer ${
                          prefs.clockMode === cm ? 'text-[#F9FAF7]' : pillInactive
                        }`}
                        style={
                          prefs.clockMode === cm ? { backgroundColor: prefs.primaryColor } : undefined
                        }
                      >
                        {cm}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold mb-2">Search</p>
                  <select
                    value={prefs.searchEngine}
                    onChange={(e) =>
                      onUpdate({ searchEngine: e.target.value as StudentSearchEngine })
                    }
                    className={inputBase}
                  >
                    {(Object.keys(SEARCH_ENGINES) as StudentSearchEngine[]).map((id) => (
                      <option key={id} value={id} className="text-black">
                        {SEARCH_ENGINES[id].label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: ICONS & ORDER */}
          {tab === 'icons' && (
            <div className="space-y-5">
              {/* Phone-style Arrange Mode Trigger */}
              {onStartArrange && (
                <button
                  type="button"
                  onClick={() => {
                    onStartArrange();
                    onClose();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-2xl py-2.5 px-4 text-xs font-semibold text-[#F9FAF7] transition-opacity hover:opacity-90 cursor-pointer"
                  style={{ backgroundColor: prefs.primaryColor }}
                >
                  <GripHorizontal className="h-4 w-4" />
                  {arrangeMode ? 'Finish Arranging Icons' : 'Arrange Icons on Screen'}
                </button>
              )}

              {/* Reorder Active Dock Icons */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs font-semibold">Icon Order (or drag on screen)</p>
                  <span className="text-[11px] opacity-70">{prefs.enabledApps.length} active</span>
                </div>
                <div className="space-y-1.5 max-h-44 overflow-y-auto pr-1">
                  {prefs.enabledApps.map((id, idx) => (
                    <div
                      key={id}
                      className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs ${
                        isDark ? 'bg-white/6' : 'bg-[#F1F3EE]'
                      }`}
                    >
                      <span className="font-medium truncate">{getAppLabel(id)}</span>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => onMoveApp(id, -1)}
                          aria-label={`Move ${getAppLabel(id)} left`}
                          className="h-6 w-6 rounded-lg bg-black/10 hover:bg-black/20 disabled:opacity-30 inline-flex items-center justify-center cursor-pointer"
                        >
                          <ChevronLeft className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === prefs.enabledApps.length - 1}
                          onClick={() => onMoveApp(id, 1)}
                          aria-label={`Move ${getAppLabel(id)} right`}
                          className="h-6 w-6 rounded-lg bg-black/10 hover:bg-black/20 disabled:opacity-30 inline-flex items-center justify-center cursor-pointer"
                        >
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                        {id.startsWith('custom-') ? (
                          <>
                            {onUpdateShortcutIcon && (
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingIconForId(id);
                                  existingIconInputRef.current?.click();
                                }}
                                aria-label={`Upload custom icon for ${getAppLabel(id)}`}
                                title="Upload custom icon image"
                                className="h-6 w-6 rounded-lg bg-black/10 hover:bg-black/20 inline-flex items-center justify-center cursor-pointer"
                              >
                                <ImagePlus className="h-3.5 w-3.5" />
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => onRemoveShortcut(id)}
                              aria-label={`Delete ${getAppLabel(id)}`}
                              className="h-6 w-6 rounded-lg text-[#B54B27] hover:bg-[#B54B27]/15 inline-flex items-center justify-center cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Toggle School Apps */}
              <div>
                <p className="text-xs font-semibold mb-2">Toggle School Apps</p>
                <div className="flex flex-wrap gap-1.5">
                  {ALL_DOCK_APPS.map((app) => {
                    const enabled = prefs.enabledApps.includes(app.id);
                    return (
                      <button
                        key={app.id}
                        type="button"
                        onClick={() => onToggleApp(app.id)}
                        className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                          enabled ? 'text-[#F9FAF7]' : pillInactive
                        }`}
                        style={enabled ? { backgroundColor: prefs.primaryColor } : undefined}
                      >
                        {app.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Add Custom Shortcut (auto-pulls site favicon or lets student upload a custom icon image) */}
              <div>
                <p className="text-xs font-semibold mb-1">Add Custom Shortcut</p>
                <p className={`text-[11px] mb-2 ${isDark ? 'text-[#9DB3A6]' : 'text-[#4D5B53]'}`}>
                  Automatically pulls the site&apos;s favicon, or upload your own icon image.
                </p>
                <input
                  ref={existingIconInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    handleExistingShortcutIcon(e.target.files?.[0]);
                    e.target.value = '';
                  }}
                />
                <form onSubmit={handleAddCustom} className="space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={shortcutLabel}
                      onChange={(e) => setShortcutLabel(e.target.value)}
                      placeholder="Name (e.g. Desmos)"
                      maxLength={24}
                      className={inputBase}
                    />
                    <input
                      type="text"
                      value={shortcutUrl}
                      onChange={(e) => setShortcutUrl(e.target.value)}
                      placeholder="desmos.com"
                      className={inputBase}
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      ref={newIconInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        handleNewShortcutIcon(e.target.files?.[0]);
                        e.target.value = '';
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => newIconInputRef.current?.click()}
                      className={`inline-flex items-center gap-1.5 rounded-xl py-2 px-3 text-xs font-medium transition-colors cursor-pointer shrink-0 ${pillInactive}`}
                    >
                      {shortcutIconDataUrl ? (
                        <img
                          src={shortcutIconDataUrl}
                          alt=""
                          className="h-4 w-4 rounded object-contain"
                        />
                      ) : (
                        <ImagePlus className="h-3.5 w-3.5" />
                      )}
                      {shortcutIconDataUrl ? 'Change Icon' : 'Upload Icon'}
                    </button>
                    <button
                      type="submit"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl py-2 px-3 text-xs font-semibold text-[#F9FAF7] transition-opacity hover:opacity-90 cursor-pointer"
                      style={{ backgroundColor: prefs.primaryColor }}
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add to Dock
                    </button>
                  </div>
                </form>
              </div>

              {/* Hero Widgets Toggle */}
              <div>
                <p className="text-xs font-semibold mb-2">Hero Elements</p>
                <div className="space-y-1.5">
                  {[
                    { key: 'showSearchBar' as const, label: 'Search Bar' },
                    { key: 'showNextClass' as const, label: 'Next Class Line' },
                  ].map((row) => {
                    const checked = prefs[row.key];
                    return (
                      <button
                        key={row.key}
                        type="button"
                        onClick={() => onUpdate({ [row.key]: !checked })}
                        className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${pillInactive}`}
                      >
                        <span>{row.label}</span>
                        <span
                          className={`h-5 w-9 rounded-full p-0.5 transition-colors inline-flex items-center ${
                            checked ? 'justify-end' : 'justify-start bg-black/20'
                          }`}
                          style={checked ? { backgroundColor: prefs.primaryColor } : undefined}
                        >
                          <span className="h-4 w-4 rounded-full bg-white shadow-sm" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: SECTIONS (Timetable, What's On Today, Showcase Order & Options) */}
          {tab === 'sections' && (
            <div className="space-y-5">
              {onStartArrange && (
                <button
                  type="button"
                  onClick={() => {
                    onStartArrange();
                    onClose();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-2xl py-2.5 px-4 text-xs font-semibold text-[#F9FAF7] transition-opacity hover:opacity-90 cursor-pointer"
                  style={{ backgroundColor: prefs.primaryColor }}
                >
                  <GripHorizontal className="h-4 w-4" />
                  {arrangeMode ? 'Finish Rearranging Page' : 'Rearrange Sections & Icons on Screen'}
                </button>
              )}

              {/* Reorder & Toggle Below-the-Fold Sections */}
              <div>
                <p className="text-xs font-semibold mb-2">Section Order &amp; Visibility</p>
                <div className="space-y-2">
                  {prefs.sectionOrder.map((secId, idx) => {
                    const visibleKey =
                      secId === 'timetable'
                        ? 'showTimetable'
                        : secId === 'showcase'
                          ? 'showShowcase'
                          : secId === 'whatsOn'
                            ? 'showWhatsOn'
                            : secId === 'explorePages'
                              ? 'showExplorePages'
                              : 'showUtilities';
                    const isVisible = prefs[visibleKey];
                    return (
                      <div
                        key={secId}
                        className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs ${
                          isDark ? 'bg-white/6' : 'bg-[#F1F3EE]'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <div className="flex items-center gap-0.5 shrink-0">
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() => onMoveSection(secId, -1)}
                              aria-label={`Move ${SECTION_LABELS[secId]} up`}
                              className="h-6 w-6 rounded-lg bg-black/10 hover:bg-black/20 disabled:opacity-25 inline-flex items-center justify-center cursor-pointer"
                            >
                              <ChevronUp className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={idx === prefs.sectionOrder.length - 1}
                              onClick={() => onMoveSection(secId, 1)}
                              aria-label={`Move ${SECTION_LABELS[secId]} down`}
                              className="h-6 w-6 rounded-lg bg-black/10 hover:bg-black/20 disabled:opacity-25 inline-flex items-center justify-center cursor-pointer"
                            >
                              <ChevronDown className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <span className={`font-medium truncate ${isVisible ? '' : 'opacity-45'}`}>
                            {SECTION_LABELS[secId]}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => onUpdate({ [visibleKey]: !isVisible })}
                          aria-label={`Toggle ${SECTION_LABELS[secId]}`}
                          className={`h-5 w-9 rounded-full p-0.5 transition-colors inline-flex items-center shrink-0 cursor-pointer ${
                            isVisible ? 'justify-end' : 'justify-start bg-black/20'
                          }`}
                          style={isVisible ? { backgroundColor: prefs.primaryColor } : undefined}
                        >
                          <span className="h-4 w-4 rounded-full bg-white shadow-sm" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Widget-Specific Options */}
              <div className="space-y-4">
                <p className="text-xs font-semibold">Widget Options</p>

                {/* Timetable default view */}
                <div>
                  <p className={`text-[11px] font-medium mb-1.5 ${isDark ? 'text-[#9DB3A6]' : 'text-[#4D5B53]'}`}>
                    Timetable Default View
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {(['week', 'today'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => onUpdate({ timetableDefaultView: mode })}
                        className={`rounded-xl py-2 text-xs font-semibold capitalize transition-colors cursor-pointer ${
                          prefs.timetableDefaultView === mode ? 'text-[#F9FAF7]' : pillInactive
                        }`}
                        style={
                          prefs.timetableDefaultView === mode
                            ? { backgroundColor: prefs.primaryColor }
                            : undefined
                        }
                      >
                        {mode === 'week' ? 'Week View' : 'Today View'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* What's On Today upcoming count */}
                <div>
                  <p className={`text-[11px] font-medium mb-1.5 ${isDark ? 'text-[#9DB3A6]' : 'text-[#4D5B53]'}`}>
                    What&apos;s On Today Upcoming Events
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {([3, 5, 8] as const).map((cnt) => (
                      <button
                        key={cnt}
                        type="button"
                        onClick={() => onUpdate({ whatsOnCount: cnt })}
                        className={`rounded-xl py-2 text-xs font-semibold transition-colors cursor-pointer ${
                          prefs.whatsOnCount === cnt ? 'text-[#F9FAF7]' : pillInactive
                        }`}
                        style={
                          prefs.whatsOnCount === cnt
                            ? { backgroundColor: prefs.primaryColor }
                            : undefined
                        }
                      >
                        {cnt} events
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pair Showcase & Today side-by-side + Showcase auto-rotate */}
                <div className="space-y-2">
                  {[
                    {
                      key: 'pairShowcaseAndToday' as const,
                      label: 'Place Showcase & Today Side-by-Side',
                    },
                    {
                      key: 'showcaseAutoRotate' as const,
                      label: 'Auto-Rotate Student Showcase',
                    },
                  ].map((opt) => {
                    const checked = prefs[opt.key];
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => onUpdate({ [opt.key]: !checked })}
                        className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-medium transition-colors cursor-pointer ${pillInactive}`}
                      >
                        <span>{opt.label}</span>
                        <span
                          className={`h-5 w-9 rounded-full p-0.5 transition-colors inline-flex items-center ${
                            checked ? 'justify-end' : 'justify-start bg-black/20'
                          }`}
                          style={checked ? { backgroundColor: prefs.primaryColor } : undefined}
                        >
                          <span className="h-4 w-4 rounded-full bg-white shadow-sm" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Reset Footer */}
        <div className="pt-6 mt-6">
          <button
            type="button"
            onClick={onReset}
            className={`w-full inline-flex items-center justify-center gap-2 rounded-full py-2.5 px-4 text-xs font-semibold transition-colors cursor-pointer ${pillInactive}`}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset to Defaults
          </button>
        </div>
      </aside>
    </div>
  );
}
