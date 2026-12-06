import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BellRing,
  BookOpen,
  Briefcase,
  FileCheck2,
  FolderKanban,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { StudentHubShell } from '../../components/StudentHubShell';
import { WhatsOnTodayCard } from '../../components/WhatsOnTodayCard';
import { STUDENT_LINKS } from '../../data/studentPortal';

const MAORI_MAIN_LINKS = [
  {
    title: 'Tomokanga Tauira',
    subtitle: 'School.kiwi Student Portal',
    href: STUDENT_LINKS.studentPortal,
    icon: FolderKanban,
  },
  {
    title: 'Pānuitia ngā Pānui Akomanga Whānau',
    subtitle: 'Daily Notices',
    href: STUDENT_LINKS.dailyNotices,
    icon: BellRing,
  },
  {
    title: 'Rōpū Tauira',
    subtitle: 'Student groups & clubs',
    href: STUDENT_LINKS.ropuTauiraSheet,
    icon: Users,
  },
  {
    title: 'Pokapū Umanga',
    subtitle: 'Careers Hub',
    href: STUDENT_LINKS.careersHub,
    icon: Briefcase,
  },
  {
    title: 'Whare Pukapuka',
    subtitle: 'School Library Catalogue',
    href: STUDENT_LINKS.libraryCatalogue,
    icon: BookOpen,
  },
  {
    title: 'Google Read&Write Tohu',
    subtitle: 'Read&Write support guide',
    href: STUDENT_LINKS.readAndWriteHelp,
    icon: Sparkles,
  },
  {
    title: 'Kirimana Kaiwhakamahi Matihiko',
    subtitle: 'Digital User Agreement',
    href: STUDENT_LINKS.digitalUserAgreementMaori,
    icon: ShieldCheck,
  },
  {
    title: 'Lit/Num Past Exams',
    subtitle: 'CAA past exam papers',
    href: STUDENT_LINKS.litNumPastExamsMaori,
    icon: FileCheck2,
  },
];

export function StudentTeReoPage() {
  useEffect(() => {
    document.title = 'Te Reo Māori | WSCW Student Hub';
  }, []);

  return (
    <StudentHubShell
      eyebrow="Ngā Puna o Waiōrea & WSCW"
      title="Te Reo Māori: Ngā Hononga Āwhina"
      subtitle="Ngā hononga matua mō ngā tauira: Tomokanga Tauira, ngā pānui o te rā, te whare pukapuka, me ngā nama waea kura."
      actions={
        <Link
          to="/students/key-contacts"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#D9AC26] hover:bg-[#EED06B] text-[#0B261A] px-4 py-2 text-xs font-semibold transition-colors"
        >
          Ngā Nama Waea Kura
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {MAORI_MAIN_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group surface-card p-5 flex items-start justify-between gap-3 hover:shadow-[0_0_0_1px_rgba(10,110,59,0.22),0_12px_28px_-12px_rgba(11,38,26,0.14)] transition-shadow duration-150"
                >
                  <div className="flex items-start gap-3">
                    <span className="h-9 w-9 rounded-xl bg-[#E6EDE8] text-[#0A6E3B] inline-flex items-center justify-center shrink-0">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <h2 className="font-display text-sm font-bold text-[#0B261A] group-hover:text-[#0A6E3B] leading-snug transition-colors">
                        {item.title}
                      </h2>
                      <p className="mt-0.5 text-xs text-[#4D5B53]">{item.subtitle}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#4D5B53]/50 group-hover:text-[#0A6E3B] shrink-0 transition-colors" />
                </a>
              );
            })}
          </div>

          {/* Direct Links to NCEA Guide & Key Contacts */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <Link
              to="/students/ncea"
              className="group rounded-2xl bg-[#0B261A] text-[#F4F5F0] p-5 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <GraduationCap className="h-5 w-5 text-[#EED06B]" />
                <div>
                  <p className="font-display text-sm font-bold text-[#F9FAF7]">NCEA &amp; NZQA Guide</p>
                  <p className="text-xs text-[#D4E3D8]/80">WSCW NCEA Explorer &amp; Toolbox</p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-[#EED06B]" />
            </Link>

            <Link
              to="/students/key-contacts"
              className="group surface-card p-5 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5 text-[#0A6E3B]" />
                <div>
                  <p className="font-display text-sm font-bold text-[#0B261A]">Ngā Nama Waea Kura</p>
                  <p className="text-xs text-[#4D5B53]">Oranga &amp; WSCW Key Contacts</p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-[#0A6E3B]" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <WhatsOnTodayCard compact />
        </div>
      </div>
    </StudentHubShell>
  );
}
