import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Calendar } from 'lucide-react';
import { HeroVideo } from '../components/HeroVideo';
import { EASE_SMOOTH, ParallaxImage, Reveal, StaggerGrid, StaggerItem } from '../components/Motion';
import { WSC_MEDIA } from '../config/media';
import { EXTERNAL_SERVICES } from '../config/navigation';
import newsPosts from '../data/newsPosts.json';

const UPCOMING_EVENTS = [
  { month: 'DEC', day: '07', title: 'Board hui from 5pm in the staffroom', time: '5:00 pm' },
  { month: 'DEC', day: '07', title: 'WSCW Beach Day', time: 'All day' },
  { month: 'DEC', day: '08', title: 'Junior Prizegiving at 10am', time: '10:00 am' },
  { month: 'DEC', day: '08', title: 'Term 4 Ends', time: 'End of Year' },
];

const CURRICULUM_YEARS = [
  {
    id: 'y9',
    label: 'Year 9',
    subjects: 33,
    headline: 'Core foundations alongside languages, technology and arts rotations',
    description:
      'Students build strong foundations in English, Mathematics, Science and Social Studies while exploring half-year language and technology courses and term-long arts rotations.',
    to: '/learning/courses/year-9',
    image: WSC_MEDIA.campusExterior2,
  },
  {
    id: 'y10',
    label: 'Year 10',
    subjects: 39,
    headline: 'Broadening curiosity and preparing for NCEA literacy and numeracy',
    description:
      'Expanding academic choice across 39 junior courses designed to deepen critical thinking, creative practice, and readiness for senior pathways.',
    to: '/learning/courses/year-10',
    image: WSC_MEDIA.volcanoHikoi,
  },
  {
    id: 'y11',
    label: 'Year 11',
    subjects: 28,
    headline: 'Foundational senior learning built for depth over rote assessment',
    description:
      '28 Year 11 courses establishing the academic confidence, inquiry skills, and subject mastery needed for NCEA Level 2 and beyond.',
    to: '/learning/courses/year-11',
    image: WSC_MEDIA.libraryWeek,
  },
  {
    id: 'y12',
    label: 'Year 12',
    subjects: 38,
    headline: 'NCEA Level 2 specialisation across academic, creative and vocational pathways',
    description:
      '38 specialist courses spanning sciences, humanities, visual and performing arts, digital technologies, Gateway, and tertiary preparation.',
    to: '/learning/courses/year-12',
    image: WSC_MEDIA.visualArtExhibition,
  },
  {
    id: 'y13',
    label: 'Year 13',
    subjects: 39,
    headline: 'NCEA Level 3, University Entrance and New Zealand Scholarship',
    description:
      '39 pre-university courses opening doors to competitive tertiary study, creative industries, apprenticeships, and global opportunities.',
    to: '/learning/courses/year-13',
    image: WSC_MEDIA.danceShowcase,
  },
];

function SectionEyebrow({ children }: { children: string }) {
  return (
    <div className="inline-flex items-center gap-2.5 mb-3">
      <span className="h-[2px] w-5 bg-[#D9AC26]" aria-hidden="true" />
      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0A6E3B]">
        {children}
      </span>
    </div>
  );
}

