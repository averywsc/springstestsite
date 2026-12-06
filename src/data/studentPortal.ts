import rawCalendar from './schoolWideEvents.json';
import { WSC_MEDIA } from '../config/media';

export interface SchoolEvent {
  id: string;
  title: string;
  startDate: string; // YYYY-MM-DD in Pacific/Auckland
  endDate: string;   // YYYY-MM-DD inclusive
  startTime: string | null;
  endTime: string | null;
  allDay: boolean;
  location: string | null;
  description: string | null;
  category: 'Exams & NCEA' | 'Sport & Active' | 'Arts & Culture' | 'School Life' | 'Key Dates' | 'General';
}

export const SCHOOL_CALENDAR_META = {
  name: rawCalendar.calendarName,
  calendarId: rawCalendar.calendarId,
  timezone: rawCalendar.timezone,
  syncedAt: rawCalendar.syncedAt,
  embedUrl:
    'https://calendar.google.com/calendar/embed?src=wsc.school.nz_grmqell6mreu1h66cbugf7j0j4%40group.calendar.google.com&ctz=Pacific%2FAuckland',
  subscribeUrl:
    'https://calendar.google.com/calendar/u/0/r?cid=wsc.school.nz_grmqell6mreu1h66cbugf7j0j4@group.calendar.google.com',
};

export const SCHOOL_WIDE_EVENTS: SchoolEvent[] = rawCalendar.events as SchoolEvent[];

export const EVENT_CATEGORIES = [
  'All',
  'Exams & NCEA',
  'School Life',
  'Sport & Active',
  'Arts & Culture',
  'Key Dates',
  'General',
] as const;

/** Returns today's YYYY-MM-DD date in Pacific/Auckland timezone. */
export function getAucklandTodayIso(): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Pacific/Auckland',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());
  const y = parts.find((p) => p.type === 'year')?.value ?? '2026';
  const m = parts.find((p) => p.type === 'month')?.value ?? '01';
  const d = parts.find((p) => p.type === 'day')?.value ?? '01';
  return `${y}-${m}-${d}`;
}

export function formatReadableDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  return new Intl.DateTimeFormat('en-NZ', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(dt);
}

export function formatShortDate(iso: string): { month: string; day: string; weekday: string } {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  return {
    month: new Intl.DateTimeFormat('en-NZ', { month: 'short', timeZone: 'UTC' }).format(dt).toUpperCase(),
    day: String(d).padStart(2, '0'),
    weekday: new Intl.DateTimeFormat('en-NZ', { weekday: 'short', timeZone: 'UTC' }).format(dt),
  };
}

export function getEventsOnDate(isoDate: string): SchoolEvent[] {
  return SCHOOL_WIDE_EVENTS.filter((ev) => ev.startDate <= isoDate && ev.endDate >= isoDate);
}

export function getUpcomingEvents(fromIsoDate: string, limit = 6): SchoolEvent[] {
  return SCHOOL_WIDE_EVENTS.filter((ev) => ev.endDate >= fromIsoDate).slice(0, limit);
}

