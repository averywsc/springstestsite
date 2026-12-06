import { useEffect, useRef, useState } from 'react';

interface ColorPickerControlProps {
  label: string;
  value: string; // #RRGGBB
  onChange: (hex: string) => void;
  isDark: boolean;
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.padEnd(6, '0').slice(0, 6);
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return [10, 110, 59];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function rgbToHex(r: number, g: number, b: number): string {
  return (
    '#' +
    [r, g, b]
      .map((v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
  );
}

function rgbToHsv(r: number, g: number, b: number): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  let h = 0;
  if (d !== 0) {
    if (max === rn) h = ((gn - bn) / d) % 6;
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  const s = max === 0 ? 0 : d / max;
  return [h, s, max];
}

function hsvToRgb(h: number, s: number, v: number): [number, number, number] {
  const c = v * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = v - c;
  let rp = 0;
  let gp = 0;
  let bp = 0;
  if (h < 60) [rp, gp, bp] = [c, x, 0];
  else if (h < 120) [rp, gp, bp] = [x, c, 0];
  else if (h < 180) [rp, gp, bp] = [0, c, x];
  else if (h < 240) [rp, gp, bp] = [0, x, c];
  else if (h < 300) [rp, gp, bp] = [x, 0, c];
  else [rp, gp, bp] = [c, 0, x];
  return [Math.round((rp + m) * 255), Math.round((gp + m) * 255), Math.round((bp + m) * 255)];
}

/**
 * Compact interactive RGB Colour Wheel + Brightness Slider + #HEX + R/G/B inputs.
 */
export function ColorPickerControl({ label, value, onChange, isDark }: ColorPickerControlProps) {
  const [expanded, setExpanded] = useState(false);
  const [hexDraft, setHexDraft] = useState(value.toUpperCase());
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const draggingRef = useRef(false);

  const [r, g, b] = hexToRgb(value);
  const [h, s, v] = rgbToHsv(r, g, b);

  useEffect(() => {
    setHexDraft(value.toUpperCase());
  }, [value]);

  // Draw the smooth RGB colour wheel at current brightness `v`
  useEffect(() => {
    if (!expanded) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = canvas.width;
    const radius = size / 2;
    const imgData = ctx.createImageData(size, size);
    const data = imgData.data;

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const dx = x - radius;
        const dy = y - radius;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const idx = (y * size + x) * 4;
        if (dist <= radius) {
          let angle = (Math.atan2(dy, dx) * 180) / Math.PI;
          if (angle < 0) angle += 360;
          const sat = dist / radius;
          const [cr, cg, cb] = hsvToRgb(angle, sat, Math.max(0.15, v));
          data[idx] = cr;
          data[idx + 1] = cg;
          data[idx + 2] = cb;
          // Smooth anti-aliased outer edge
          data[idx + 3] = dist > radius - 1 ? Math.round((radius - dist) * 255) : 255;
        } else {
          data[idx + 3] = 0;
        }
      }
    }
    ctx.putImageData(imgData, 0, 0);
  }, [expanded, v]);

  const pickFromPointer = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = clientX - cx;
    const dy = clientY - cy;
    const radius = rect.width / 2;
    const dist = Math.min(radius, Math.sqrt(dx * dx + dy * dy));
    let angle = (Math.atan2(dy, dx) * 180) / Math.PI;
    if (angle < 0) angle += 360;
    const sat = dist / radius;
    const [nr, ng, nb] = hsvToRgb(angle, sat, Math.max(0.15, v));
    onChange(rgbToHex(nr, ng, nb));
  };

  // Marker position on the wheel
  const wheelSize = 132;
  const rad = (h * Math.PI) / 180;
  const markerX = wheelSize / 2 + Math.cos(rad) * s * (wheelSize / 2 - 4);
  const markerY = wheelSize / 2 + Math.sin(rad) * s * (wheelSize / 2 - 4);

  const inputClass = `rounded-lg px-2 py-1.5 text-xs font-mono focus:outline-none ${
    isDark
      ? 'bg-white/10 text-[#ECF3EE] focus:ring-1 focus:ring-white/35'
      : 'bg-[#F9FAF7] text-[#0B261A] shadow-[0_0_0_1px_rgba(11,38,26,0.1)] focus:ring-1 focus:ring-[#0A6E3B]'
  }`;

