import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  BookOpen,
  Globe,
  GraduationCap,
  HeartHandshake,
  Mail,
  Search,
  Stethoscope,
  Trophy,
} from 'lucide-react';
import { StudentHubShell } from '../../components/StudentHubShell';
import { COUNSELLORS, HOUSE_CONTACTS } from '../../data/studentPortal';
import { WSC_MEDIA } from '../../config/media';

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
    (c) =>
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      'counsellor'.includes(q)
  );

  return (
    <StudentHubShell
      title="Key Contacts"
      subtitle="Heads of House, Year 13 directors, counsellors, nurses, learning support, and absence reporting."
      heroImage={WSC_MEDIA.campusOurSchool}
      actions={
        <Link
          to="/about/our-people"
          className="rounded-full bg-[#F9FAF7]/15 hover:bg-[#F9FAF7]/25 backdrop-blur-md text-[#F4F5F0] px-4 py-2 text-xs font-medium transition-colors"
        >
          Full Staff Directory
        </Link>
      }
    >
      <div className="space-y-8">
        {/* Search + Absence Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-5 surface-card rounded-3xl p-5 flex flex-col justify-center">
            <div className="relative">
              <Search className="h-4 w-4 text-[#4D5B53] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search house, name, or year level..."
                className="w-full rounded-full bg-[#F1F3EE] pl-9 pr-4 py-2.5 text-xs text-[#0B261A] placeholder:text-[#4D5B53]/70 focus:outline-none focus:shadow-[0_0_0_2px_#0A6E3B]"
              />
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-[#0B261A] text-[#F4F5F0] p-5 sm:px-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#EED06B]">Report an absence</p>
              <p className="mt-0.5 text-sm text-[#D4E3D8]">
                Parents or caregivers can email the school office directly.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              <a
                href="mailto:admin@wsc.school.nz"
                className="rounded-full bg-[#0A6E3B] hover:bg-[#0D8547] px-4 py-2 text-xs font-semibold text-[#F9FAF7] transition-colors"
              >
                Springs Office
              </a>
              <a
                href="mailto:waiorea@wsc.school.nz"
                className="rounded-full bg-[#D9AC26] hover:bg-[#EED06B] px-4 py-2 text-xs font-semibold text-[#0B261A] transition-colors"
              >
                Waiōrea Office
              </a>
            </div>
          </div>
        </div>

        {/* Houses & Year 13 Directors */}
        <section className="space-y-4">
          <h2 className="font-display text-lg font-bold text-[#0B261A]">
            Co-Heads of House &amp; Year 13 Directors
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredHouses.map((house) => (
              <div key={house.house} className="surface-card rounded-3xl p-5 sm:p-6">
                <h3 className="font-display text-lg font-bold text-[#0B261A] mb-3.5">
                  {house.house} House
                </h3>
                <div className="space-y-2.5">
                  {house.leaders.map((leader) => (
                    <a
                      key={leader.email}
                      href={`mailto:${leader.email}`}
                      className="group block rounded-2xl bg-[#F1F3EE] hover:bg-[#E6EDE8] p-3.5 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#0B261A] group-hover:text-[#0A6E3B]">
                          {leader.name}
                        </span>
                        <Mail className="h-3.5 w-3.5 text-[#0A6E3B] shrink-0" />
                      </div>
                      <p className="mt-0.5 text-xs text-[#4D5B53]">{leader.scope}</p>
                      <p className="mt-1 text-[11px] font-medium text-[#0A6E3B]">{leader.email}</p>
                    </a>
                  ))}
                </div>
              </div>
            ))}

            {(!q || 'year 13 academic director louise ryan sophie bannan y13'.includes(q)) && (
              <div className="surface-card rounded-3xl p-5 sm:p-6">
                <div className="flex items-center gap-2 mb-3.5">
                  <GraduationCap className="h-4.5 w-4.5 text-[#0A6E3B]" />
                  <h3 className="font-display text-lg font-bold text-[#0B261A]">Year 13</h3>
                </div>
                <div className="space-y-2.5">
                  <a
                    href="mailto:ryanlo@wsc.school.nz"
                    className="group block rounded-2xl bg-[#F1F3EE] hover:bg-[#E6EDE8] p-3.5 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[#0B261A] group-hover:text-[#0A6E3B]">
                        Louise Ryan
                      </span>
                      <Mail className="h-3.5 w-3.5 text-[#0A6E3B]" />
                    </div>
                    <p className="mt-0.5 text-xs text-[#4D5B53]">Academic Director Year 13</p>
                    <p className="mt-1 text-[11px] font-medium text-[#0A6E3B]">
                      ryanlo@wsc.school.nz
                    </p>
                  </a>
                  <a
                    href="mailto:bannans@wsc.school.nz"
                    className="group block rounded-2xl bg-[#F1F3EE] hover:bg-[#E6EDE8] p-3.5 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[#0B261A] group-hover:text-[#0A6E3B]">
                        Sophie Bannan
                      </span>
                      <Mail className="h-3.5 w-3.5 text-[#0A6E3B]" />
                    </div>
                    <p className="mt-0.5 text-xs text-[#4D5B53]">
                      Assistant Academic Director Year 13
                    </p>
                    <p className="mt-1 text-[11px] font-medium text-[#0A6E3B]">
                      bannans@wsc.school.nz
                    </p>
                  </a>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Wellbeing, Health, Learning Support & Sport */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 surface-card rounded-3xl p-6">
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2.5">
                <span className="h-9 w-9 rounded-xl bg-[#E6EDE8] text-[#0A6E3B] inline-flex items-center justify-center">
                  <HeartHandshake className="h-4.5 w-4.5" />
                </span>
                <h2 className="font-display text-base font-bold text-[#0B261A]">Counsellors</h2>
              </div>
              <Link
                to="/student-life/guidance-and-counselling"
                className="text-xs font-semibold text-[#0A6E3B] hover:underline"
              >
                Guidance page
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {filteredCounsellors.map((c) => (
                <a
                  key={c.email}
                  href={`mailto:${c.email}`}
                  className="group rounded-2xl bg-[#F1F3EE] hover:bg-[#E6EDE8] p-3.5 transition-colors"
                >
                  <p className="text-sm font-semibold text-[#0B261A] group-hover:text-[#0A6E3B]">
                    {c.name}
                  </p>
                  <p className="mt-1 text-[11px] text-[#0A6E3B] truncate">{c.email}</p>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a
              href="mailto:nurses-wsc-group@wsc.school.nz"
              className="group surface-card rounded-2xl p-5 hover:bg-[#E6EDE8]/65 transition-colors"
            >
              <Stethoscope className="h-5 w-5 text-[#0A6E3B] mb-3" />
              <h3 className="font-display text-sm font-bold text-[#0B261A]">School Nurses</h3>
              <p className="mt-1 text-xs text-[#4D5B53]">nurses-wsc-group@wsc.school.nz</p>
            </a>

            <div className="surface-card rounded-2xl p-5">
              <Activity className="h-5 w-5 text-[#0A6E3B] mb-3" />
              <h3 className="font-display text-sm font-bold text-[#0B261A]">Physiotherapist</h3>
              <p className="mt-1 text-xs text-[#4D5B53]">Nicole Farre, book at Waiora reception</p>
            </div>

            <a
              href="mailto:learningcentre@wsc.school.nz"
              className="group surface-card rounded-2xl p-5 hover:bg-[#E6EDE8]/65 transition-colors"
            >
              <BookOpen className="h-5 w-5 text-[#0A6E3B] mb-3" />
              <h3 className="font-display text-sm font-bold text-[#0B261A]">Learning Centre</h3>
              <p className="mt-1 text-xs text-[#4D5B53]">learningcentre@wsc.school.nz</p>
            </a>

            <a
              href="mailto:mcintyrep@wsc.school.nz"
              className="group surface-card rounded-2xl p-5 hover:bg-[#E6EDE8]/65 transition-colors"
            >
              <Trophy className="h-5 w-5 text-[#0A6E3B] mb-3" />
              <h3 className="font-display text-sm font-bold text-[#0B261A]">Sports Co-ordinator</h3>
              <p className="mt-1 text-xs text-[#4D5B53]">Peter McIntyre, mcintyrep@wsc.school.nz</p>
            </a>

            <a
              href="mailto:support.international@wsc.school.nz"
              className="group surface-card rounded-2xl p-5 hover:bg-[#E6EDE8]/65 transition-colors sm:col-span-2 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3">
                <Globe className="h-5 w-5 text-[#0A6E3B] shrink-0" />
                <div>
                  <h3 className="font-display text-sm font-bold text-[#0B261A]">
                    International Office
                  </h3>
                  <p className="text-xs text-[#4D5B53]">support.international@wsc.school.nz</p>
                </div>
              </div>
              <Mail className="h-4 w-4 text-[#0A6E3B] shrink-0" />
            </a>
          </div>
        </section>
      </div>
    </StudentHubShell>
  );
}
