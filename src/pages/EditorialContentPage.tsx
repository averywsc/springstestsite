import { Link } from 'react-router-dom';
import { ArrowUpRight, Download, FileText, Info } from 'lucide-react';
import pagesContent from '../data/pagesContent.json';
import { PageHeader, type BreadcrumbItem } from '../components/PageHeader';
import { StructuredContent } from '../components/StructuredContent';
import { StaggerGrid, StaggerItem } from '../components/Motion';
import { WSC_MEDIA } from '../config/media';
import { EXTERNAL_SERVICES } from '../config/navigation';

export interface PageMetaConfig {
  slug: string;
  eyebrow: string;
  titleOverride?: string;
  subtitle?: string;
  breadcrumbs: BreadcrumbItem[];
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  gallery?: Array<{ src: string; caption: string }>;
  sidebarTitle: string;
  sidebarLinks: Array<{ label: string; to?: string; href?: string; external?: boolean }>;
  cta?: { label: string; to?: string; href?: string; external?: boolean };
  emptyNotice?: string;
}

export const EDITORIAL_PAGES: Record<string, PageMetaConfig> = {
  'principal-welcome': {
    slug: 'principal-welcome',
    eyebrow: 'Leadership',
    subtitle: 'A personal welcome from Principal Ivan Davis to students, whānau, and prospective families.',
    breadcrumbs: [{ label: 'About', to: '/about/our-story' }, { label: "Principal's Welcome" }],
    image: WSC_MEDIA.principalIvan,
    imageAlt: 'Ivan Davis, Principal of Western Springs College',
    imageCaption: 'Ivan Davis, Principal of Western Springs College',
    sidebarTitle: 'About Western Springs',
    sidebarLinks: [
      { label: "Principal's Welcome", to: '/about/principals-welcome' },
      { label: 'Our Story', to: '/about/our-story' },
      { label: 'Values', to: '/about/values' },
      { label: 'Our People', to: '/about/our-people' },
      { label: 'Our Campus', to: '/about/our-campus' },
      { label: 'ERO Reports', to: '/about/ero-reports' },
      { label: 'School Board', to: '/governance/school-board' },
    ],
  },
  'our-story': {
    slug: 'our-story',
    eyebrow: 'Heritage and Identity',
    subtitle: 'From our founding in 1964 to our contemporary waka hourua campus alongside Ngā Puna o Waiōrea.',
    breadcrumbs: [{ label: 'About', to: '/about/our-story' }, { label: 'Our Story' }],
    image: WSC_MEDIA.campusBanner,
    imageAlt: 'Western Springs College campus panorama',
    imageCaption: 'Western Springs College and Ngā Puna o Waiōrea, Auckland',
    sidebarTitle: 'About Western Springs',
    sidebarLinks: [
      { label: "Principal's Welcome", to: '/about/principals-welcome' },
      { label: 'Our Story', to: '/about/our-story' },
      { label: 'Values', to: '/about/values' },
      { label: 'Our People', to: '/about/our-people' },
      { label: 'Our Campus', to: '/about/our-campus' },
      { label: 'Campus Rebuild Archive', to: '/about/rebuild-news' },
      { label: '$79M Rebuild Plans', to: '/about/rebuild-plans' },
    ],
  },
  values: {
    slug: 'values',
    eyebrow: 'Whāia te Mātauranga',
    subtitle: 'Fairness (Tautikatanga), Diversity (Ngā Rerekētanga), Creativity (Auahatanga), and Sustainability (Toitūtanga).',
    breadcrumbs: [{ label: 'About', to: '/about/our-story' }, { label: 'Values' }],
    image: WSC_MEDIA.valueDiversity,
    imageAlt: 'Western Springs College values and student diversity',
    imageCaption: 'Whāia te Mātauranga, Seek Knowledge',
    sidebarTitle: 'Identity & Governance',
    sidebarLinks: [
      { label: 'Values', to: '/about/values' },
      { label: 'Mission Statement & Charter', to: '/governance/mission-statement' },
      { label: 'Strategic Plan', to: '/governance/strategic-plan' },
      { label: 'Teaching & Learning Philosophy', to: '/learning/philosophy' },
      { label: 'Our Policies', to: '/policies' },
    ],
  },
  facilities: {
    slug: 'facilities',
    eyebrow: 'Architecture and Spaces',
    titleOverride: 'Our Campus & Facilities',
    subtitle: "80% of Western Springs College's buildings were rebuilt in New Zealand's largest secondary school redevelopment, uniting modern learning suites, TAPAC theatre, library, music rooms, and gymnasium.",
    breadcrumbs: [{ label: 'About', to: '/about/our-story' }, { label: 'Our Campus' }],
    image: WSC_MEDIA.campusMain,
    imageAlt: 'Western Springs College rebuilt campus architecture',
    imageCaption: 'Ken Havill Centre for Learning and Western Springs Campus',
    gallery: [
      { src: WSC_MEDIA.campusExterior2, caption: 'Architectural courtyard and learning spaces' },
      { src: WSC_MEDIA.campusLibrary, caption: 'Western Springs College Library' },
      { src: WSC_MEDIA.campusGym, caption: 'School Gymnasium and Sports Facilities' },
      { src: WSC_MEDIA.campusMusic, caption: 'Music Department and Rehearsal Studios' },
    ],
    sidebarTitle: 'Campus & Architecture',
    sidebarLinks: [
      { label: 'Our Campus', to: '/about/our-campus' },
      { label: '2026 Campus Maps & Floor Plans', to: '/student-life/campus-maps' },
      { label: 'Campus Rebuild News', to: '/about/rebuild-news' },
      { label: '$79M Rebuild Plans', to: '/about/rebuild-plans' },
      { label: 'Library', to: '/learning/library' },
      { label: 'The Arts & TAPAC', to: '/student-life/arts' },
    ],
    cta: { label: 'View 2026 Campus Maps', to: '/student-life/campus-maps' },
  },
  'ero-reports': {
    slug: 'ero-reports',
    eyebrow: 'Quality Review',
    subtitle: 'Official Education Review Office (ERO) reports for Western Springs College and Ngā Puna o Waiōrea.',
    breadcrumbs: [{ label: 'About', to: '/about/our-story' }, { label: 'ERO Reports' }],
    sidebarTitle: 'Governance & Accountability',
    sidebarLinks: [
      { label: 'ERO Reports', to: '/about/ero-reports' },
      { label: 'School Board', to: '/governance/school-board' },
      { label: 'Board Meetings (151 PDFs)', to: '/governance/board-meetings' },
      { label: 'Strategic Plan', to: '/governance/strategic-plan' },
      { label: 'Mission Statement & Charter', to: '/governance/mission-statement' },
      { label: 'Our Policies', to: '/policies' },
    ],
  },
  'our-new-school-news': {
    slug: 'our-new-school-news',
    eyebrow: 'Campus Redevelopment',
    titleOverride: 'Campus Rebuild News',
    subtitle: 'Updates and stories documenting the redevelopment of Western Springs College and Ngā Puna o Waiōrea.',
    breadcrumbs: [{ label: 'About', to: '/about/our-story' }, { label: 'Our Campus', to: '/about/our-campus' }, { label: 'Rebuild News' }],
    image: WSC_MEDIA.campusExterior3,
    imageAlt: 'Western Springs College rebuilt campus buildings',
    sidebarTitle: 'Campus & Rebuild',
    sidebarLinks: [
      { label: 'Our Campus', to: '/about/our-campus' },
      { label: 'Campus Rebuild News', to: '/about/rebuild-news' },
      { label: '$79M Rebuild Plans Revealed', to: '/about/rebuild-plans' },
      { label: '2026 Campus Maps', to: '/student-life/campus-maps' },
    ],
  },
  'aucklands-western-springs-college-79-million-rebuild-plans-revealed': {
    slug: 'aucklands-western-springs-college-79-million-rebuild-plans-revealed',
    eyebrow: 'Architecture Archive',
    subtitle: 'Architectural vision and coverage of the $79 million redevelopment of Western Springs College.',
    breadcrumbs: [{ label: 'About', to: '/about/our-story' }, { label: 'Our Campus', to: '/about/our-campus' }, { label: '$79M Rebuild Plans' }],
    image: WSC_MEDIA.rebuildPlans1,
    imageAlt: 'Western Springs College $79 million architectural rebuild visualisation',
    sidebarTitle: 'Campus & Rebuild',
    sidebarLinks: [
      { label: 'Our Campus', to: '/about/our-campus' },
      { label: 'Campus Rebuild News', to: '/about/rebuild-news' },
      { label: '2026 Campus Maps', to: '/student-life/campus-maps' },
    ],
  },
  charter: {
    slug: 'charter',
    eyebrow: 'School Charter',
    titleOverride: 'Mission Statement & Charter',
    subtitle: 'The foundational mission, vision, and charter commitments guiding Western Springs College and Ngā Puna o Waiōrea.',
    breadcrumbs: [{ label: 'Governance', to: '/governance/school-board' }, { label: 'Mission Statement' }],
    sidebarTitle: 'Co-Governance',
    sidebarLinks: [
      { label: 'School Board', to: '/governance/school-board' },
      { label: 'Board Meetings', to: '/governance/board-meetings' },
      { label: 'Mission Statement & Charter', to: '/governance/mission-statement' },
      { label: 'Strategic Plan', to: '/governance/strategic-plan' },
      { label: 'Annual & Strategic Plan', to: '/governance/annual-and-strategic-plan' },
      { label: 'Our Policies', to: '/policies' },
    ],
  },
  'strategic-plan': {
    slug: 'strategic-plan',
    eyebrow: 'Co-Governance Strategy',
    subtitle: 'Strategic priorities and long term educational direction for Western Springs College and Ngā Puna o Waiōrea.',
    breadcrumbs: [{ label: 'Governance', to: '/governance/school-board' }, { label: 'Strategic Plan' }],
    sidebarTitle: 'Co-Governance',
    sidebarLinks: [
      { label: 'Strategic Plan', to: '/governance/strategic-plan' },
      { label: 'Annual & Strategic Plan', to: '/governance/annual-and-strategic-plan' },
      { label: 'Mission Statement & Charter', to: '/governance/mission-statement' },
      { label: 'School Board', to: '/governance/school-board' },
      { label: 'Board Meetings', to: '/governance/board-meetings' },
    ],
    cta: {
      label: 'Download 2024 to 2025 Strategic Plan PDF',
      href: 'https://westernsprings.school.nz/wp-content/uploads/2024/06/WSCW-Strategic-Plan-2024-2025.pdf',
      external: true,
    },
  },
  'annual-and-strategic-plan': {
    slug: 'annual-and-strategic-plan',
    eyebrow: 'Co-Governance Planning',
    titleOverride: 'Annual & Strategic Plan',
    subtitle: 'Annual targets, implementation priorities, and strategic direction.',
    breadcrumbs: [{ label: 'Governance', to: '/governance/school-board' }, { label: 'Annual & Strategic Plan' }],
    sidebarTitle: 'Co-Governance',
    sidebarLinks: [
      { label: 'Annual & Strategic Plan', to: '/governance/annual-and-strategic-plan' },
      { label: 'Strategic Plan', to: '/governance/strategic-plan' },
      { label: 'School Board', to: '/governance/school-board' },
      { label: 'Board Meetings', to: '/governance/board-meetings' },
    ],
    cta: {
      label: '2026 Annual Implementation Plan PDF',
      href: 'https://westernsprings.school.nz/wp-content/uploads/2026/05/Annual-Implementation-Plan-2026.pdf',
      external: true,
    },
  },
  'our-policies': {
    slug: 'our-policies',
    eyebrow: 'SchoolDocs Policies',
    titleOverride: 'Our Policies',
    subtitle: 'Access all official Western Springs College and Ngā Puna o Waiōrea policies and procedures via SchoolDocs, alongside ratified Board policy documents.',
    breadcrumbs: [{ label: 'Our Policies' }],
    sidebarTitle: 'Policies & Governance',
    sidebarLinks: [
      { label: 'Our Policies', to: '/policies' },
      { label: 'International Procedures & Policies', to: '/international/procedures-and-policies' },
      { label: 'School Board', to: '/governance/school-board' },
      { label: 'Board Meetings', to: '/governance/board-meetings' },
      { label: 'ERO Reports', to: '/about/ero-reports' },
    ],
  },
  enrolment: {
    slug: 'enrolment',
    eyebrow: 'Admissions',
    titleOverride: 'Enrolment Information',
    subtitle: 'Everything prospective students and families need to know about enrolling at Western Springs College, including enrolment zone, donations, BYOD, and online applications.',
    breadcrumbs: [{ label: 'Enrolment' }],
    image: WSC_MEDIA.enrolmentHero,
    imageAlt: 'Students at Western Springs College',
    imageCaption: 'Enrolling at Western Springs College and Ngā Puna o Waiōrea',
    sidebarTitle: 'Enrolment & Admissions',
    sidebarLinks: [
      { label: 'Enrolment Information', to: '/enrolment' },
      { label: 'Online Enrolment Application', href: EXTERNAL_SERVICES.onlineEnrolment, external: true },
      { label: 'WSC Prospectus', to: '/enrolment/prospectus' },
      { label: 'BYOD (Bring Your Own Device)', to: '/enrolment/byod' },
      { label: 'Dress Code', to: '/student-life/life-at-springs#dresscode' },
      { label: 'Stationery Lists', to: '/student-life/life-at-springs#stationery' },
      { label: 'International Enrolment', to: '/international' },
    ],
    cta: { label: 'Apply Online (School.kiwi)', href: EXTERNAL_SERVICES.onlineEnrolment, external: true },
  },
  byod: {
    slug: 'byod',
    eyebrow: 'Digital Learning',
    titleOverride: 'BYOD (Bring Your Own Device)',
    subtitle: 'Device specifications, support options, and guidance for digital learning across Years 9 to 13.',
    breadcrumbs: [{ label: 'Enrolment', to: '/enrolment' }, { label: 'BYOD' }],
    sidebarTitle: 'Getting Started at Springs',
    sidebarLinks: [
      { label: 'BYOD', to: '/enrolment/byod' },
      { label: 'Enrolment Information', to: '/enrolment' },
      { label: 'Key Information for Whānau', to: '/student-life/whanau-information' },
      { label: 'Life at Springs', to: '/student-life/life-at-springs' },
      { label: 'Kindo Payments', to: '/student-life/kindo-payments' },
    ],
  },
  'international-support-contacts': {
    slug: 'international-support-contacts',
    eyebrow: 'International Pastoral Care',
    subtitle: 'Key contacts and 24/7 emergency assistance for international students and homestay families.',
    breadcrumbs: [{ label: 'International', to: '/international' }, { label: 'Support Contacts' }],
    sidebarTitle: 'International Hub',
    sidebarLinks: [
      { label: 'International Enrolment', to: '/international' },
      { label: 'International Student Stories', to: '/international/student-stories' },
      { label: 'Support & Emergency Contacts', to: '/international/support-contacts' },
      { label: 'Procedures & Policies', to: '/international/procedures-and-policies' },
    ],
  },
  'procedures-policies': {
    slug: 'procedures-policies',
    eyebrow: 'International Quality Assurance',
    titleOverride: 'International Procedures & Policies',
    subtitle: 'Code of Practice, quality assurance, refund policies, and pastoral care standards for international learners.',
    breadcrumbs: [{ label: 'International', to: '/international' }, { label: 'Procedures & Policies' }],
    sidebarTitle: 'International Hub',
    sidebarLinks: [
      { label: 'International Enrolment', to: '/international' },
      { label: 'Support Contacts', to: '/international/support-contacts' },
      { label: 'Procedures & Policies', to: '/international/procedures-and-policies' },
      { label: 'School-Wide Policies (SchoolDocs)', to: '/policies' },
    ],
  },
  'learning-philosophy': {
    slug: 'learning-philosophy',
    eyebrow: 'Teaching and Learning',
    titleOverride: 'Teaching & Learning at Springs',
    subtitle: 'Our educational philosophy fosters curiosity, critical thinking, personalised pathways, and pre-university readiness.',
    breadcrumbs: [{ label: 'Teaching & Learning' }],
    image: WSC_MEDIA.campusExterior2,
    imageAlt: 'Western Springs College learning environment',
    sidebarTitle: 'Teaching & Learning',
    sidebarLinks: [
      { label: 'Teaching & Learning Philosophy', to: '/learning/philosophy' },
      { label: 'Learning Support Department', to: '/learning/learning-support' },
      { label: 'Library', to: '/learning/library' },
      { label: 'Academic Results', to: '/learning/results' },
      { label: 'Learner Report Grades', to: '/learning/learner-reports' },
      { label: 'NCEA & Scholarships', to: '/learning/ncea-and-scholarships' },
      { label: 'Senior NCEA Information', to: '/learning/senior-ncea' },
    ],
  },
  'learning-support-department': {
    slug: 'learning-support-department',
    eyebrow: 'Inclusive Education',
    subtitle: 'Supporting diverse learners to thrive academically and personally across all year levels.',
    breadcrumbs: [{ label: 'Teaching & Learning', to: '/learning/philosophy' }, { label: 'Learning Support' }],
    sidebarTitle: 'Support & Learning',
    sidebarLinks: [
      { label: 'Learning Support Department', to: '/learning/learning-support' },
      { label: 'Student Support', to: '/student-life/student-support' },
      { label: 'Guidance & Counselling', to: '/student-life/guidance-and-counselling' },
      { label: 'Teaching & Learning Philosophy', to: '/learning/philosophy' },
    ],
  },
  library: {
    slug: 'library',
    eyebrow: 'Research and Reading',
    titleOverride: 'Western Springs College Library',
    subtitle: 'A welcoming hub for reading, quiet study, digital research, and literary community.',
    breadcrumbs: [{ label: 'Teaching & Learning', to: '/learning/philosophy' }, { label: 'Library' }],
    image: WSC_MEDIA.libraryWeek,
    imageAlt: 'Western Springs College Library',
    imageCaption: 'Library Week at Western Springs College',
    sidebarTitle: 'Academic Resources',
    sidebarLinks: [
      { label: 'Library', to: '/learning/library' },
      { label: 'BYOD', to: '/enrolment/byod' },
      { label: 'Year 9 to 13 Course Books', to: '/learning/senior-ncea' },
      { label: 'Our Campus', to: '/about/our-campus' },
    ],
  },
  results: {
    slug: 'results',
    eyebrow: 'Academic Achievement',
    titleOverride: 'Academic Results',
    subtitle: 'NCEA achievement, University Entrance, and New Zealand Scholarship performance at Western Springs College.',
    breadcrumbs: [{ label: 'Teaching & Learning', to: '/learning/philosophy' }, { label: 'Results' }],
    sidebarTitle: 'Academic Achievement',
    sidebarLinks: [
      { label: 'Academic Results', to: '/learning/results' },
      { label: 'NCEA & Scholarships', to: '/learning/ncea-and-scholarships' },
      { label: 'Senior NCEA Information', to: '/learning/senior-ncea' },
      { label: 'Learner Report Grades', to: '/learning/learner-reports' },
    ],
  },
  'what-the-learner-report-effort-organisation-and-conduct-grades-mean': {
    slug: 'what-the-learner-report-effort-organisation-and-conduct-grades-mean',
    eyebrow: 'Student Reporting',
    subtitle: 'Understanding Effort, Organisation, and Conduct indicators on student learner reports.',
    breadcrumbs: [{ label: 'Teaching & Learning', to: '/learning/philosophy' }, { label: 'Learner Report Grades' }],
    sidebarTitle: 'Reporting & Assessment',
    sidebarLinks: [
      { label: 'Learner Report Grades Explained', to: '/learning/learner-reports' },
      { label: 'Parent / Student Portal', href: EXTERNAL_SERVICES.parentStudentPortal, external: true },
      { label: 'Senior NCEA Information', to: '/learning/senior-ncea' },
      { label: 'Key Information for Whānau', to: '/student-life/whanau-information' },
    ],
  },
  'ncea-scholarships': {
    slug: 'ncea-scholarships',
    eyebrow: 'Qualifications',
    titleOverride: 'NCEA & Scholarships',
    subtitle: 'Guidance on New Zealand NCEA qualifications, endorsements, University Entrance, and Scholarship examinations.',
    breadcrumbs: [{ label: 'Teaching & Learning', to: '/learning/philosophy' }, { label: 'NCEA & Scholarships' }],
    sidebarTitle: 'Senior Curriculum',
    sidebarLinks: [
      { label: 'NCEA & Scholarships', to: '/learning/ncea-and-scholarships' },
      { label: 'Senior NCEA Course Information', to: '/learning/senior-ncea' },
      { label: 'Year 11 Course Book', to: '/learning/courses/year-11' },
      { label: 'Year 12 (NCEA Level 2)', to: '/learning/courses/year-12' },
      { label: 'Year 13 (NCEA Level 3)', to: '/learning/courses/year-13' },
      { label: 'NCEA Assessment Handbook', href: EXTERNAL_SERVICES.nceaHandbookDoc, external: true },
    ],
  },
  'senior-ncea-course-information': {
    slug: 'senior-ncea-course-information',
    eyebrow: 'Senior Pathways',
    titleOverride: 'Senior NCEA Course Information',
    subtitle: 'Essential course selection guidance, credit pathways, University Entrance, and NCEA handbooks for Years 11, 12, and 13.',
    breadcrumbs: [{ label: 'Teaching & Learning', to: '/learning/philosophy' }, { label: 'Senior NCEA Course Information' }],
    sidebarTitle: 'Course Books (Years 9 to 13)',
    sidebarLinks: [
      { label: 'Year 9 Course Selection', to: '/learning/courses/year-9' },
      { label: 'Year 10 Course Selection', to: '/learning/courses/year-10' },
      { label: 'Year 11 Course Book', to: '/learning/courses/year-11' },
      { label: 'Year 12 (NCEA Level 2)', to: '/learning/courses/year-12' },
      { label: 'Year 13 (NCEA Level 3)', to: '/learning/courses/year-13' },
      { label: 'Guide to NCEA for Whānau (Slides)', href: EXTERNAL_SERVICES.nceaGuideWhanau, external: true },
      { label: 'Year 10 Literacy & Numeracy (Slides)', href: EXTERNAL_SERVICES.year10LitNumSlides, external: true },
      { label: 'WSC Careers Hub', href: EXTERNAL_SERVICES.careersHub, external: true },
    ],
  },
  'key-information-for-whanau': {
    slug: 'key-information-for-whanau',
    eyebrow: 'Essential Family Guide',
    titleOverride: 'Key Information for Whānau',
    subtitle: 'Quick reference for attendance, communication, portals, school buses, daily routines, and whānau support.',
    breadcrumbs: [{ label: 'Student Life', to: '/student-life/life-at-springs' }, { label: 'Key Information for Whānau' }],
    sidebarTitle: 'Essential Links for Families',
    sidebarLinks: [
      { label: 'Key Information for Whānau', to: '/student-life/whanau-information' },
      { label: 'Parent / Student Portal', href: EXTERNAL_SERVICES.parentStudentPortal, external: true },
      { label: 'Daily Notices', to: '/news/daily-notices' },
      { label: 'Bell Times', to: '/student-life/bell-times' },
      { label: 'Kindo Payments', to: '/student-life/kindo-payments' },
      { label: 'Mobile School App', to: '/student-life/school-app' },
      { label: 'Campus Maps', to: '/student-life/campus-maps' },
    ],
  },
  'life-at-springs': {
    slug: 'life-at-springs',
    eyebrow: 'Campus Culture',
    titleOverride: 'Life at Springs',
    subtitle: 'Explore everyday student life including our non-uniform dress code, food centre, stationery lists, clubs, and school culture.',
    breadcrumbs: [{ label: 'Student Life' }],
    image: WSC_MEDIA.lifeAtSprings,
    imageAlt: 'Student life at Western Springs College',
    imageCaption: 'Everyday life and community at Western Springs College',
    sidebarTitle: 'Jump to Section',
    sidebarLinks: [
      { label: 'Dress Code', to: '/student-life/life-at-springs#dresscode' },
      { label: 'Food Centre / Canteen', to: '/student-life/life-at-springs#food' },
      { label: 'Stationery Lists', to: '/student-life/life-at-springs#stationery' },
      { label: 'Bell Times', to: '/student-life/bell-times' },
      { label: 'BYOD', to: '/enrolment/byod' },
      { label: 'Campus Maps', to: '/student-life/campus-maps' },
    ],
  },
  timetables: {
    slug: 'timetables',
    eyebrow: 'Daily Schedule',
    titleOverride: 'Bell Times & School Day',
    subtitle: 'Daily timetable structure for Monday, Wednesday and Friday and Tuesday and Thursday, including Waiōrea karakia, form time, intervals, and lunch.',
    breadcrumbs: [{ label: 'Student Life', to: '/student-life/life-at-springs' }, { label: 'Bell Times' }],
    sidebarTitle: 'Daily Essentials',
    sidebarLinks: [
      { label: 'Bell Times', to: '/student-life/bell-times' },
      { label: 'Events & Calendar', to: '/events' },
      { label: 'Daily Notices', to: '/news/daily-notices' },
      { label: 'Campus Maps', to: '/student-life/campus-maps' },
      { label: 'Key Information for Whānau', to: '/student-life/whanau-information' },
    ],
  },
  'student-support': {
    slug: 'student-support',
    eyebrow: 'Wellbeing and Pathways',
    titleOverride: 'Student Support',
    subtitle: 'Deans, pastoral care, health services, Gateway, and careers education supporting every learner at Springs.',
    breadcrumbs: [{ label: 'Student Life', to: '/student-life/life-at-springs' }, { label: 'Student Support' }],
    sidebarTitle: 'Student Support Network',
    sidebarLinks: [
      { label: 'Student Support', to: '/student-life/student-support' },
      { label: 'Guidance & Counselling', to: '/student-life/guidance-and-counselling' },
      { label: 'Learning Support Department', to: '/learning/learning-support' },
      { label: 'WSC Careers Hub', href: EXTERNAL_SERVICES.careersHub, external: true },
      { label: 'International Support Contacts', to: '/international/support-contacts' },
    ],
  },
  'guidance-and-counselling': {
    slug: 'guidance-and-counselling',
    eyebrow: 'Hauora and Wellbeing',
    titleOverride: 'Guidance and Counselling',
    subtitle: 'Confidential, compassionate support for students and whānau from our qualified guidance counselling team.',
    breadcrumbs: [{ label: 'Student Life', to: '/student-life/life-at-springs' }, { label: 'Guidance & Counselling' }],
    image: WSC_MEDIA.counsellorsTeam,
    imageAlt: 'Western Springs College Guidance Counsellors team',
    imageCaption: 'Western Springs College and Ngā Puna o Waiōrea Guidance Counsellors',
    sidebarTitle: 'Wellbeing & Support',
    sidebarLinks: [
      { label: 'Guidance & Counselling', to: '/student-life/guidance-and-counselling' },
      { label: 'Student Support', to: '/student-life/student-support' },
      { label: 'Learning Support Department', to: '/learning/learning-support' },
      { label: 'Key Information for Whānau', to: '/student-life/whanau-information' },
    ],
  },
  'western-springs-college-sport': {
    slug: 'western-springs-college-sport',
    eyebrow: 'Co-Curricular Athletics',
    titleOverride: 'Western Springs College Sport',
    subtitle: 'Inclusive participation and competitive excellence across summer and winter secondary school sports.',
    breadcrumbs: [{ label: 'Student Life', to: '/student-life/life-at-springs' }, { label: 'Sport' }],
    image: WSC_MEDIA.sportsAwards,
    imageAlt: 'Western Springs College Sports Awards',
    imageCaption: 'Western Springs College Sport and Athletics',
    gallery: [
      { src: WSC_MEDIA.surfFestival, caption: 'NZ Schools Surf Festival' },
      { src: WSC_MEDIA.campusGym, caption: 'Western Springs College Gymnasium' },
    ],
    sidebarTitle: 'Co-Curricular Life',
    sidebarLinks: [
      { label: 'Sport at Springs', to: '/student-life/sport' },
      { label: 'The Arts & TAPAC', to: '/student-life/arts' },
      { label: 'Sports News', to: '/news?category=sports' },
      { label: 'Kindo Sports Payments', to: '/student-life/kindo-payments' },
    ],
  },
  arts: {
    slug: 'arts',
    eyebrow: 'Creative Excellence',
    titleOverride: 'The Arts at Western Springs',
    subtitle: 'Dance, Drama, Music, Media, and Visual Arts, anchored by our unique partnership with TAPAC, The Auckland Performing Arts Centre.',
    breadcrumbs: [{ label: 'Student Life', to: '/student-life/life-at-springs' }, { label: 'The Arts' }],
    image: WSC_MEDIA.danceShowcase,
    imageAlt: 'Western Springs College Dance Showcase',
    imageCaption: 'WSCW Dance Showcase, Performing Arts at Springs',
    gallery: [
      { src: WSC_MEDIA.visualArtExhibition, caption: 'Senior Visual Arts Exhibition 2026' },
      { src: WSC_MEDIA.musicMonth, caption: 'New Zealand Music Month at Springs' },
      { src: WSC_MEDIA.danceWhakamana, caption: 'Whakamana Dance Workshop' },
      { src: WSC_MEDIA.campusDrama, caption: 'TAPAC Theatre and Drama Studios' },
    ],
    sidebarTitle: 'Arts & Culture',
    sidebarLinks: [
      { label: 'The Arts at Springs', to: '/student-life/arts' },
      { label: 'Arts News & Showcases', to: '/news?category=arts-news' },
      { label: 'Music News', to: '/news?category=music' },
      { label: 'Our Campus & TAPAC', to: '/about/our-campus' },
    ],
  },
  'kindo-school-shop': {
    slug: 'kindo-school-shop',
    eyebrow: 'Online Payments',
    titleOverride: 'Kindo Payments & School Shop',
    subtitle: 'Our online payment portal for school donations, sports registrations, trips, events, and community fundraising.',
    breadcrumbs: [{ label: 'Student Life', to: '/student-life/life-at-springs' }, { label: 'Kindo Payments' }],
    sidebarTitle: 'Payments & Support',
    sidebarLinks: [
      { label: 'Open Kindo School Shop', href: EXTERNAL_SERVICES.kindoShop, external: true },
      { label: 'School Donations', to: '/enrolment#enrol' },
      { label: 'Donate for Students', to: '/community/donate' },
      { label: 'Gift a Scholarship', to: '/community/gift-a-scholarship' },
    ],
    cta: { label: 'Go to Kindo Shop', href: EXTERNAL_SERVICES.kindoShop, external: true },
  },
  'download-the-wsc-and-npow-mobile-school-app-2': {
    slug: 'download-the-wsc-and-npow-mobile-school-app-2',
    eyebrow: 'Mobile Communications',
    titleOverride: 'Download the WSC & NPoW Mobile School App',
    subtitle: 'Stay up to date with daily notices, calendar alerts, newsletters, and easy absence reporting on iOS and Android.',
    breadcrumbs: [{ label: 'Student Life', to: '/student-life/life-at-springs' }, { label: 'Mobile School App' }],
    sidebarTitle: 'Communication Channels',
    sidebarLinks: [
      { label: 'Mobile School App', to: '/student-life/school-app' },
      { label: 'Parent / Student Portal', href: EXTERNAL_SERVICES.parentStudentPortal, external: true },
      { label: 'Daily Notices', to: '/news/daily-notices' },
      { label: 'Newsletter Issues', to: '/news/newsletter-issues' },
      { label: 'Contact Us', to: '/contact' },
    ],
  },
  houses: {
    slug: 'houses',
    eyebrow: 'Archive Record',
    titleOverride: 'Houses',
    subtitle: 'This page exists in the original westernsprings.school.nz sitemap with no published text.',
    breadcrumbs: [{ label: 'Student Life', to: '/student-life/life-at-springs' }, { label: 'Houses' }],
    sidebarTitle: 'Student Life',
    sidebarLinks: [
      { label: 'Life at Springs', to: '/student-life/life-at-springs' },
      { label: 'Sport at Springs', to: '/student-life/sport' },
      { label: 'The Arts', to: '/student-life/arts' },
      { label: 'Student Support', to: '/student-life/student-support' },
    ],
    emptyNotice:
      'Transparency note: On the original Western Springs College website (https://westernsprings.school.nz/houses/), this page currently contains no published text or media. Rather than inventing school information, this destination is preserved transparently and ready for official content when published.',
  },
  'newsletter-issues': {
    slug: 'newsletter-issues',
    eyebrow: 'Official Editions',
    titleOverride: 'Newsletter Issues',
    subtitle: 'Browse current and recent editions of the Western Springs College and Ngā Puna o Waiōrea newsletter.',
    breadcrumbs: [{ label: 'News', to: '/news' }, { label: 'Newsletter Issues' }],
    sidebarTitle: 'Publications',
    sidebarLinks: [
      { label: 'Newsletter Issues', to: '/news/newsletter-issues' },
      { label: 'Newsletters Archive', to: '/news/newsletters' },
      { label: 'All College News', to: '/news' },
      { label: 'Daily Notices', to: '/news/daily-notices' },
      { label: 'Yearbook Companion Website', href: EXTERNAL_SERVICES.yearbook, external: true },
    ],
  },
  newsletters: {
    slug: 'newsletters',
    eyebrow: 'Publications Archive',
    titleOverride: 'Newsletters',
    subtitle: 'Complete archive of Western Springs College newsletters and community communications.',
    breadcrumbs: [{ label: 'News', to: '/news' }, { label: 'Newsletters' }],
    sidebarTitle: 'Publications',
    sidebarLinks: [
      { label: 'Newsletters Archive', to: '/news/newsletters' },
      { label: 'Newsletter Issues', to: '/news/newsletter-issues' },
      { label: 'All College News', to: '/news' },
      { label: 'Events Calendar', to: '/events' },
    ],
  },
  'daily-notices': {
    slug: 'daily-notices',
    eyebrow: 'Student Bulletins',
    titleOverride: 'Daily Notices',
    subtitle: 'Live daily announcements for students and whānau covering clubs, rehearsals, sports trials, scholarship deadlines, and campus updates.',
    breadcrumbs: [{ label: 'News', to: '/news' }, { label: 'Daily Notices' }],
    sidebarTitle: 'Daily Updates',
    sidebarLinks: [
      { label: 'Open Live Daily Notices Sheet', href: EXTERNAL_SERVICES.dailyNoticesSheet, external: true },
      { label: 'Bell Times', to: '/student-life/bell-times' },
      { label: 'Events Calendar', to: '/events' },
      { label: 'Mobile School App', to: '/student-life/school-app' },
    ],
    cta: { label: 'Open Live Daily Notices (Google Sheet)', href: EXTERNAL_SERVICES.dailyNoticesSheet, external: true },
  },
  'gift-a-scholarship': {
    slug: 'gift-a-scholarship',
    eyebrow: 'Philanthropy',
    titleOverride: 'Gift a Scholarship',
    subtitle: 'Support Western Springs College graduates and learners through scholarship giving.',
    breadcrumbs: [{ label: 'Community', to: '/community/alumni-and-friends' }, { label: 'Gift a Scholarship' }],
    sidebarTitle: 'Springs Community',
    sidebarLinks: [
      { label: 'Gift a Scholarship', to: '/community/gift-a-scholarship' },
      { label: 'Donate for Students', to: '/community/donate' },
      { label: 'Alumni & Friends', to: '/community/alumni-and-friends' },
      { label: 'Parents Action Group', to: '/community/parents-action-group' },
      { label: 'Kindo Community Shop', href: EXTERNAL_SERVICES.kindoShop, external: true },
    ],
    cta: { label: 'Donate via Kindo', href: EXTERNAL_SERVICES.kindoShop, external: true },
  },
  donate: {
    slug: 'donate',
    eyebrow: 'Support Our Students',
    titleOverride: 'Donate to Western Springs College',
    subtitle: 'Contributions directly support student access, learning devices, scholarships, and school initiatives.',
    breadcrumbs: [{ label: 'Community', to: '/community/alumni-and-friends' }, { label: 'Donate' }],
    sidebarTitle: 'Ways to Support',
    sidebarLinks: [
      { label: 'Donate', to: '/community/donate' },
      { label: 'Gift a Scholarship', to: '/community/gift-a-scholarship' },
      { label: 'Kindo Community Shop', href: EXTERNAL_SERVICES.kindoShop, external: true },
      { label: 'Parents Action Group', to: '/community/parents-action-group' },
    ],
    cta: { label: 'Open Kindo Community Shop', href: EXTERNAL_SERVICES.kindoShop, external: true },
  },
  'alumni-and-friends': {
    slug: 'alumni-and-friends',
    eyebrow: 'Graduates and Whānau',
    titleOverride: 'Alumni and Friends',
    subtitle: 'Celebrating generations of Western Springs College graduates across Aotearoa and around the world.',
    breadcrumbs: [{ label: 'Community', to: '/community/alumni-and-friends' }, { label: 'Alumni & Friends' }],
    image: WSC_MEDIA.campusFull,
    imageAlt: 'Western Springs College community and campus',
    sidebarTitle: 'Springs Community',
    sidebarLinks: [
      { label: 'Alumni & Friends', to: '/community/alumni-and-friends' },
      { label: 'Alumni News', to: '/news?category=alumni-news' },
      { label: 'Parents Action Group', to: '/community/parents-action-group' },
      { label: 'Gift a Scholarship', to: '/community/gift-a-scholarship' },
      { label: 'Donate', to: '/community/donate' },
    ],
  },
  'parents-action-group': {
    slug: 'parents-action-group',
    eyebrow: 'Whānau Partnership',
    titleOverride: 'Parents Action Group (PAG)',
    subtitle: 'Connecting parents, caregivers, and whānau to support student events, community fundraising, and school life.',
    breadcrumbs: [{ label: 'Community', to: '/community/alumni-and-friends' }, { label: 'Parents Action Group' }],
    sidebarTitle: 'Springs Community',
    sidebarLinks: [
      { label: 'Parents Action Group', to: '/community/parents-action-group' },
      { label: 'Alumni & Friends', to: '/community/alumni-and-friends' },
      { label: 'Key Information for Whānau', to: '/student-life/whanau-information' },
      { label: 'Donate', to: '/community/donate' },
    ],
  },
};

