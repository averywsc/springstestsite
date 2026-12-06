import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  BellRing,
  BookOpen,
  Briefcase,
  FileCheck2,
  FolderKanban,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { StudentHubShell } from '../../components/StudentHubShell';
import { WhatsOnTodayCard } from '../../components/WhatsOnTodayCard';
import { STUDENT_LINKS } from '../../data/studentPortal';
import { WSC_MEDIA } from '../../config/media';

const MAORI_MAIN_LINKS = [
  { title: 'Tomokanga Tauira', subtitle: 'Student Portal', href: STUDENT_LINKS.studentPortal, icon: FolderKanban },
  { title: 'Pānui Akomanga Whānau', subtitle: 'Daily Notices', href: STUDENT_LINKS.dailyNotices, icon: BellRing },
  { title: 'Rōpū Tauira', subtitle: 'Student groups', href: STUDENT_LINKS.ropuTauiraSheet, icon: Users },
  { title: 'Pokapū Umanga', subtitle: 'Careers Hub', href: STUDENT_LINKS.careersHub, icon: Briefcase },
  { title: 'Whare Pukapuka', subtitle: 'Library Catalogue', href: STUDENT_LINKS.libraryCatalogue, icon: BookOpen },
  { title: 'Google Read&Write Tohu', subtitle: 'Support guide', href: STUDENT_LINKS.readAndWriteHelp, icon: Sparkles },
  { title: 'Kirimana Kaiwhakamahi', subtitle: 'Digital agreement', href: STUDENT_LINKS.digitalUserAgreementMaori, icon: ShieldCheck },
  { title: 'Lit/Num Past Exams', subtitle: 'CAA past papers', href: STUDENT_LINKS.litNumPastExamsMaori, icon: FileCheck2 },
];

export function StudentTeReoPage() {
  useEffect(() => {
    document.title = 'Te Reo Māori | WSCW Student Hub';
  }, []);

  return (
    <StudentHubShell
      title="Te Reo Māori"
      subtitle="Ngā hononga matua mō ngā tauira: Tomokanga Tauira, ngā pānui o te rā, me ngā nama waea kura."
      heroImage={WSC_MEDIA.waioreaDiv1}
      actions={
        <Link
          to="/students/key-contacts"
          className="rounded-full bg-[#D9AC26] hover:bg-[#EED06B] text-[#0B261A] px-4 py-2 text-xs font-semibold transition-colors"
        >
          Ngā Nama Waea Kura
        </Link>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {MAORI_MAIN_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group surface-card rounded-2xl p-5 hover:bg-[#E6EDE8]/65 transition-colors flex items-start gap-3.5"
              >
                <span className="h-9 w-9 rounded-xl bg-[#E6EDE8] text-[#0A6E3B] inline-flex items-center justify-center shrink-0">
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <div>
                  <h2 className="font-display text-sm font-bold text-[#0B261A] group-hover:text-[#0A6E3B] leading-snug transition-colors">
                    {item.title}
                  </h2>
                  <p className="mt-0.5 text-xs text-[#4D5B53]">{item.subtitle}</p>
                </div>
              </a>
            );
          })}
        </div>

        <div className="lg:col-span-5">
          <WhatsOnTodayCard compact />
        </div>
      </div>
    </StudentHubShell>
  );
}
