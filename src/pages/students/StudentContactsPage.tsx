import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  BookOpen,
  Globe,
  GraduationCap,
  HeartHandshake,
  Mail,
  Search,
  Stethoscope,
  Trophy,
  UserCheck,
} from 'lucide-react';
import { StudentHubShell } from '../../components/StudentHubShell';
import { COUNSELLORS, HOUSE_CONTACTS } from '../../data/studentPortal';

export function StudentContactsPage() {
  const [query, setQuery] = useState('');

  useEffect(() => {
    document.title = 'Key Contacts | WSCW Student Hub';
  }, []);

  const q = query.trim().toLowerCase();

  const filteredHouses = HOUSE_CONTACTS.filter((h) => {
    if (!q) return true;
    return (
      h.house.toLowerCase().includes(q) ||
      h.leaders.some(
        (l) =>
          l.name.toLowerCase().includes(q) ||
          l.scope.toLowerCase().includes(q) ||
          l.email.toLowerCase().includes(q)
      )
    );
  });

  const filteredCounsellors = COUNSELLORS.filter(
    (c) => !q || c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || 'counsellor'.includes(q)
  );

  return (
    <StudentHubShell
      eyebrow="People & Support"
      title="Key Student Contacts"
      subtitle="Quick directory for absence reporting, Heads of House, Year 13 Academic Directors, counsellors, nurses, learning support, and sport."
      actions={
        <Link
          to="/about/our-people"
          className="inline-flex items-center gap-1.5 rounded-full bg-white/12 hover:bg-white/20 text-[#F4F5F0] px-4 py-2 text-xs font-semibold transition-colors"
        >
          Full Staff Directory
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      }
    >
      <div className="space-y-8">
        {/* Search Bar + Absence Reporting Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-5 surface-card p-5 flex flex-col justify-center">
            <label htmlFor="student-contact-search" className="text-xs font-semibold text-[#0B261A] mb-2">
              Find a house leader, counsellor, or contact
            </label>
            <div className="relative">
              <Search className="h-4 w-4 text-[#4D5B53] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="student-contact-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by house (Ātea, Moana...), name, or year..."
                className="w-full rounded-full bg-[#F1F3EE] pl-9 pr-4 py-2.5 text-xs text-[#0B261A] placeholder:text-[#4D5B53]/70 focus:outline-none focus:shadow-[0_0_0_2px_#0A6E3B]"
              />
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-[#0B261A] text-[#F4F5F0] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#EED06B]">
                Report an Absence
              </p>
              <p className="mt-1 text-sm font-semibold text-[#F9FAF7]">
                Parents or caregivers must report absences directly to the office
              </p>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              <a
                href="mailto:admin@wsc.school.nz"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0A6E3B] hover:bg-[#0D8547] px-4 py-2 text-xs font-semibold text-[#F9FAF7] transition-colors"
              >
                <Mail className="h-3.5 w-3.5" />
                Springs Office
              </a>
              <a
                href="mailto:waiorea@wsc.school.nz"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#D9AC26] hover:bg-[#EED06B] px-4 py-2 text-xs font-semibold text-[#0B261A] transition-colors"
              >
                <Mail className="h-3.5 w-3.5" />
                Waiōrea Office
              </a>
            </div>
          </div>
        </div>

        {/* Houses & Co-Heads of House */}
        <section>
          <div className="inline-flex items-center gap-2.5 mb-3.5">
            <span className="h-[2px] w-4 bg-[#D9AC26]" aria-hidden="true" />
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#0A6E3B]">
              Co-Heads of House (Years 9 to 12 &amp; Oranga)
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredHouses.map((house) => (
              <div key={house.house} className="surface-card p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2.5 mb-3.5">
                    <span
                      className="h-3 w-3 rounded-full shrink-0"
                      style={{ backgroundColor: house.accent }}
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-lg font-bold text-[#0B261A]">
                      {house.house} House
                    </h3>
                  </div>

                  <div className="space-y-2.5">
                    {house.leaders.map((leader) => (
                      <a
                        key={leader.email}
                        href={`mailto:${leader.email}`}
                        className="group block rounded-xl bg-[#F1F3EE] hover:bg-[#E6EDE8] p-3 transition-colors"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-[#0B261A] group-hover:text-[#0A6E3B] transition-colors">
                            {leader.name}
                          </span>
                          <Mail className="h-3.5 w-3.5 text-[#0A6E3B] shrink-0" />
                        </div>
                        <p className="mt-0.5 text-[11px] text-[#4D5B53] leading-snug">
                          {leader.scope}
                        </p>
                        <p className="mt-1 text-[11px] font-medium text-[#0A6E3B]">
                          {leader.email}
                        </p>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {/* Year 13 Academic Directors */}
            {(!q ||
              'year 13 academic director louise ryan sophie bannan'.includes(q) ||
              'y13'.includes(q)) && (
              <div className="surface-card p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2.5 mb-3.5">
                    <GraduationCap className="h-4.5 w-4.5 text-[#0A6E3B]" />
                    <h3 className="font-display text-lg font-bold text-[#0B261A]">
                      Year 13 Directors
                    </h3>
                  </div>

                  <div className="space-y-2.5">
                    <a
                      href="mailto:ryanlo@wsc.school.nz"
                      className="group block rounded-xl bg-[#F1F3EE] hover:bg-[#E6EDE8] p-3 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#0B261A] group-hover:text-[#0A6E3B]">
                          Louise Ryan
                        </span>
                        <Mail className="h-3.5 w-3.5 text-[#0A6E3B]" />
                      </div>
                      <p className="mt-0.5 text-[11px] text-[#4D5B53]">Academic Director Year 13</p>
                      <p className="mt-1 text-[11px] font-medium text-[#0A6E3B]">
                        ryanlo@wsc.school.nz
                      </p>
                    </a>
                    <a
                      href="mailto:bannans@wsc.school.nz"
                      className="group block rounded-xl bg-[#F1F3EE] hover:bg-[#E6EDE8] p-3 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#0B261A] group-hover:text-[#0A6E3B]">
                          Sophie Bannan
                        </span>
                        <Mail className="h-3.5 w-3.5 text-[#0A6E3B]" />
                      </div>
                      <p className="mt-0.5 text-[11px] text-[#4D5B53]">
                        Assistant Academic Director Year 13
                      </p>
                      <p className="mt-1 text-[11px] font-medium text-[#0A6E3B]">
                        bannans@wsc.school.nz
                      </p>
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Wellbeing, Health, Learning Support & Sport */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Guidance & Counselling */}
          <div className="lg:col-span-6 surface-card p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2.5">
                <span className="h-9 w-9 rounded-xl bg-[#E6EDE8] text-[#0A6E3B] inline-flex items-center justify-center">
                  <HeartHandshake className="h-4.5 w-4.5" />
                </span>
                <div>
                  <h2 className="font-display text-base font-bold text-[#0B261A]">Counsellors</h2>
                  <p className="text-xs text-[#4D5B53]">Confidential student guidance &amp; wellbeing</p>
                </div>
              </div>
              <Link
                to="/student-life/guidance-and-counselling"
                className="text-xs font-semibold text-[#0A6E3B] hover:underline"
              >
                More info
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {filteredCounsellors.map((c) => (
                <a
                  key={c.email}
                  href={`mailto:${c.email}`}
                  className="group rounded-xl bg-[#F1F3EE] hover:bg-[#E6EDE8] p-3 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#0B261A] group-hover:text-[#0A6E3B]">
                      {c.name}
                    </span>
                    <Mail className="h-3.5 w-3.5 text-[#0A6E3B]" />
                  </div>
                  <p className="mt-1 text-[11px] text-[#0A6E3B] truncate">{c.email}</p>
                </a>
              ))}
            </div>
          </div>

          {/* Health, Learning Centre, International & Sport */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <a
              href="mailto:nurses-wsc-group@wsc.school.nz"
              className="group surface-card p-4.5 flex flex-col justify-between"
            >
              <div>
                <span className="h-9 w-9 rounded-xl bg-[#E6EDE8] text-[#0A6E3B] inline-flex items-center justify-center mb-3">
                  <Stethoscope className="h-4.5 w-4.5" />
                </span>
                <h3 className="font-display text-sm font-bold text-[#0B261A] group-hover:text-[#0A6E3B]">
                  School Nurses
                </h3>
                <p className="mt-1 text-xs text-[#4D5B53]">Health clinic &amp; medical support</p>
              </div>
              <p className="mt-3 text-[11px] font-semibold text-[#0A6E3B] truncate">
                nurses-wsc-group@wsc.school.nz
              </p>
            </a>

            <div className="surface-card p-4.5 flex flex-col justify-between">
              <div>
                <span className="h-9 w-9 rounded-xl bg-[#E6EDE8] text-[#0A6E3B] inline-flex items-center justify-center mb-3">
                  <Activity className="h-4.5 w-4.5" />
                </span>
                <h3 className="font-display text-sm font-bold text-[#0B261A]">
                  Physiotherapist
                </h3>
                <p className="mt-1 text-xs text-[#4D5B53]">Nicole Farre</p>
              </div>
              <p className="mt-3 text-[11px] font-medium text-[#4D5B53]">
                Make an appointment at reception in Waiora
              </p>
            </div>

            <a
              href="mailto:learningcentre@wsc.school.nz"
              className="group surface-card p-4.5 flex flex-col justify-between"
            >
              <div>
                <span className="h-9 w-9 rounded-xl bg-[#E6EDE8] text-[#0A6E3B] inline-flex items-center justify-center mb-3">
                  <BookOpen className="h-4.5 w-4.5" />
                </span>
                <h3 className="font-display text-sm font-bold text-[#0B261A] group-hover:text-[#0A6E3B]">
                  Learning Centre
                </h3>
                <p className="mt-1 text-xs text-[#4D5B53]">Help with coursework &amp; study support</p>
              </div>
              <p className="mt-3 text-[11px] font-semibold text-[#0A6E3B] truncate">
                learningcentre@wsc.school.nz
              </p>
            </a>

            <a
              href="mailto:mcintyrep@wsc.school.nz"
              className="group surface-card p-4.5 flex flex-col justify-between"
            >
              <div>
                <span className="h-9 w-9 rounded-xl bg-[#E6EDE8] text-[#0A6E3B] inline-flex items-center justify-center mb-3">
                  <Trophy className="h-4.5 w-4.5" />
                </span>
                <h3 className="font-display text-sm font-bold text-[#0B261A] group-hover:text-[#0A6E3B]">
                  Sports Co-ordinator
                </h3>
                <p className="mt-1 text-xs text-[#4D5B53]">Peter McIntyre</p>
              </div>
              <p className="mt-3 text-[11px] font-semibold text-[#0A6E3B] truncate">
                mcintyrep@wsc.school.nz
              </p>
            </a>

            <a
              href="mailto:support.international@wsc.school.nz"
              className="group surface-card p-4.5 flex flex-col justify-between sm:col-span-2"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="h-9 w-9 rounded-xl bg-[#E6EDE8] text-[#0A6E3B] inline-flex items-center justify-center shrink-0">
                    <Globe className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#0B261A] group-hover:text-[#0A6E3B]">
                      International Office
                    </h3>
                    <p className="text-xs text-[#4D5B53]">
                      International Support at Western Springs College
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A6E3B]">
                  <UserCheck className="h-3.5 w-3.5" />
                  support.international@wsc.school.nz
                </span>
              </div>
            </a>
          </div>
        </section>
      </div>
    </StudentHubShell>
  );
}