/** Verified external URLs from the official WSCW Student Landing Pages */
export const STUDENT_LINKS = {
  // Workspace & Daily Apps
  gmail: 'https://mail.google.com/',
  classroom: 'https://classroom.google.com/h',
  calendar: 'https://calendar.google.com/calendar/u/0/r',
  drive: 'https://drive.google.com/drive/my-drive',
  gemini: 'https://gemini.google.com/',
  studentPortal: 'https://wsc.school.kiwi/',
  dailyNotices:
    'https://docs.google.com/spreadsheets/d/e/2PACX-1vR_v2Z6TxgQK6BAbI7H9Y8AKrY74pDC24SlvmfYZ_MCBM0CCRZbPviLMrovgSKHXv8HJkf0kd7esRQg/pubhtml?gid=0&single=true&urp=gmail_link',
  classSignOut:
    'https://docs.google.com/forms/d/e/1FAIpQLSdn0kb7oZqGvqYT44A9mRQ_iWBBfoCp3RXXdowtKSaO319cSg/viewform',

  // NCEA & NZQA Resources
  nceaExplorer: 'https://averywsc.github.io/nceaexp/',
  nceaToolbox: 'https://sites.google.com/wsc.school.nz/wscwstudentnceatoolbox/home',
  nzqaExamTimetable2026: 'https://www2.nzqa.govt.nz/assets/NCEA/2026-Exam-Timetable.pdf',
  nceaExamInfoSlides:
    'https://docs.google.com/presentation/d/e/2PACX-1vTnwyQoV5ARnD9rR4DcFbAinEUQOwxrNOzPGEyJEpF8-n-ExsqrR1TeXKT3bfO_zKTccM4yACAy02Ue/pub?start=false&loop=false&delayms=3000&slide=id.p3',
  extensionRequestForm:
    'https://docs.google.com/document/d/1sNkrt7cS35ZWOaZkpLQq585KU5sj24zZiLmDja3ehXw/edit',
  aiGuidelines:
    'https://docs.google.com/document/d/1EQHnadst5PaeXHW-L_o9ITD8rIRe9TAmK4c0YAJfXLs/edit?usp=sharing',
  nzqaLearnerHome: 'https://taku.nzqa.govt.nz/learner-home/',
  nzqaPersonalTimetable: 'https://taku.nzqa.govt.nz/learner-exam-timetable/',
  nzqaDigitalEve: 'https://taku.nzqa.govt.nz/EVE/',
  nzqaPastExams: 'https://www2.nzqa.govt.nz/ncea/subjects/past-exams-and-exemplars/',
  nzqaUeSubjects:
    'https://www2.nzqa.govt.nz/ncea/understanding-secondary-quals/university-entrance/ue-subjects/',
  nzqaMain: 'https://www2.nzqa.govt.nz/',

  // Lit/Num (CAA) Exams
  litNumPastExams: 'https://drive.google.com/drive/folders/1YoSkBC9TFtKKt7VScSrDNFXSppK4OLO7',
  litNumPastExamsMaori:
    'https://drive.google.com/drive/folders/1diuOHPytUfgjGqpS2x_58xEa-AwQC9AA?usp=sharing',
  caaExamLoginBackup: 'https://am.nzqa.sonet.com.au/engine/index.php/lms/login/path/CAA',
  caaNeedToKnowSlides:
    'https://docs.google.com/presentation/d/16W_41uy2IUyc3qasTxong9YdSlrJa_zqthqxu7vJvbU/embed',
  litNumWorkshops:
    'https://docs.google.com/document/d/1QhzHDz0olhhD8r1m_iHcsyhq0eGuvsSsBj5glJKKgWc/edit?tab=t.0',

  // Helpful Links & Tech
  sportsClubsSheet:
    'https://docs.google.com/spreadsheets/d/1fUCtcnT5ome0ZZ789Gie6YkGgK_8Hk8c1Au98eGbgPg/edit?gid=0#gid=0',
  ropuTauiraSheet:
    'https://docs.google.com/spreadsheets/d/e/2PACX-1vRiKjqC-0juNJzjhMMkH8sqq4aVA5XL3IdmMH8_5ivJQIL8J9b2BvN8sI2g300iaz6aCEZKuwO2W4js/pubhtml',
  careersHub: 'https://careershub.wsc.school.nz/',
  digitalStudyTips: 'https://sites.google.com/wsc.school.nz/digitalstudytipswscw/home',
  digitalUserAgreement:
    'https://docs.google.com/document/d/e/2PACX-1vQc9N4jW1rpDzoPgqKUkU9KQ7P1vjhDUI0obt18CCRK7nqXvBHn68awrMSaW5vejEadCopOPdawmk-Y/pub',
  digitalUserAgreementMaori:
    'https://docs.google.com/document/d/e/2PACX-1vRAIngEaTv-1Ps4yPR3KpCjtneA5Jt09tvNoOe1grdPjqkuzTNoGr8D-4Pr8-R9qEdsh-HXxqygK8Mu/pub',
  newStudentOrientation: 'https://sites.google.com/wsc.school.nz/orientation?usp=sharing',
  readAndWriteHelp:
    'https://docs.google.com/document/d/e/2PACX-1vT9-qxfKSUVDBx5FanQMOZi1x_jJNH4JuIi-GhTSH-4pCww_WOctXpmCYuMsYyc1hsfMC4Tz3ixnyZu/pub',
  wifiGuide:
    'https://docs.google.com/presentation/d/1O0bSt-0g5iqHI8OU8_3mKAdmqQlvtq-bvFzlGmbyPMI/edit?usp=sharing',
  stayingSafeOnlineSlides:
    'https://docs.google.com/presentation/d/1bbFujymAqgRBcW7Xxqk8aWFCVRJgY8GfsmQiz6bGc-I/embed',

  // Library
  libraryCatalogue: 'https://aiscloud.nz/WST10/#!dashboard',
  eLibraryWheelers: 'https://wsc.wheelers.co/',
} as const;

export interface StudentShowcaseItem {
  id: string;
  discipline: string;
  title: string;
  studentCredit: string;
  yearGroup: string;
  caption: string;
  image: string;
  to: string;
  ctaLabel: string;
}

/**
 * Placeholder examples for the rotating Student Work Showcase on /students.
 * Replace image URLs, titles, and credits with real student submissions.
 */
