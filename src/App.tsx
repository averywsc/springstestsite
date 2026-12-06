import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes, Link } from 'react-router-dom';
import { Layout } from './components/Layout';
import { InitialLoader } from './components/InitialLoader';
import { ConceptWatermark } from './components/ConceptWatermark';
import { ScrollIndicator } from './components/ScrollIndicator';
import { GatewayPage } from './pages/GatewayPage';
import { HomePage } from './pages/HomePage';

const CourseBookPage = lazy(() => import('./pages/CourseBookPage').then((m) => ({ default: m.CourseBookPage })));
const StaffDirectoryPage = lazy(() => import('./pages/StaffDirectoryPage').then((m) => ({ default: m.StaffDirectoryPage })));
const BoardMeetingsPage = lazy(() => import('./pages/BoardMeetingsPage').then((m) => ({ default: m.BoardMeetingsPage })));
const SchoolBoardPage = lazy(() => import('./pages/SchoolBoardPage').then((m) => ({ default: m.SchoolBoardPage })));
const CampusMapsPage = lazy(() => import('./pages/CampusMapsPage').then((m) => ({ default: m.CampusMapsPage })));
const ProspectusPage = lazy(() => import('./pages/ProspectusPage').then((m) => ({ default: m.ProspectusPage })));
const NewsPage = lazy(() => import('./pages/NewsPage').then((m) => ({ default: m.NewsPage })));
const NewsArticlePage = lazy(() => import('./pages/NewsArticlePage').then((m) => ({ default: m.NewsArticlePage })));
const EventsPage = lazy(() => import('./pages/EventsPage').then((m) => ({ default: m.EventsPage })));
const InternationalHubPage = lazy(() => import('./pages/InternationalHubPage').then((m) => ({ default: m.InternationalHubPage })));
const StudentStoriesPage = lazy(() => import('./pages/StudentStoriesPage').then((m) => ({ default: m.StudentStoriesPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const ArtsPage = lazy(() => import('./pages/ArtsPage').then((m) => ({ default: m.ArtsPage })));
const SportPage = lazy(() => import('./pages/SportPage').then((m) => ({ default: m.SportPage })));
const EditorialContentPage = lazy(() => import('./pages/EditorialContentPage').then((m) => ({ default: m.EditorialContentPage })));

// Rebuilt WSCW Student Hub & Subpages
const StudentHomePage = lazy(() => import('./pages/students/StudentHomePage').then((m) => ({ default: m.StudentHomePage })));
const StudentEventsPage = lazy(() => import('./pages/students/StudentEventsPage').then((m) => ({ default: m.StudentEventsPage })));
const StudentNceaPage = lazy(() => import('./pages/students/StudentNceaPage').then((m) => ({ default: m.StudentNceaPage })));
const StudentHelpfulLinksPage = lazy(() => import('./pages/students/StudentHelpfulLinksPage').then((m) => ({ default: m.StudentHelpfulLinksPage })));
const StudentContactsPage = lazy(() => import('./pages/students/StudentContactsPage').then((m) => ({ default: m.StudentContactsPage })));
const StudentLibraryPage = lazy(() => import('./pages/students/StudentLibraryPage').then((m) => ({ default: m.StudentLibraryPage })));
const StudentLitNumPage = lazy(() => import('./pages/students/StudentLitNumPage').then((m) => ({ default: m.StudentLitNumPage })));
const StudentTeReoPage = lazy(() => import('./pages/students/StudentTeReoPage').then((m) => ({ default: m.StudentTeReoPage })));

function PageLoader() {
  return (
    <div className="mx-auto max-w-[1360px] px-8 py-24 text-center">
      <p className="text-xs font-semibold text-[#157A56]">Loading page...</p>
    </div>
  );
}

function NotFoundPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-24 text-center space-y-5">
      <p className="text-xs font-semibold text-[#157A56]">404 Page Not Found</p>
      <h1 className="font-display text-4xl font-bold text-[#111815]">We couldn&apos;t find that page</h1>
      <p className="text-sm text-[#526059] leading-relaxed">
        The link may have moved during the reconstruction of the Western Springs College website.
        Use the navigation bar, search, or return to the homepage below.
      </p>
      <div className="pt-3 flex flex-wrap justify-center gap-3">
        <Link to="/home" className="px-6 py-3 rounded-full bg-[#0B3D2E] text-white text-xs font-semibold">
          Return Home
        </Link>
        <Link to="/enrolment" className="px-6 py-3 rounded-full bg-[#EAF0EC] text-[#0B3D2E] text-xs font-semibold">
          Enrolment
        </Link>
        <Link to="/contact" className="px-6 py-3 rounded-full bg-[#F4F7F5] text-[#111815] text-xs font-semibold">
          Contact Us
        </Link>
      </div>
    </div>
  );
}

const routerBasename =
  import.meta.env.BASE_URL === '/' ? undefined : import.meta.env.BASE_URL.replace(/\/$/, '');

export default function App() {
  return (
    <BrowserRouter basename={routerBasename}>
      <InitialLoader />
      <ConceptWatermark />
      <ScrollIndicator />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Iconic Full-Screen Hongi Starting Gateway at Root `/` */}
          <Route path="/" element={<GatewayPage />} />
          <Route path="/gateway" element={<Navigate to="/" replace />} />

          {/* Standalone Calm New-Tab WSCW Student Hub & Subpages (No Main Site Navbar) */}
          <Route path="/students" element={<StudentHomePage />} />
          <Route path="/students/events" element={<StudentEventsPage />} />
          <Route path="/students/ncea" element={<StudentNceaPage />} />
          <Route path="/students/helpful-links" element={<StudentHelpfulLinksPage />} />
          <Route path="/students/key-contacts" element={<StudentContactsPage />} />
          <Route path="/students/library" element={<StudentLibraryPage />} />
          <Route path="/students/litnum-exams" element={<StudentLitNumPage />} />
          <Route path="/students/te-reo-maori" element={<StudentTeReoPage />} />
          <Route path="/student-hub" element={<Navigate to="/students" replace />} />

          <Route element={<Layout />}>
            {/* Main Western Springs College Homepage */}
            <Route path="/home" element={<HomePage />} />

            {/* About Our School */}
            <Route path="/about/principals-welcome" element={<EditorialContentPage pageKey="principal-welcome" />} />
            <Route path="/about/our-story" element={<EditorialContentPage pageKey="our-story" />} />
            <Route path="/about/values" element={<EditorialContentPage pageKey="values" />} />
            <Route path="/about/our-people" element={<StaffDirectoryPage />} />
            <Route path="/about/our-campus" element={<EditorialContentPage pageKey="facilities" />} />
            <Route path="/about/ero-reports" element={<EditorialContentPage pageKey="ero-reports" />} />
            <Route path="/about/rebuild-news" element={<EditorialContentPage pageKey="our-new-school-news" />} />
            <Route
              path="/about/rebuild-plans"
              element={<EditorialContentPage pageKey="aucklands-western-springs-college-79-million-rebuild-plans-revealed" />}
            />

            {/* Co-Governance & Policies */}
            <Route path="/governance/school-board" element={<SchoolBoardPage />} />
            <Route path="/governance/board-meetings" element={<BoardMeetingsPage />} />
            <Route path="/governance/mission-statement" element={<EditorialContentPage pageKey="charter" />} />
            <Route path="/governance/strategic-plan" element={<EditorialContentPage pageKey="strategic-plan" />} />
            <Route path="/governance/annual-and-strategic-plan" element={<EditorialContentPage pageKey="annual-and-strategic-plan" />} />
            <Route path="/policies" element={<EditorialContentPage pageKey="our-policies" />} />

            {/* Enrolment */}
            <Route path="/enrolment" element={<EditorialContentPage pageKey="enrolment" />} />
            <Route path="/enrolment/prospectus" element={<ProspectusPage />} />
            <Route path="/enrolment/byod" element={<EditorialContentPage pageKey="byod" />} />

            {/* International */}
            <Route path="/international" element={<InternationalHubPage />} />
            <Route path="/international/student-stories" element={<StudentStoriesPage />} />
            <Route path="/international/support-contacts" element={<EditorialContentPage pageKey="international-support-contacts" />} />
            <Route path="/international/procedures-and-policies" element={<EditorialContentPage pageKey="procedures-policies" />} />

            {/* Teaching & Learning + All 5 Course Books (177 Subjects) */}
            <Route path="/learning/philosophy" element={<EditorialContentPage pageKey="learning-philosophy" />} />
            <Route path="/learning/learning-support" element={<EditorialContentPage pageKey="learning-support-department" />} />
            <Route path="/learning/library" element={<EditorialContentPage pageKey="library" />} />
            <Route path="/learning/results" element={<EditorialContentPage pageKey="results" />} />
            <Route
              path="/learning/learner-reports"
              element={<EditorialContentPage pageKey="what-the-learner-report-effort-organisation-and-conduct-grades-mean" />}
            />
            <Route path="/learning/ncea-and-scholarships" element={<EditorialContentPage pageKey="ncea-scholarships" />} />
            <Route path="/learning/senior-ncea" element={<EditorialContentPage pageKey="senior-ncea-course-information" />} />
            <Route path="/learning/courses/year-9" element={<CourseBookPage bookSlug="year-9-course-selection" />} />
            <Route path="/learning/courses/year-10" element={<CourseBookPage bookSlug="year-10-course-selection" />} />
            <Route path="/learning/courses/year-11" element={<CourseBookPage bookSlug="year-11-course-book" />} />
            <Route path="/learning/courses/year-12" element={<CourseBookPage bookSlug="year-12-ncea-level-2-course-book" />} />
            <Route path="/learning/courses/year-13" element={<CourseBookPage bookSlug="year-13-ncea-level-3-course-book" />} />

            {/* Student Life */}
            <Route path="/student-life/whanau-information" element={<EditorialContentPage pageKey="key-information-for-whanau" />} />
            <Route path="/student-life/life-at-springs" element={<EditorialContentPage pageKey="life-at-springs" />} />
            <Route path="/student-life/campus-maps" element={<CampusMapsPage />} />
            <Route path="/student-life/bell-times" element={<EditorialContentPage pageKey="timetables" />} />
            <Route path="/student-life/student-support" element={<EditorialContentPage pageKey="student-support" />} />
            <Route path="/student-life/guidance-and-counselling" element={<EditorialContentPage pageKey="guidance-and-counselling" />} />
            <Route path="/student-life/sport" element={<SportPage />} />
            <Route path="/student-life/arts" element={<ArtsPage />} />
            <Route path="/student-life/kindo-payments" element={<EditorialContentPage pageKey="kindo-school-shop" />} />
            <Route
              path="/student-life/school-app"
              element={<EditorialContentPage pageKey="download-the-wsc-and-npow-mobile-school-app-2" />}
            />
            <Route path="/student-life/houses" element={<EditorialContentPage pageKey="houses" />} />

            {/* News, Newsletters & Events */}
            <Route path="/news" element={<NewsPage />} />
            <Route path="/news/newsletter-issues" element={<EditorialContentPage pageKey="newsletter-issues" />} />
            <Route path="/news/newsletters" element={<EditorialContentPage pageKey="newsletters" />} />
            <Route path="/news/daily-notices" element={<EditorialContentPage pageKey="daily-notices" />} />
            <Route path="/news/:slug" element={<NewsArticlePage />} />
            <Route path="/events" element={<EventsPage />} />

            {/* Community */}
            <Route path="/community/gift-a-scholarship" element={<EditorialContentPage pageKey="gift-a-scholarship" />} />
            <Route path="/community/donate" element={<EditorialContentPage pageKey="donate" />} />
            <Route path="/community/alumni-and-friends" element={<EditorialContentPage pageKey="alumni-and-friends" />} />
            <Route path="/community/parents-action-group" element={<EditorialContentPage pageKey="parents-action-group" />} />

            {/* Contact */}
            <Route path="/contact" element={<ContactPage />} />

            {/* Legacy WordPress Slug Redirects (100% URL backwards compatibility) */}
            <Route path="/western-springs-college-2" element={<Navigate to="/home" replace />} />
            <Route path="/principal-welcome" element={<Navigate to="/about/principals-welcome" replace />} />
            <Route path="/our-story" element={<Navigate to="/about/our-story" replace />} />
            <Route path="/values" element={<Navigate to="/about/values" replace />} />
            <Route path="/our-people" element={<Navigate to="/about/our-people" replace />} />
            <Route path="/facilities" element={<Navigate to="/about/our-campus" replace />} />
            <Route path="/ero-reports" element={<Navigate to="/about/ero-reports" replace />} />
            <Route path="/our-new-school-news" element={<Navigate to="/about/rebuild-news" replace />} />
            <Route
              path="/aucklands-western-springs-college-79-million-rebuild-plans-revealed"
              element={<Navigate to="/about/rebuild-plans" replace />}
            />
            <Route path="/school-board" element={<Navigate to="/governance/school-board" replace />} />
            <Route path="/bot-meeting-minutes" element={<Navigate to="/governance/board-meetings" replace />} />
            <Route path="/charter" element={<Navigate to="/governance/mission-statement" replace />} />
            <Route path="/strategic-plan" element={<Navigate to="/governance/strategic-plan" replace />} />
            <Route path="/annual-and-strategic-plan" element={<Navigate to="/governance/annual-and-strategic-plan" replace />} />
            <Route path="/our-policies" element={<Navigate to="/policies" replace />} />
            <Route path="/wsc-prospectus" element={<Navigate to="/enrolment/prospectus" replace />} />
            <Route path="/byod" element={<Navigate to="/enrolment/byod" replace />} />
            <Route path="/international-enrolment" element={<Navigate to="/international" replace />} />
            <Route path="/student-stories" element={<Navigate to="/international/student-stories" replace />} />
            <Route path="/international-support-contacts" element={<Navigate to="/international/support-contacts" replace />} />
            <Route path="/procedures-policies" element={<Navigate to="/international/procedures-and-policies" replace />} />
            <Route path="/learning-philosophy" element={<Navigate to="/learning/philosophy" replace />} />
            <Route path="/learning-support-department" element={<Navigate to="/learning/learning-support" replace />} />
            <Route path="/library" element={<Navigate to="/learning/library" replace />} />
            <Route path="/results" element={<Navigate to="/learning/results" replace />} />
            <Route
              path="/what-the-learner-report-effort-organisation-and-conduct-grades-mean"
              element={<Navigate to="/learning/learner-reports" replace />}
            />
            <Route path="/ncea-scholarships" element={<Navigate to="/learning/ncea-and-scholarships" replace />} />
            <Route path="/senior-ncea-course-information" element={<Navigate to="/learning/senior-ncea" replace />} />
            <Route path="/year-9-course-selection" element={<Navigate to="/learning/courses/year-9" replace />} />
            <Route path="/year-10-course-selection" element={<Navigate to="/learning/courses/year-10" replace />} />
            <Route path="/year-11-course-book" element={<Navigate to="/learning/courses/year-11" replace />} />
            <Route path="/year-12-ncea-level-2-course-book" element={<Navigate to="/learning/courses/year-12" replace />} />
            <Route path="/year-13-ncea-level-3-course-book" element={<Navigate to="/learning/courses/year-13" replace />} />
            <Route path="/key-information-for-whanau" element={<Navigate to="/student-life/whanau-information" replace />} />
            <Route path="/life-at-springs" element={<Navigate to="/student-life/life-at-springs" replace />} />
            <Route path="/finding-your-way-around" element={<Navigate to="/student-life/campus-maps" replace />} />
            <Route path="/timetables" element={<Navigate to="/student-life/bell-times" replace />} />
            <Route path="/student-support" element={<Navigate to="/student-life/student-support" replace />} />
            <Route path="/guidance-and-counselling" element={<Navigate to="/student-life/guidance-and-counselling" replace />} />
            <Route path="/western-springs-college-sport" element={<Navigate to="/student-life/sport" replace />} />
            <Route path="/arts" element={<Navigate to="/student-life/arts" replace />} />
            <Route path="/arts-news" element={<Navigate to="/news?category=arts-news" replace />} />
            <Route path="/kindo-school-shop" element={<Navigate to="/student-life/kindo-payments" replace />} />
            <Route path="/houses" element={<Navigate to="/student-life/houses" replace />} />
            <Route path="/newsletter-issues" element={<Navigate to="/news/newsletter-issues" replace />} />
            <Route path="/newsletters" element={<Navigate to="/news/newsletters" replace />} />
            <Route path="/daily-notices" element={<Navigate to="/news/daily-notices" replace />} />
            <Route path="/wsc-calendar-2" element={<Navigate to="/events" replace />} />
            <Route path="/wsc-calendar" element={<Navigate to="/events" replace />} />
            <Route path="/calendar" element={<Navigate to="/events" replace />} />
            <Route path="/gift-a-scholarship" element={<Navigate to="/community/gift-a-scholarship" replace />} />
            <Route path="/donate" element={<Navigate to="/community/donate" replace />} />
            <Route path="/alumni-and-friends" element={<Navigate to="/community/alumni-and-friends" replace />} />
            <Route path="/parents-action-group" element={<Navigate to="/community/parents-action-group" replace />} />
            <Route path="/contact-us" element={<Navigate to="/contact" replace />} />
            <Route path="/cart" element={<Navigate to="/student-life/kindo-payments" replace />} />
            <Route path="/checkout" element={<Navigate to="/student-life/kindo-payments" replace />} />
            <Route path="/sample-page" element={<Navigate to="/about/our-story" replace />} />

            {/* Catch-all 404 */}
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