  return (
    <div
      className={`rounded-2xl p-3 ${
        isDark ? 'bg-white/6' : 'bg-[#F1F3EE]'
      }`}
    >
      {/* Compact Header Row */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          className="flex items-center gap-2.5 text-left cursor-pointer flex-1 min-w-0"
        >
          <span
            className="h-7 w-7 rounded-xl shrink-0 shadow-[0_0_0_1px_rgba(0,0,0,0.12)]"
            style={{ backgroundColor: value }}
          />
          <div className="min-w-0">
            <span className="block text-xs font-semibold leading-tight">{label}</span>
            <span className={`block text-[11px] font-mono ${isDark ? 'text-[#9DB3A6]' : 'text-[#4D5B53]'}`}>
              {value.toUpperCase()}
            </span>
          </div>
        </button>

        <div className="flex items-center gap-1.5 shrink-0">
          <input
            type="color"
            value={value}
            onChange={(e) => onChange(e.target.value.toUpperCase())}
            aria-label={`System colour picker for ${label}`}
            className="h-7 w-7 rounded-lg overflow-hidden cursor-pointer border-0 bg-transparent p-0"
          />
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
              isDark
                ? 'bg-white/10 hover:bg-white/16 text-[#D4E3D8]'
                : 'bg-[#E6EDE8] hover:bg-[#DCE7DF] text-[#0B261A]'
            }`}
          >
            {expanded ? 'Done' : 'Wheel'}
          </button>
        </div>
      </div>

      {/* Expandable Interactive RGB Wheel + Brightness + HEX + R/G/B */}
      {expanded && (
        <div className="mt-3.5 pt-3 space-y-3">
          <div className="flex items-center gap-4">
            {/* Circular RGB Colour Wheel */}
            <div
              className="relative shrink-0 select-none touch-none"
              style={{ width: wheelSize, height: wheelSize }}
              onPointerDown={(e) => {
                draggingRef.current = true;
                (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
                pickFromPointer(e.clientX, e.clientY);
              }}
              onPointerMove={(e) => {
                if (draggingRef.current) pickFromPointer(e.clientX, e.clientY);
              }}
              onPointerUp={() => {
                draggingRef.current = false;
              }}
            >
              <canvas
                ref={canvasRef}
                width={wheelSize}
                height={wheelSize}
                className="rounded-full cursor-crosshair block"
              />
              <span
                className="pointer-events-none absolute h-4 w-4 -ml-2 -mt-2 rounded-full border-2 border-white shadow-[0_0_4px_rgba(0,0,0,0.65)]"
                style={{ left: markerX, top: markerY, backgroundColor: value }}
              />
            </div>

            {/* HEX + Brightness */}
            <div className="flex-1 min-w-0 space-y-2.5">
              <div>
                <label className={`block text-[10px] font-semibold uppercase tracking-wider mb-1 ${isDark ? 'text-[#9DB3A6]' : 'text-[#4D5B53]'}`}>
                  Hex Code
                </label>
                <input
                  type="text"
                  value={hexDraft}
                  maxLength={7}
                  onChange={(e) => {
                    const next = e.target.value;
                    setHexDraft(next);
                    if (/^#[0-9a-fA-F]{6}$/.test(next)) {
                      onChange(next.toUpperCase());
                    }
                  }}
                  onBlur={() => {
                    if (/^#?[0-9a-fA-F]{6}$/.test(hexDraft)) {
                      const norm = (hexDraft.startsWith('#') ? hexDraft : `#${hexDraft}`).toUpperCase();
                      onChange(norm);
                      setHexDraft(norm);
                    } else {
                      setHexDraft(value.toUpperCase());
                    }
                  }}
                  placeholder="#0A6E3B"
                  className={`w-full ${inputClass}`}
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className={`text-[10px] font-semibold uppercase tracking-wider ${isDark ? 'text-[#9DB3A6]' : 'text-[#4D5B53]'}`}>
                    Brightness
                  </label>
                  <span className="text-[10px] font-mono opacity-75">{Math.round(v * 100)}%</span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={100}
                  value={Math.round(v * 100)}
                  onChange={(e) => {
                    const nextV = Number(e.target.value) / 100;
                    const [nr, ng, nb] = hsvToRgb(h, s, nextV);
                    onChange(rgbToHex(nr, ng, nb));
                  }}
                  className="w-full accent-[#0A6E3B] cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Direct R / G / B Inputs */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { ch: 'R', val: r, set: (n: number) => onChange(rgbToHex(n, g, b)) },
              { ch: 'G', val: g, set: (n: number) => onChange(rgbToHex(r, n, b)) },
              { ch: 'B', val: b, set: (n: number) => onChange(rgbToHex(r, g, n)) },
            ].map((item) => (
              <div key={item.ch}>
                <label className={`block text-[10px] font-semibold mb-1 ${isDark ? 'text-[#9DB3A6]' : 'text-[#4D5B53]'}`}>
                  {item.ch}
                </label>
                <input
                  type="number"
                  min={0}
                  max={255}
                  value={item.val}
                  onChange={(e) => item.set(clamp(Number(e.target.value) || 0, 0, 255))}
                  className={`w-full ${inputClass}`}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
