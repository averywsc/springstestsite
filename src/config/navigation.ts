export interface NavItem {
  label: string;
  to?: string;
  href?: string;
  external?: boolean;
  description?: string;
  badge?: string;
}

export interface NavGroup {
  heading?: string;
  items: NavItem[];
}

export interface PrimaryNavSection {
  id: string;
  label: string;
  to?: string;
  groups?: NavGroup[];
}

export const EXTERNAL_SERVICES = {
  waiorea: 'https://waiorea.school.nz/',
  parentStudentPortal: 'https://wsc.school.kiwi/',
  onlineEnrolment: 'https://wsc.school.kiwi/enrolment',
  kindoShop:
    'https://shop.kindo.co.nz/app/community-shop/Western%20Springs%20College%20-%20Nga%20Puna%20o%20Waiorea',
  dailyNoticesSheet:
    'https://docs.google.com/spreadsheets/d/e/2PACX-1vR_v2Z6TxgQK6BAbI7H9Y8AKrY74pDC24SlvmfYZ_MCBM0CCRZbPviLMrovgSKHXv8HJkf0kd7esRQg/pubhtml?gid=0&single=true&urp=gmail_link',
  careersHub: 'https://careershub.wsc.school.nz/',
  yearbook: 'https://wscyearbook.co.nz/',
  facebook: 'https://www.facebook.com/wscwcollege',
  instagram: 'https://www.instagram.com/wscwcollege/',
  icalFeed: 'https://westernsprings.school.nz/calendar/?ical=1',
  originalCalendar: 'https://westernsprings.school.nz/calendar/',
  prospectusPdf:
    'https://westernsprings.school.nz/wp-content/uploads/2022/05/WSC-Prospectus-2021A-1.pdf',
  internationalProspectus2025Pdf:
    'https://westernsprings.school.nz/wp-content/uploads/2025/05/WSC-International-Prospectus-2025.pdf',
  internationalProspectus2026Pdf:
    'https://westernsprings.school.nz/wp-content/uploads/2026/08/International-Prospectus-2026-website.pdf',
  nceaGuideWhanau:
    'https://docs.google.com/presentation/d/1qZcQZS8wHUrVFBnIEgQuV80Y3EI7Q9uDTXwLYXYzNY8/edit?slide=id.p#slide=id.p',
  nceaHandbookDoc:
    'https://docs.google.com/document/d/1_l8d8XShrovfYNTIrE2TaO6O6UxAuHwD6M6Eevl2_Mg/edit?tab=t.0',
  nceaHandbookPdf:
    'https://westernsprings.school.nz/wp-content/uploads/2021/09/WSC-NPOW-Assessment-Handbook.pdf',
  year10LitNumSlides:
    'https://docs.google.com/presentation/d/1Y2vLvsdjBe3F0F5BtHi2aOn58t72C_hAUqQyViG1_yE/edit?slide=id.g2ed74cb644f_0_7#slide=id.g2ed74cb644f_0_7',
} as const;

export const GOVERNANCE_DOCUMENTS = [
  {
    label: 'Alternative Constitution WSC / NPoW (2019)',
    url: 'https://westernsprings.school.nz/wp-content/uploads/2019/05/WSC-Alternative-constitution-published-14-March-2019.pdf',
    category: 'Constitution',
  },
  {
    label: 'Annual Implementation Plan 2026',
    url: 'https://westernsprings.school.nz/wp-content/uploads/2026/05/Annual-Implementation-Plan-2026.pdf',
    category: 'Planning',
  },
  {
    label: 'WSCW Strategic Plan 2024–2025',
    url: 'https://westernsprings.school.nz/wp-content/uploads/2024/06/WSCW-Strategic-Plan-2024-2025.pdf',
    category: 'Planning',
  },
  {
    label: 'Attendance Management Plan 2026',
    url: 'https://westernsprings.school.nz/wp-content/uploads/2026/03/WSC_-NPOW-Attendance-Management-Plan-2026-ratified-by-Board-23-Feb-2026.pdf',
    category: 'Policies',
  },
];

export const FINANCIAL_REPORTS = [
  {
    year: '2024',
    label: '2024 Final Accounts',
    url: 'https://westernsprings.school.nz/wp-content/uploads/2026/10/2024-Final-Accounts.pdf',
  },
  {
    year: '2023',
    label: '2023 Annual Financial Report',
    url: 'https://westernsprings.school.nz/wp-content/uploads/2025/06/WSC-Kiwipark-Annuals-2023-Final.pdf',
  },
  {
    year: '2022',
    label: '2022 Annual Financial Report',
    url: 'https://westernsprings.school.nz/wp-content/uploads/2025/06/WSC-Kiwipark-Annuals-2022-FINAL.pdf',
  },
  {
    year: '2021',
    label: '2021 Annual Financial Report',
    url: 'https://westernsprings.school.nz/wp-content/uploads/2025/06/WSC-Kiwipark-Annuals-2021-Final.pdf',
  },
  {
    year: '2020',
    label: '2020 Annual Accounts',
    url: 'https://westernsprings.school.nz/wp-content/uploads/2024/05/WSC-Annual-Accounts-2020.pdf',
  },
  {
    year: '2019',
    label: '2019 Annual Accounts',
    url: 'https://westernsprings.school.nz/wp-content/uploads/2020/06/WSC-Annual-Accounts-2019.pdf',
  },
  {
    year: '2018',
    label: '2018 Signed Financial Statements & Board Report',
    url: 'https://westernsprings.school.nz/wp-content/uploads/2020/03/Signed-financial-statements-and-board-report-2018.pdf',
  },
  {
    year: '2017',
    label: '2017 Audited Financial Accounts',
    url: 'https://westernsprings.school.nz/wp-content/uploads/2018/07/WSC-NPoW-Audited-Financial-Accounts-2017.pdf',
  },
];