export const STUDENT_WORK_SHOWCASE: StudentShowcaseItem[] = [
  {
    id: 'visual-art',
    discipline: 'Visual Arts',
    title: 'Senior Folio Painting & Printmaking',
    studentCredit: 'Student Name (Placeholder)',
    yearGroup: 'Year 13 Visual Art',
    caption:
      'Placeholder showcase slot for NCEA Level 2 and 3 painting, photography, design, and sculpture boards from the annual Senior Art Exhibition.',
    image: WSC_MEDIA.visualArtExhibition,
    to: '/student-life/arts',
    ctaLabel: 'Explore The Arts',
  },
  {
    id: 'dance-performance',
    discipline: 'Performing Arts',
    title: 'WSCW Dance Showcase Choreography',
    studentCredit: 'Choreography Ensemble (Placeholder)',
    yearGroup: 'Senior Dance',
    caption:
      'Placeholder showcase slot highlighting original student choreography, TAPAC theatre productions, and kapa haka performances.',
    image: WSC_MEDIA.danceShowcase,
    to: '/student-life/arts',
    ctaLabel: 'Arts & TAPAC',
  },
  {
    id: 'music-recording',
    discipline: 'Music & Sound',
    title: 'Original Bands & Music Month Sessions',
    studentCredit: 'Student Band (Placeholder)',
    yearGroup: 'Year 11 to 13 Music',
    caption:
      'Placeholder showcase slot for Smokefreerockquest sets, lunchtime concerts, and original student studio recordings.',
    image: WSC_MEDIA.musicMonth,
    to: '/student-life/arts',
    ctaLabel: 'Music at Springs',
  },
  {
    id: 'architecture-design',
    discipline: 'Design & Technology',
    title: 'Sustainable Spatial & Product Design',
    studentCredit: 'Student Designer (Placeholder)',
    yearGroup: 'Year 12 Design & Visual Communication',
    caption:
      'Placeholder showcase slot for DVC architectural models, digital technology builds, textiles, and hard materials projects.',
    image: WSC_MEDIA.campusExterior3,
    to: '/learning/courses/year-12',
    ctaLabel: 'View Senior Courses',
  },
  {
    id: 'writing-library',
    discipline: 'Writing & Media',
    title: 'Student Film, Journalism & Short Fiction',
    studentCredit: 'Student Writer (Placeholder)',
    yearGroup: 'Year 10 to 13 English & Media',
    caption:
      'Placeholder showcase slot for short films, student zines, Library Week anthologies, and creative writing prizes.',
    image: WSC_MEDIA.libraryWeek,
    to: '/students/library',
    ctaLabel: 'Visit Library Hub',
  },
];

export interface HouseContact {
  house: string;
  accent: string;
  leaders: Array<{
    name: string;
    scope: string;
    email: string;
  }>;
}

export const HOUSE_CONTACTS: HouseContact[] = [
  {
    house: 'Ātea',
    accent: '#0A6E3B',
    leaders: [
      { name: 'Max Lloyd-Bell', scope: 'Year 9 & Year 11', email: 'lloyd-bellm@wsc.school.nz' },
      { name: 'Clare Smith', scope: 'Year 10 & Year 12', email: 'smithc@wsc.school.nz' },
    ],
  },
  {
    house: 'Kāpura',
    accent: '#B54B27',
    leaders: [
      { name: 'Danielle Teleiai', scope: 'Year 9 & Year 11', email: 'teleiaid@wsc.school.nz' },
      { name: 'Gilly Luxton', scope: 'Year 10 & Year 12', email: 'luxtong@wsc.school.nz' },
    ],
  },
  {
    house: 'Moana',
    accent: '#1E6482',
    leaders: [
      { name: 'Charlotte Collins', scope: 'Year 9 & Year 11', email: 'collinsc@wsc.school.nz' },
      { name: 'Shannon Dowdall', scope: 'Year 10 & Year 12', email: 'dowdalls@wsc.school.nz' },
    ],
  },
  {
    house: 'Oranga',
    accent: '#C9961E',
    leaders: [
      {
        name: 'Koea Kaka',
        scope: 'Waimarie, Waihanga, Waipuna Tahi & Waipuna Toru (Juniors)',
        email: 'kakak@wsc.school.nz',
      },
      {
        name: 'Thomas Murray',
        scope: 'Waiata, Wairua, Waipuna Rua & Waipuna Toru (Seniors)',
        email: 'murrayt@wsc.school.nz',
      },
    ],
  },
  {
    house: 'Whenua',
    accent: '#2B6E4F',
    leaders: [
      { name: 'Danielle Lee', scope: 'Year 9 & Year 11', email: 'leed@wsc.school.nz' },
      { name: 'Asia Kennedy', scope: 'Year 10 & Year 12', email: 'kennedya@wsc.school.nz' },
    ],
  },
];

export const COUNSELLORS = [
  { name: 'Sue Poupouare', email: 'poupouares@wsc.school.nz' },
  { name: 'Katrina Johnson', email: 'johnsonk@wsc.school.nz' },
  { name: 'Leisa Munro', email: 'munrol@wsc.school.nz' },
  { name: 'Alex Escobar', email: 'esobara@wsc.school.nz' },
];