export function HomePage() {
  const [activeYearId, setActiveYearId] = useState('y9');
  const activeYear = CURRICULUM_YEARS.find((y) => y.id === activeYearId) || CURRICULUM_YEARS[0];
  const latestNews = (newsPosts as any[]).slice(0, 3);
  const navigate = useNavigate();

  useEffect(() => {
    if (sessionStorage.getItem('wsc_path_chosen') !== '1') {
      navigate('/', { replace: true });
      return;
    }
    document.title = 'Western Springs College | Ngā Puna o Waiōrea';
  }, [navigate]);

  return (
    <div className="bg-[#F1F3EE]">
      {/* 1. CINEMATIC AERIAL DRONE VIDEO HERO */}
      <HeroVideo />

      {/* 2. WELCOME TO SPRINGS */}
      <section id="welcome-springs" className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12 py-14 sm:py-22 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-14 lg:gap-16 items-center">
          <Reveal className="lg:col-span-6">
            <SectionEyebrow>Nau Mai, Haere Mai</SectionEyebrow>
            <h2 className="font-display text-[1.75rem] sm:text-4xl lg:text-[2.95rem] font-bold leading-[1.1] text-[#0B261A]">
              A school like no other, built as a{' '}
              <span className="text-[#0A6E3B]">waka hourua</span>
            </h2>

            <div className="mt-7 space-y-4 text-[#34423A] text-[1.02rem] leading-[1.82]">
              <p>
                Western Springs College, known to those who teach and learn here as &lsquo;Springs&rsquo;,
                is an educational environment where students can discover and develop unique personal
                strengths that allow them to share in the building of a just and sustainable society.
              </p>
              <p>
                Our college occupies a special place in New Zealand&apos;s educational landscape. We
                characterise ourselves as a &lsquo;waka hourua&rsquo;, a double hulled canoe of
                English medium and Māori immersion education.
              </p>
              <p>
                We encourage academic achievement not as a prize fight, but because it opens doors that
                allow our students to follow any pathway they choose. Our school has completed the
                largest rebuild in the history of New Zealand secondary education, a truly exceptional
                piece of architecture designed to change the way we think about pre-university learning.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                to="/about/principals-welcome"
                className="group inline-flex items-center gap-2 rounded-full bg-[#0A6E3B] hover:bg-[#0B261A] text-[#F9FAF7] px-6 py-3 text-sm font-semibold transition-colors"
              >
                Principal&apos;s Welcome
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/about/our-story"
                className="inline-flex items-center rounded-full bg-[#F9FAF7] hover:bg-[#E6EDE8] text-[#0B261A] px-5 py-3 text-sm font-semibold shadow-[0_0_0_1px_rgba(11,38,26,0.07)] transition-colors"
              >
                Our Story
              </Link>
              <Link
                to="/about/values"
                className="inline-flex items-center rounded-full bg-[#F9FAF7] hover:bg-[#EFE9C8] text-[#0B261A] px-5 py-3 text-sm font-semibold shadow-[0_0_0_1px_rgba(11,38,26,0.07)] transition-colors"
              >
                Our Values
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <ParallaxImage
              src={WSC_MEDIA.campusMain}
              alt="Western Springs College rebuilt campus architecture"
              aspect="aspect-[4/3]"
              className="rounded-2xl shadow-[0_24px_60px_-20px_rgba(11,38,26,0.22)]"
            />
          </Reveal>
        </div>
      </section>

      {/* 3. CAMPUS, ARTS & SPORT SHOWCASE */}
      <section className="bg-[#E6EDE8] py-14 sm:py-22 lg:py-32">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
            <div>
              <SectionEyebrow>Campus and Student Life</SectionEyebrow>
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0B261A]">
                Designed for learning, arts and belonging
              </h2>
            </div>
            <Link
              to="/about/our-campus"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#0A6E3B] hover:text-[#0B261A] transition-colors"
            >
              Tour our campus
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <StaggerItem className="md:col-span-7">
              <Link
                to="/about/our-campus"
                className="group relative block aspect-[16/10] rounded-2xl overflow-hidden bg-[#0B261A] shadow-lg"
              >
                <img
                  src={WSC_MEDIA.campusExterior3}
                  alt="Western Springs College modern campus architecture"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-104"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B261A]/88 via-[#0B261A]/18 to-transparent p-7 flex flex-col justify-end">
                  <span className="text-xs font-semibold text-[#EED06B]">Architecture</span>
                  <h3 className="font-display text-2xl font-bold text-[#F4F5F0] mt-1">
                    Ken Havill Centre &amp; Campus
                  </h3>
                </div>
              </Link>
            </StaggerItem>

            <StaggerItem className="md:col-span-5">
              <Link
                to="/student-life/arts"
                className="group relative block aspect-[16/10] md:aspect-auto md:h-full rounded-2xl overflow-hidden bg-[#0B261A] shadow-lg"
              >
                <img
                  src={WSC_MEDIA.danceShowcase}
                  alt="Western Springs College Dance Showcase"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-104"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B261A]/88 via-[#0B261A]/18 to-transparent p-7 flex flex-col justify-end">
                  <span className="text-xs font-semibold text-[#EED06B]">Performing Arts</span>
                  <h3 className="font-display text-2xl font-bold text-[#F4F5F0] mt-1">
                    The Arts &amp; TAPAC
                  </h3>
                </div>
              </Link>
            </StaggerItem>

            <StaggerItem className="md:col-span-5">
              <Link
                to="/student-life/sport"
                className="group relative block aspect-[4/3] rounded-2xl overflow-hidden bg-[#0B261A] shadow-lg"
              >
                <img
                  src={WSC_MEDIA.sportsAwards}
                  alt="Western Springs College Sport"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-104"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B261A]/88 via-[#0B261A]/18 to-transparent p-7 flex flex-col justify-end">
                  <span className="text-xs font-semibold text-[#EED06B]">Athletics</span>
                  <h3 className="font-display text-xl font-bold text-[#F4F5F0] mt-1">Sport at Springs</h3>
                </div>
              </Link>
            </StaggerItem>

            <StaggerItem className="md:col-span-7">
              <Link
                to="/student-life/arts"
                className="group relative block aspect-[4/3] md:aspect-auto md:h-full rounded-2xl overflow-hidden bg-[#0B261A] shadow-lg"
              >
                <img
                  src={WSC_MEDIA.visualArtExhibition}
                  alt="Western Springs College Senior Art Exhibition 2026"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-104"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B261A]/88 via-[#0B261A]/18 to-transparent p-7 flex flex-col justify-end">
                  <span className="text-xs font-semibold text-[#EED06B]">Visual Arts</span>
                  <h3 className="font-display text-xl font-bold text-[#F4F5F0] mt-1">
                    Senior Exhibition &amp; Studio Practice
                  </h3>
                </div>
              </Link>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* 4. CURRICULUM EXPLORER (YEARS 9 TO 13) */}
      <section className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12 py-14 sm:py-22 lg:py-32">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-10">
          <div>
            <SectionEyebrow>Curriculum</SectionEyebrow>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0B261A]">
              177 courses across Years 9 to 13
            </h2>
          </div>

          <div className="flex items-center gap-1 rounded-full bg-[#E6EDE8] p-1.5 self-start max-w-full overflow-x-auto">
            {CURRICULUM_YEARS.map((yr) => {
              const isActive = yr.id === activeYearId;
              return (
                <button
                  key={yr.id}
                  type="button"
                  onClick={() => setActiveYearId(yr.id)}
                  className={`relative shrink-0 whitespace-nowrap px-3.5 sm:px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    isActive ? 'text-[#F9FAF7]' : 'text-[#4D5B53] hover:text-[#0B261A]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeYearTab"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#0A6E3B]"
                    />
                  )}
                  <span className="relative z-10">{yr.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeYear.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: EASE_SMOOTH }}
            className="surface-card grid grid-cols-1 lg:grid-cols-12 gap-10 items-center p-6 sm:p-10"
          >
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-semibold text-[#0A6E3B]">
                {activeYear.label} Course Handbook ({activeYear.subjects} subjects)
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B261A] leading-snug">
                {activeYear.headline}
              </h3>
              <p className="text-sm sm:text-base text-[#4D5B53] leading-relaxed">
                {activeYear.description}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to={activeYear.to}
                  className="group inline-flex items-center gap-2 rounded-full bg-[#0A6E3B] hover:bg-[#0B261A] text-[#F9FAF7] px-6 py-3 text-sm font-semibold transition-colors"
                >
                  Open {activeYear.label} Handbook
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/learning/senior-ncea"
                  className="inline-flex items-center rounded-full bg-[#E6EDE8] hover:bg-[#DCE7DF] text-[#0B261A] px-5 py-3 text-sm font-semibold transition-colors"
                >
                  NCEA Information
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-[#0B261A]">
                <img
                  src={activeYear.image}
                  alt={activeYear.headline}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* 5. LATEST NEWS, DATES & QUICK ACCESS */}
      <section className="bg-[#E6EDE8] py-14 sm:py-22 lg:py-32">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12 space-y-10 sm:space-y-14">
          <div>
            <Reveal className="flex items-end justify-between gap-4 mb-7 sm:mb-10">
              <div>
                <SectionEyebrow>Springs Journal</SectionEyebrow>
                <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0B261A]">
                  Latest News
                </h2>
              </div>
              <Link
                to="/news"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A6E3B] hover:text-[#0B261A]"
              >
                All News
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>

            <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {latestNews.map((post) => (
                <StaggerItem key={post.id}>
                  <Link
                    to={`/news/${post.slug}`}
                    className="group surface-card surface-card-hover overflow-hidden flex flex-col h-full"
                  >
                    {post.featuredImage && (
                      <div className="aspect-[16/10] overflow-hidden bg-[#DCE7DF]">
                        <img
                          src={post.featuredImage}
                          alt={post.title}
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-104"
                          loading="lazy"
                        />
                      </div>
                    )}
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-xs font-semibold text-[#0A6E3B]">{post.date.slice(0, 10)}</p>
                        <h3 className="font-display text-lg font-bold text-[#0B261A] group-hover:text-[#0A6E3B] mt-1.5 leading-snug transition-colors">
                          {post.title}
                        </h3>
                        <p className="mt-2 text-sm text-[#4D5B53] line-clamp-2 leading-relaxed">
                          {post.excerpt}
                        </p>
                      </div>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A6E3B]">
                        Read story
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <Reveal className="lg:col-span-7 surface-card p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-[#0A6E3B]" />
                    <h2 className="font-display text-xl font-bold text-[#0B261A]">Upcoming Dates</h2>
                  </div>
                  <Link to="/students/events" className="text-xs font-semibold text-[#0A6E3B] hover:underline">
                    Full Calendar
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {UPCOMING_EVENTS.map((ev) => (
                    <Link
                      key={ev.title}
                      to="/students/events"
                      className="group flex items-center gap-3.5 rounded-xl bg-[#F1F3EE] hover:bg-[#EFE9C8]/75 p-3.5 transition-colors"
                    >
                      <div className="w-12 shrink-0 rounded-lg bg-[#F9FAF7] text-center py-2 shadow-[0_0_0_1px_rgba(11,38,26,0.06)]">
                        <span className="block text-[10px] font-bold uppercase text-[#0A6E3B]">{ev.month}</span>
                        <span className="block font-display text-lg font-bold leading-none text-[#0B261A] mt-0.5">
                          {ev.day}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-semibold text-[#0B261A] truncate">{ev.title}</h3>
                        <p className="text-xs text-[#4D5B53] mt-0.5">{ev.time}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5 rounded-2xl bg-[#0B261A] text-[#F4F5F0] p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-[#EED06B]">Whānau &amp; Students</p>
                <h2 className="font-display text-xl font-bold text-[#F4F5F0] mt-1.5">Quick Access</h2>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-2.5">
                <Link
                  to="/students"
                  className="col-span-2 inline-flex items-center justify-between rounded-xl bg-[#0A6E3B] hover:bg-[#0D8547] px-4 py-3 text-xs font-semibold text-[#F9FAF7] transition-colors"
                >
                  <span>Student Hub (Daily Apps, NCEA &amp; What&apos;s On)</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#EED06B]" />
                </Link>
                <a
                  href={EXTERNAL_SERVICES.parentStudentPortal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between rounded-xl bg-white/8 hover:bg-[#0A6E3B] px-4 py-3 text-xs font-medium text-[#F4F5F0] transition-colors"
                >
                  <span>School Portal</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#EED06B]" />
                </a>
                <Link
                  to="/news/daily-notices"
                  className="inline-flex items-center justify-between rounded-xl bg-white/8 hover:bg-[#0A6E3B] px-4 py-3 text-xs font-medium text-[#F4F5F0] transition-colors"
                >
                  <span>Daily Notices</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#EED06B]" />
                </Link>
                <Link
                  to="/student-life/kindo-payments"
                  className="inline-flex items-center justify-between rounded-xl bg-white/8 hover:bg-[#0A6E3B] px-4 py-3 text-xs font-medium text-[#F4F5F0] transition-colors"
                >
                  <span>Kindo Shop</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#EED06B]" />
                </Link>
                <Link
                  to="/student-life/whanau-information"
                  className="inline-flex items-center justify-between rounded-xl bg-white/8 hover:bg-[#0A6E3B] px-4 py-3 text-xs font-medium text-[#F4F5F0] transition-colors"
                >
                  <span>Whānau Info</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#EED06B]" />
                </Link>
                <Link
                  to="/student-life/bell-times"
                  className="inline-flex items-center justify-between rounded-xl bg-white/8 hover:bg-[#0A6E3B] px-4 py-3 text-xs font-medium text-[#F4F5F0] transition-colors"
                >
                  <span>Bell Times</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#EED06B]" />
                </Link>
                <Link
                  to="/student-life/campus-maps"
                  className="inline-flex items-center justify-between rounded-xl bg-white/8 hover:bg-[#0A6E3B] px-4 py-3 text-xs font-medium text-[#F4F5F0] transition-colors"
                >
                  <span>Campus Maps</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#EED06B]" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
