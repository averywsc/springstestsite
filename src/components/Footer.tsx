import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { EXTERNAL_SERVICES } from '../config/navigation';

export function Footer() {
  return (
    <footer className="bg-[#0B1F17] text-white">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 pt-20 pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold text-[#F5DC8E] mb-2">
              Te Kura Tuarua o Te Waiōrea
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-snug">
              Western Springs College
            </h2>
            <p className="mt-4 text-sm text-white/75 leading-relaxed max-w-sm">
              A double hulled canoe of English medium and Māori immersion secondary education in
              Auckland, nurturing individuality, academic excellence, creativity, and community.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <Link
                to="/"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 px-4 py-2 text-xs font-medium text-white transition-colors"
              >
                Choose Your Path
              </Link>
              <a
                href={EXTERNAL_SERVICES.waiorea}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#D4A72C]/20 hover:bg-[#D4A72C]/35 px-4 py-2 text-xs font-medium text-[#F5DC8E] transition-colors"
              >
                Ngā Puna o Waiōrea
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8 text-sm">
            <div>
              <h3 className="text-xs font-semibold text-[#F5DC8E] mb-4">Our College</h3>
              <ul className="space-y-2.5 text-white/75">
                <li><Link to="/about/principals-welcome" className="hover:text-white transition-colors">Principal&apos;s Welcome</Link></li>
                <li><Link to="/about/our-story" className="hover:text-white transition-colors">Our Story</Link></li>
                <li><Link to="/about/values" className="hover:text-white transition-colors">Values</Link></li>
                <li><Link to="/about/our-people" className="hover:text-white transition-colors">Our People</Link></li>
                <li><Link to="/about/our-campus" className="hover:text-white transition-colors">Our Campus</Link></li>
                <li><Link to="/about/ero-reports" className="hover:text-white transition-colors">ERO Reports</Link></li>
                <li><Link to="/governance/school-board" className="hover:text-white transition-colors">School Board</Link></li>
                <li><Link to="/governance/board-meetings" className="hover:text-white transition-colors">Board Meetings</Link></li>
                <li><Link to="/policies" className="hover:text-white transition-colors">Our Policies</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-[#F5DC8E] mb-4">Learning</h3>
              <ul className="space-y-2.5 text-white/75">
                <li><Link to="/learning/philosophy" className="hover:text-white transition-colors">Teaching &amp; Learning</Link></li>
                <li><Link to="/learning/courses/year-9" className="hover:text-white transition-colors">Year 9 Courses</Link></li>
                <li><Link to="/learning/courses/year-10" className="hover:text-white transition-colors">Year 10 Courses</Link></li>
                <li><Link to="/learning/courses/year-11" className="hover:text-white transition-colors">Year 11 Course Book</Link></li>
                <li><Link to="/learning/courses/year-12" className="hover:text-white transition-colors">Year 12 (NCEA L2)</Link></li>
                <li><Link to="/learning/courses/year-13" className="hover:text-white transition-colors">Year 13 (NCEA L3)</Link></li>
                <li><Link to="/learning/senior-ncea" className="hover:text-white transition-colors">Senior NCEA Info</Link></li>
                <li><Link to="/learning/results" className="hover:text-white transition-colors">Results &amp; Scholarships</Link></li>
                <li><Link to="/learning/library" className="hover:text-white transition-colors">Library</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-[#F5DC8E] mb-4">Student Life</h3>
              <ul className="space-y-2.5 text-white/75">
                <li><Link to="/students" className="hover:text-white transition-colors font-medium text-[#F5DC8E]">Student Hub</Link></li>
                <li><Link to="/students/ncea" className="hover:text-white transition-colors">NCEA &amp; NZQA Guide</Link></li>
                <li><Link to="/students/events" className="hover:text-white transition-colors">School-Wide Events</Link></li>
                <li><Link to="/student-life/whanau-information" className="hover:text-white transition-colors">Whānau Information</Link></li>
                <li><Link to="/student-life/life-at-springs" className="hover:text-white transition-colors">Life at Springs</Link></li>
                <li><Link to="/student-life/campus-maps" className="hover:text-white transition-colors">Campus Maps</Link></li>
                <li><Link to="/student-life/bell-times" className="hover:text-white transition-colors">Bell Times</Link></li>
                <li><Link to="/enrolment/byod" className="hover:text-white transition-colors">BYOD</Link></li>
                <li><Link to="/student-life/student-support" className="hover:text-white transition-colors">Student Support</Link></li>
                <li><Link to="/student-life/guidance-and-counselling" className="hover:text-white transition-colors">Guidance &amp; Counselling</Link></li>
                <li><Link to="/student-life/sport" className="hover:text-white transition-colors">Sport</Link></li>
                <li><Link to="/student-life/arts" className="hover:text-white transition-colors">The Arts &amp; TAPAC</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-[#F5DC8E] mb-4">Portals &amp; Community</h3>
              <ul className="space-y-2.5 text-white/75">
                <li><Link to="/enrolment" className="hover:text-white transition-colors">Enrolment</Link></li>
                <li><Link to="/international" className="hover:text-white transition-colors">International</Link></li>
                <li><Link to="/news" className="hover:text-white transition-colors">College News</Link></li>
                <li><Link to="/events" className="hover:text-white transition-colors">Events Calendar</Link></li>
                <li><Link to="/news/daily-notices" className="hover:text-white transition-colors">Daily Notices</Link></li>
                <li><Link to="/community/alumni-and-friends" className="hover:text-white transition-colors">Alumni &amp; Friends</Link></li>
                <li><Link to="/community/parents-action-group" className="hover:text-white transition-colors">Parents Action Group</Link></li>
                <li><Link to="/community/gift-a-scholarship" className="hover:text-white transition-colors">Gift a Scholarship</Link></li>
                <li>
                  <a
                    href={EXTERNAL_SERVICES.parentStudentPortal}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#F5DC8E] transition-colors"
                  >
                    School.kiwi Portal <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Contact Bar inside Soft Rounded Pill Container */}
        <div className="rounded-2xl bg-white/6 px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-white/80">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-[#F5DC8E]" />
              100 Motions Rd, Western Springs, Auckland 1022, New Zealand
            </span>
            <a href="tel:+6498156730" className="inline-flex items-center gap-2 hover:text-white">
              <Phone className="h-3.5 w-3.5 text-[#F5DC8E]" />
              +64 9 815 6730
            </a>
            <a href="mailto:admin@wsc.school.nz" className="inline-flex items-center gap-2 hover:text-white">
              <Mail className="h-3.5 w-3.5 text-[#F5DC8E]" />
              admin@wsc.school.nz
            </a>
          </div>

          <div className="flex items-center gap-5">
            <a href={EXTERNAL_SERVICES.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-[#F5DC8E] transition-colors">
              Facebook
            </a>
            <a href={EXTERNAL_SERVICES.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-[#F5DC8E] transition-colors">
              Instagram
            </a>
            <a href={EXTERNAL_SERVICES.yearbook} target="_blank" rel="noopener noreferrer" className="hover:text-[#F5DC8E] transition-colors">
              Yearbook
            </a>
            <Link to="/contact" className="hover:text-[#F5DC8E] transition-colors">
              Contact Us
            </Link>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <p className="text-[11px] text-[#D4E3D8]/50">
            Concept built by Avery Beuth :)
          </p>
        </div>
      </div>
    </footer>
  );
}
