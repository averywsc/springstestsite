/**
 * Crisp Vector Western Springs College Crest & Wordmark Lockup.
 * Faithful to the iconic 3-wave Tuna (eel) emblem in emerald, kōwhai gold,
 * and adaptive radiant-white (over hero video) or deep ink (over light navbar).
 * Scales to infinite vector sharpness from giant hero centerpiece down to navbar corner!
 */

interface WscLogoMarkProps {
  /** 'hero' renders radiant white tuna/wordmark + bright emerald & gold waves; 'dark' renders classic ink + WSC emerald + gold */
  variant?: 'hero' | 'dark';
  className?: string;
}

export function WscLogoMark({ variant = 'dark', className = '' }: WscLogoMarkProps) {
  const isHero = variant === 'hero';
  const bodyColor = isHero ? '#FFFFFF' : '#141B17';
  const eyeColor = isHero ? '#06291D' : '#FFFFFF';
  const greenWave = isHero ? '#1ED777' : '#009345';
  const goldWave = isHero ? '#FFD84D' : '#F4C400';
  const wordColor = isHero ? '#FFFFFF' : '#008A45';

  return (
    <div
      className={`inline-flex items-center gap-[5%] select-none ${className}`}
      style={{ aspectRatio: '2.65 / 1' }}
    >
      {/* Razor-Sharp Vector Tuna Wave Emblem */}
      <svg
        viewBox="0 0 210 132"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-[88%] w-auto shrink-0"
        aria-hidden="true"
      >
        {/* Top Emerald Ribbon */}
        <path
          d="M104 42 C128 24, 152 6, 184 12 C192 14, 198 18, 204 20 C186 24, 174 16, 158 24 C140 33, 124 46, 108 50 Z"
          fill={greenWave}
        />
        {/* Top Tail Tip */}
        <path
          d="M174 16 C185 16, 194 21, 204 20 C197 29, 184 30, 170 23 Z"
          fill={bodyColor}
        />

        {/* Middle Kōwhai Gold Ribbon */}
        <path
          d="M108 69 C132 53, 156 35, 188 42 C196 44, 202 48, 208 50 C190 54, 178 46, 162 54 C144 63, 128 76, 112 80 Z"
          fill={goldWave}
        />
        {/* Middle Tail Tip */}
        <path
          d="M178 46 C189 46, 198 51, 208 50 C200 59, 187 60, 174 53 Z"
          fill={bodyColor}
        />

        {/* Bottom Emerald Ribbon */}
        <path
          d="M104 96 C128 80, 152 64, 184 71 C192 73, 198 77, 204 79 C186 83, 174 75, 158 83 C140 92, 124 105, 108 109 Z"
          fill={greenWave}
        />
        {/* Bottom Tail Tip */}
        <path
          d="M174 75 C185 75, 194 80, 204 79 C196 88, 183 89, 170 82 Z"
          fill={bodyColor}
        />

        {/* Iconic Flowing Triple Tuna / Wave Silhouette */}
        <path
          d="M8 22 C34 4, 68 6, 98 34 C110 45, 124 52, 138 52 C116 61, 96 58, 76 42 C54 24, 30 18, 8 22 Z"
          fill={bodyColor}
        />
        <path
          d="M22 46 C44 33, 72 39, 98 62 C110 73, 124 80, 138 79 C116 88, 94 86, 74 70 C54 54, 38 50, 22 49 C16 49, 16 47, 22 46 Z"
          fill={bodyColor}
        />
        <path
          d="M12 78 C38 61, 68 67, 96 91 C108 101, 122 108, 136 107 C114 117, 90 116, 68 98 C48 82, 28 76, 12 78 Z"
          fill={bodyColor}
        />

        {/* Tuna Eye */}
        <circle cx="34" cy="45" r="3.4" fill={eyeColor} />
      </svg>

      {/* Stacked Bold Geometric Wordmark */}
      <div
        className="flex flex-col justify-center font-display font-extrabold uppercase leading-[0.94] tracking-[0.02em] text-left"
        style={{ color: wordColor }}
      >
        <span className="text-[1em]">WESTERN</span>
        <span className="text-[1em]">SPRINGS</span>
        <span className="text-[1em]">COLLEGE</span>
      </div>
    </div>
  );
}