interface EditorialContentPageProps {
  pageKey: keyof typeof EDITORIAL_PAGES;
}

export function EditorialContentPage({ pageKey }: EditorialContentPageProps) {
  const meta = EDITORIAL_PAGES[pageKey];
  const pages = pagesContent as Record<string, any>;
  const data = pages[meta.slug];

  const title = meta.titleOverride || data?.title || pageKey;
  const docs: Array<{ label: string; url: string }> = data?.documents || [];

  const actionNode = meta.cta ? (
    meta.cta.external && meta.cta.href ? (
      <a
        href={meta.cta.href}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-colors ${
          meta.image
            ? 'bg-white text-[#0B3D2E] hover:bg-[#F5DC8E]'
            : 'bg-[#0B3D2E] text-white hover:bg-[#157A56]'
        }`}
      >
        {meta.cta.label}
        <ArrowUpRight className="h-3.5 w-3.5" />
      </a>
    ) : (
      <Link
        to={meta.cta.to || '/'}
        className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-colors ${
          meta.image
            ? 'bg-white text-[#0B3D2E] hover:bg-[#F5DC8E]'
            : 'bg-[#0B3D2E] text-white hover:bg-[#157A56]'
        }`}
      >
        {meta.cta.label}
      </Link>
    )
  ) : undefined;

  return (
    <div className="bg-[#FCFCFA]">
      <PageHeader
        eyebrow={meta.eyebrow}
        title={title}
        subtitle={meta.subtitle}
        breadcrumbs={meta.breadcrumbs}
        image={meta.image}
        imageAlt={meta.imageAlt}
        imageCaption={meta.imageCaption}
        actions={actionNode}
      />

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 space-y-8">
            {meta.emptyNotice && (
              <div className="rounded-2xl bg-[#F3F2EC] p-6 flex items-start gap-3.5">
                <Info className="h-5 w-5 text-[#008A45] shrink-0 mt-0.5" />
                <p className="text-sm text-[#24302B] leading-relaxed">{meta.emptyNotice}</p>
              </div>
            )}

            {data?.cleanHtml && data.cleanHtml.trim().length > 0 && (
              <StructuredContent html={data.cleanHtml} />
            )}

            {meta.gallery && meta.gallery.length > 0 && (
              <section className="space-y-4">
                <p className="text-xs font-semibold text-[#157A56]">Campus &amp; Community Photography</p>
                <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {meta.gallery.map((item) => (
                    <StaggerItem key={item.src}>
                      <figure className="surface-card overflow-hidden group">
                        <div className="aspect-[16/10] overflow-hidden bg-[#F4F7F5]">
                          <img
                            src={item.src}
                            alt={item.caption}
                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            loading="lazy"
                          />
                        </div>
                        <figcaption className="px-5 py-3.5 text-xs font-medium text-[#526059]">
                          {item.caption}
                        </figcaption>
                      </figure>
                    </StaggerItem>
                  ))}
                </StaggerGrid>
              </section>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            <nav aria-label={meta.sidebarTitle} className="rounded-2xl bg-[#F4F7F5] p-6">
              <p className="text-xs font-semibold text-[#157A56] mb-3.5">{meta.sidebarTitle}</p>
              <ul className="space-y-1 text-sm">
                {meta.sidebarLinks.map((lk) => (
                  <li key={lk.label}>
                    {lk.external && lk.href ? (
                      <a
                        href={lk.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between px-3 py-2 rounded-xl text-[#111815] hover:bg-white hover:text-[#0B3D2E] font-medium transition-colors"
                      >
                        <span>{lk.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                      </a>
                    ) : (
                      <Link
                        to={lk.to || '/'}
                        className="block px-3 py-2 rounded-xl text-[#111815] hover:bg-white hover:text-[#0B3D2E] font-medium transition-colors"
                      >
                        {lk.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            {docs.length > 0 && (
              <div className="rounded-2xl bg-[#F4F7F5] p-6">
                <div className="flex items-center gap-2 mb-3.5">
                  <FileText className="h-4 w-4 text-[#157A56]" />
                  <p className="text-xs font-semibold text-[#157A56]">
                    Documents &amp; Resources ({docs.length})
                  </p>
                </div>
                <ul className="space-y-2">
                  {docs.map((doc, idx) => (
                    <li key={idx}>
                      <a
                        href={doc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white hover:shadow-sm text-xs text-[#111815] hover:text-[#0B3D2E] font-medium transition-all"
                      >
                        <Download className="h-3.5 w-3.5 mt-0.5 shrink-0 text-[#157A56]" />
                        <span className="break-words">{doc.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-2xl bg-[#0B3D2E] text-white p-6 text-xs space-y-2 shadow-lg">
              <p className="font-semibold text-[#F5DC8E]">Need Assistance?</p>
              <p className="text-white/80 leading-relaxed">
                School Office hours are 8.00am to 4.00pm Monday to Friday.
              </p>
              <div className="pt-1 flex flex-wrap gap-3 font-semibold text-white">
                <a href="tel:+6498156730" className="hover:text-[#F5DC8E]">+64 9 815 6730</a>
                <a href="mailto:admin@wsc.school.nz" className="hover:text-[#F5DC8E]">admin@wsc.school.nz</a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