export const TOP_UTILITY_LINKS: NavItem[] = [
  { label: 'Ngā Puna o Waiōrea', href: EXTERNAL_SERVICES.waiorea, external: true },
  { label: 'Calendar', to: '/events' },
  { label: 'Daily Notices', to: '/news/daily-notices' },
  { label: 'Parent / Student Portal', href: EXTERNAL_SERVICES.parentStudentPortal, external: true },
  { label: 'Kindo Payments', to: '/student-life/kindo-payments' },
  { label: 'School App', to: '/student-life/school-app' },
  { label: 'Whānau Info', to: '/student-life/whanau-information' },
];

export const PRIMARY_NAVIGATION: PrimaryNavSection[] = [
  {
    id: 'about',
    label: 'About',
    groups: [
      {
        heading: 'Our College',
        items: [
          { label: "Principal's Welcome", to: '/about/principals-welcome', description: 'Message from Principal Ivan Davis' },
          { label: 'Our Story', to: '/about/our-story', description: 'History, identity & waka hourua' },
          { label: 'Values', to: '/about/values', description: 'Fairness, diversity, creativity & sustainability' },
          { label: 'Our People', to: '/about/our-people', description: 'Leadership & full staff directory' },
          { label: 'Our Campus', to: '/about/our-campus', description: 'Award-winning architecture & facilities' },
          { label: 'ERO Reports', to: '/about/ero-reports', description: 'Education Review Office reports' },
          { label: 'Campus Rebuild Archive', to: '/about/rebuild-news', description: '$79M redevelopment stories & plans' },
        ],
      },
      {
        heading: 'Co-Governance & Policies',
        items: [
          { label: 'School Board', to: '/governance/school-board', description: 'Co-governance board & constitution' },
          { label: 'Board Meetings', to: '/governance/board-meetings', description: '151 archived agendas & minutes' },
          { label: 'Mission Statement & Charter', to: '/governance/mission-statement' },
          { label: 'Strategic & Annual Plans', to: '/governance/strategic-plan' },
          { label: 'Our Policies (SchoolDocs)', to: '/policies', description: 'Official school policies & procedures' },
          {
            label: 'Annual Implementation Plan 2026',
            href: GOVERNANCE_DOCUMENTS[1].url,
            external: true,
            badge: 'PDF',
          },
          {
            label: 'Financial Accounts (2017–2024)',
            to: '/governance/school-board#financial-accounts',
            description: 'Audited annual financial statements',
          },
        ],
      },
    ],
  },
  {
    id: 'enrolment',
    label: 'Enrolment',
    groups: [
      {
        heading: 'Domestic Enrolment',
        items: [
          { label: 'Enrolment Information', to: '/enrolment', description: 'Process, zoning & key dates' },
          { label: 'Online Enrolment Application', href: EXTERNAL_SERVICES.onlineEnrolment, external: true, badge: 'Portal' },
          { label: 'WSC Prospectus', to: '/enrolment/prospectus', description: 'Interactive prospectus & PDF' },
          { label: 'School Donation', to: '/enrolment#enrol' },
          { label: 'BYOD (Bring Your Own Device)', to: '/enrolment/byod' },
          { label: 'Dress Code', to: '/student-life/life-at-springs#dresscode' },
          { label: 'Stationery Lists', to: '/student-life/life-at-springs#stationery' },
        ],
      },
      {
        heading: 'International Students',
        items: [
          { label: 'International Enrolment', to: '/international', description: 'Study in Auckland at Springs' },
          {
            label: 'International Prospectus 2026',
            href: EXTERNAL_SERVICES.internationalProspectus2026Pdf,
            external: true,
            badge: 'PDF',
          },
          { label: 'International Student Stories', to: '/international/student-stories', description: 'Films & student profiles' },
          { label: 'Support & Emergency Contacts', to: '/international/support-contacts' },
          { label: 'Quality Assurance & Policies', to: '/international/procedures-and-policies' },
        ],
      },
    ],
  },
  {
    id: 'learning',
    label: 'Learning',
    groups: [
      {
        heading: 'Teaching & Philosophy',
        items: [
          { label: 'Teaching & Learning at Springs', to: '/learning/philosophy', description: 'Pre-university inquiry & pedagogy' },
          { label: 'Learning Support Department', to: '/learning/learning-support' },
          { label: 'Library', to: '/learning/library' },
          { label: 'Academic Results', to: '/learning/results' },
          { label: 'Learner Report Grades Explained', to: '/learning/learner-reports' },
          { label: 'NCEA & Scholarships', to: '/learning/ncea-and-scholarships' },
          { label: 'Senior NCEA Course Information', to: '/learning/senior-ncea' },
        ],
      },
      {
        heading: 'Course Books (Years 9 to 13)',
        items: [
          { label: 'Year 9 Course Selection', to: '/learning/courses/year-9', description: '33 junior subjects & core learning' },
          { label: 'Year 10 Course Selection', to: '/learning/courses/year-10', description: '39 courses & pathways' },
          { label: 'Year 11 Course Book', to: '/learning/courses/year-11', description: '28 foundational senior courses' },
          { label: 'Year 12 NCEA Level 2 Book', to: '/learning/courses/year-12', description: '38 Level 2 subjects' },
          { label: 'Year 13 NCEA Level 3 Book', to: '/learning/courses/year-13', description: '39 Level 3 & Scholarship courses' },
        ],
      },
      {
        heading: 'NCEA Guides & Careers',
        items: [
          { label: 'WSCW NCEA & NZQA Guide', to: '/students/ncea', description: 'NCEA Explorer, Toolbox & NZQA portals', badge: 'New' },
          { label: 'Lit/Num (CAA) Exam Info', to: '/students/litnum-exams', description: 'Past papers, CAA login & workshops' },
          { label: 'Guide to NCEA for Whānau', href: EXTERNAL_SERVICES.nceaGuideWhanau, external: true, badge: 'Slides' },
          { label: 'NCEA Assessment Handbook', href: EXTERNAL_SERVICES.nceaHandbookDoc, external: true, badge: 'Doc' },
          { label: 'WSC Careers Hub', href: EXTERNAL_SERVICES.careersHub, external: true, badge: 'External' },
          { label: 'Gateway & Pathways', to: '/student-life/student-support#career' },
        ],
      },
    ],
  },
  {
    id: 'student-life',
    label: 'Student Life',
    groups: [
      {
        heading: 'Daily Campus Life',
        items: [
          { label: 'Student Hub', to: '/students', description: 'Workspace apps, daily notices, events & contacts', badge: 'Hub' },
          { label: 'Key Information for Whānau', to: '/student-life/whanau-information', description: 'Essential guide for families' },
          { label: 'Life at Springs', to: '/student-life/life-at-springs', description: 'Dress code, food centre, stationery & culture' },
          { label: 'Finding Your Way Around', to: '/student-life/campus-maps', description: '2026 site map & building floor plans' },
          { label: 'Bell Times & School Day', to: '/student-life/bell-times' },
          { label: 'Kindo Payments', to: '/student-life/kindo-payments' },
          { label: 'Mobile School App', to: '/student-life/school-app' },
          { label: 'Houses', to: '/student-life/houses' },
        ],
      },
      {
        heading: 'Wellbeing, Arts & Sport',
        items: [
          { label: 'Student Support', to: '/student-life/student-support' },
          { label: 'Guidance & Counselling', to: '/student-life/guidance-and-counselling' },
          { label: 'Sport at Springs', to: '/student-life/sport', description: 'Teams, registration & sports handbook' },
          { label: 'The Arts & TAPAC', to: '/student-life/arts', description: 'Dance, drama, music & visual arts' },
          { label: 'Yearbook Companion Website', href: EXTERNAL_SERVICES.yearbook, external: true, badge: 'External' },
        ],
      },
    ],
  },
  {
    id: 'news',
    label: 'News & Events',
    groups: [
      {
        heading: 'Publications & Updates',
        items: [
          { label: 'College News', to: '/news', description: 'Latest stories, achievements & updates' },
          { label: 'School-Wide Events', to: '/students/events', description: 'What’s On Today & live interactive calendar' },
          { label: 'Events & Calendar Archive', to: '/events', description: 'School dates & iCal feed' },
          { label: 'Newsletter Issues', to: '/news/newsletter-issues', description: 'Current & archived issues' },
          { label: 'Newsletters Archive', to: '/news/newsletters' },
          { label: 'Daily Notices', to: '/news/daily-notices', description: 'Live student & whānau daily notices' },
          { label: 'Arts News', to: '/news?category=arts-news' },
        ],
      },
    ],
  },
  {
    id: 'community',
    label: 'Community',
    groups: [
      {
        heading: 'Springs Community',
        items: [
          { label: 'Alumni & Friends', to: '/community/alumni-and-friends', description: 'Graduate network & reunion updates' },
          { label: 'Parents Action Group (PAG)', to: '/community/parents-action-group' },
          { label: 'Gift a Scholarship', to: '/community/gift-a-scholarship' },
          { label: 'Donate for Students', to: '/community/donate', description: 'Support scholarships, laptops & programmes' },
          { label: 'Kindo Community Shop', href: EXTERNAL_SERVICES.kindoShop, external: true, badge: 'Kindo' },
        ],
      },
    ],
  },
  {
    id: 'contact',
    label: 'Contact',
    to: '/contact',
  },
];
