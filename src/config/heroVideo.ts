/**
 * Homepage Hero Aerial Drone Video Configuration
 *
 * FUTURE DRONE FOOTAGE REPLACEMENT GUIDE:
 * 1. Save the final H.264 MP4 file to:
 *      public/assets/videos/wsc-drone-hero.mp4
 * 2. Update `src` below to '/assets/videos/wsc-drone-hero.mp4'
 *    and `mimeType` to 'video/mp4'.
 * 3. Set `isPlaceholder` to `false`.
 *
 * Setting `isPlaceholder: false` automatically removes both the prominent
 * "PLACEHOLDER VIDEO" watermark and the temporary notice while keeping
 * the rest of the hero layout unchanged.
 */

import { assetUrl } from './media';

export interface HeroVideoConfig {
  src: string;
  mimeType: 'video/mp4' | 'video/webm';
  posterSrc: string;
  isPlaceholder: boolean;
  showWatermark: boolean;
  watermarkText: string;
  temporaryLabel: string;
  replacementAssetPath: string;
}

export const HERO_VIDEO_CONFIG: HeroVideoConfig = {
  src: assetUrl('assets/videos/wsc-drone-hero.webm'),
  mimeType: 'video/webm',
  posterSrc: 'https://westernsprings.school.nz/wp-content/uploads/2020/04/campus-1.jpg',
  isPlaceholder: true,
  showWatermark: false,
  watermarkText: '',
  temporaryLabel: '',
  replacementAssetPath: '/assets/videos/wsc-drone-hero.mp4',
};
