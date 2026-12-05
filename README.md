# Western Springs College – Ngā Puna o Waiōrea | Website Reconstruction

A complete reconstruction and architectural editorial redesign of the official Western Springs College website (`https://westernsprings.school.nz/`), built with React, TypeScript, Vite, React Router, and Tailwind CSS.

## Running Locally

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```

## Replacing the Temporary Aerial Drone Hero Video

The homepage hero video is fully decoupled in two files:
- Component: `src/components/HeroVideo.tsx`
- Configuration: `src/config/heroVideo.ts`

Currently, `public/assets/videos/wsc-drone-hero.webm` contains temporary Public Domain aerial greenery footage overlaid with an unmistakable **PLACEHOLDER VIDEO** watermark and **TEMPORARY FOOTAGE · REPLACE WITH WSC DRONE VIDEO** notice.

When official Western Springs College aerial drone footage is ready:

1. Place the final H.264 MP4 video at:
   ```
   public/assets/videos/wsc-drone-hero.mp4
   ```
2. Open `src/config/heroVideo.ts` and update 3 fields:
   ```ts
   src: '/assets/videos/wsc-drone-hero.mp4',
   mimeType: 'video/mp4',
   isPlaceholder: false,
   ```
3. Setting `isPlaceholder: false` automatically removes both the large `PLACEHOLDER VIDEO` watermark and the temporary notice label without touching `HeroVideo.tsx` or `HomePage.tsx`.

## Media & Photography Provenance

- All campus, architecture, faculty, arts, sport, library, and student life photographs are authentic photographs sourced directly from `https://westernsprings.school.nz/wp-content/uploads/`.
- Still to be sourced/commissioned:
  1. Official aerial drone footage of Western Springs College campus (`/assets/videos/wsc-drone-hero.mp4`).
  2. Additional high-resolution architectural interior photography of the Ken Havill Centre for Learning central atrium and specialist science/technology labs (optional future enhancement).
