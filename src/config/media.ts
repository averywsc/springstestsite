/**
 * Curated Authentic Western Springs College Photography Catalog
 * All URLs verified directly from westernsprings.school.nz/wp-content/uploads/.
 */

export const assetUrl = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const WSC_MEDIA = {
  logo: assetUrl('assets/wsc-logo.png'),
  crestHero: assetUrl('assets/wsc-crest-hero.png'),
  logoWscStacked: assetUrl('assets/logo-wsc-gateway.png'),
  logoWaiorea: assetUrl('assets/logo-waiorea-gateway.png'),
  gatewayHongiBg: assetUrl('assets/gateway-hongi.jpg'),
  studentHeroBanner: assetUrl('assets/student-hero-banner.jpg'),
  gatewayHome: 'https://westernsprings.school.nz/wp-content/uploads/2017/11/home.jpg',
  favicon: 'https://westernsprings.school.nz/wp-content/uploads/2022/03/cropped-wsc-192x192.png',

  // Authentic Western Springs College Campus & Architecture Photography
  campusMain: 'https://westernsprings.school.nz/wp-content/uploads/2020/04/campus-1.jpg',
  campusExterior2: 'https://westernsprings.school.nz/wp-content/uploads/2020/04/campus3.jpg',
  campusExterior3: 'https://westernsprings.school.nz/wp-content/uploads/2020/04/campus_5-1.jpg',
  campusOurSchool: 'https://westernsprings.school.nz/wp-content/uploads/2020/10/WSC_ourschool.jpg',
  campusFull: 'https://westernsprings.school.nz/wp-content/uploads/2020/10/fullschool.jpg',
  campusBanner: 'https://westernsprings.school.nz/wp-content/uploads/2020/10/banner_new_3.jpg',
  campusLibrary: 'https://westernsprings.school.nz/wp-content/uploads/2020/04/library.jpg',
  campusGym: 'https://westernsprings.school.nz/wp-content/uploads/2020/04/GYM.jpg',
  campusMusic: 'https://westernsprings.school.nz/wp-content/uploads/2020/10/Music.jpg',
  campusDrama: 'https://westernsprings.school.nz/wp-content/uploads/2017/09/drama.jpg',
  campusCanteen: 'https://westernsprings.school.nz/wp-content/uploads/2020/08/canteen-4.jpg',
  campusMap2026: 'https://westernsprings.school.nz/wp-content/uploads/2026/02/2026-CAMPUS-MAP.png',

  // Values & Identity Photography
  valueFairness: 'https://westernsprings.school.nz/wp-content/uploads/2017/11/fairness.jpg',
  valueDiversity: 'https://westernsprings.school.nz/wp-content/uploads/2020/10/diversity.jpg',
  valueCreativity: 'https://westernsprings.school.nz/wp-content/uploads/2017/11/creativity.jpg',
  valueSustainability: 'https://westernsprings.school.nz/wp-content/uploads/2017/08/sust_new.jpg',

  // Leadership & Student Support
  principalIvan: 'https://westernsprings.school.nz/wp-content/uploads/2017/09/ivan.jpg',
  counsellorsTeam:
    'https://westernsprings.school.nz/wp-content/uploads/2026/04/WSCW-Counsellors-Rochelle-Leisa-Sue-Alex-and-Kat-Katrina-Johnson-e1776645488330-copy.jpg',

  // Student Life, Performing Arts, Visual Arts, Sports, International & Library
  enrolmentHero: 'https://westernsprings.school.nz/wp-content/uploads/2020/07/enrolment.jpg',
  lifeAtSprings: 'https://westernsprings.school.nz/wp-content/uploads/2020/10/LIFE.jpg',
  danceShowcase:
    'https://westernsprings.school.nz/wp-content/uploads/2024/12/1-Dance-WSCW-Dance-Showcase-use-as-banner_-Chloe-Davison.jpg',
  danceWhakamana:
    'https://westernsprings.school.nz/wp-content/uploads/2024/12/7-Dance-Whakamana-workshop-with-Tiaki-Kerei-Chloe-Davison-scaled.jpg',
  visualArtExhibition:
    'https://westernsprings.school.nz/wp-content/uploads/2026/10/Senior-Art-Exhibition-2026.jpg',
  musicMonth: 'https://westernsprings.school.nz/wp-content/uploads/2024/05/Music-Month-scaled.jpeg',
  musicCareersExpo:
    'https://westernsprings.school.nz/wp-content/uploads/2026/05/We-love-the-Music-Careers-Expo-Victoria-Chellew.jpg',
  libraryWeek: 'https://westernsprings.school.nz/wp-content/uploads/2026/09/library-Week-Andrew-Raba.jpg',
  waioreaDiv1: 'https://westernsprings.school.nz/wp-content/uploads/2026/04/Waiorea-Div-1-1st-Place-2.jpg',
  sportsAwards:
    'https://westernsprings.school.nz/wp-content/uploads/2025/11/Rehutai-College-Sports-awards-2-scaled.jpg',
  surfFestival:
    'https://westernsprings.school.nz/wp-content/uploads/2024/03/NZ-Schools-Surf-festival-Peter-Kerr.png',
  volcanoHikoi: 'https://westernsprings.school.nz/wp-content/uploads/2026/11/Volcano-hikoi-scaled.jpg',
  internationalAuckland: 'https://westernsprings.school.nz/wp-content/uploads/2017/10/auckland.jpg',
  internationalMusic:
    'https://westernsprings.school.nz/wp-content/uploads/2022/12/International-Special-Programme-Music-class-International-Support-Western-Springs-College-scaled.jpg',
  rebuildPlans1:
    'https://westernsprings.school.nz/wp-content/uploads/2017/08/story081_2016_rebuild_plans_revealed_stuff_wsc1-n8FzT1.jpg',
  rebuildPlans2:
    'https://westernsprings.school.nz/wp-content/uploads/2017/08/story081_2016_rebuild_plans_revealed_stuff_wsc4-n2vna2.jpg',
} as const;
