import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { StaggerGrid, StaggerItem } from '../components/Motion';
import { WSC_MEDIA } from '../config/media';

const STUDENT_STORY_FILMS = [
  { title: 'Tips from Harry Hansung Lee', vimeoSrc: 'https://player.vimeo.com/video/317175522?app_id=122963', category: 'Student Advice' },
  { title: 'Memories of 2018 Year 13 Students', vimeoSrc: 'https://player.vimeo.com/video/317175500?app_id=122963', category: 'Graduating Cohort' },
  { title: "Luc Scapin's Profile", vimeoSrc: 'https://player.vimeo.com/video/317175479?app_id=122963', category: 'Student Profile' },
  { title: 'Jonathan Hung-wei', vimeoSrc: 'https://player.vimeo.com/video/317175467?app_id=122963', category: 'Student Profile' },
  { title: 'Isabell Goss', vimeoSrc: 'https://player.vimeo.com/video/317175450?app_id=122963', category: 'Student Profile' },
  { title: 'Harry Hansung Lee', vimeoSrc: 'https://player.vimeo.com/video/317175422?app_id=122963', category: 'Student Profile' },
];

export function StudentStoriesPage() {
  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Film Profiles"
        title="International Student Stories"
        subtitle="Hear directly from international students about learning, friendships, homestays, and life at Western Springs College in Auckland."
        breadcrumbs={[
          { label: 'International', to: '/international' },
          { label: 'Student Stories' },
        ]}
        image={WSC_MEDIA.internationalMusic}
        imageAlt="Western Springs College International Special Programme Music class"
        imageCaption="International students in music class at Western Springs College"
        actions={
          <Link
            to="/international"
            className="inline-flex items-center gap-2 rounded-full bg-white text-[#0B3D2E] hover:bg-[#F5DC8E] px-5 py-2.5 text-xs font-semibold transition-colors"
          >
            International Enrolment <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        }
      />

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {STUDENT_STORY_FILMS.map((film) => (
            <StaggerItem key={film.vimeoSrc}>
              <article className="surface-card overflow-hidden">
                <div className="aspect-video bg-[#07291F]">
                  <iframe
                    src={film.vimeoSrc}
                    title={film.title}
                    className="w-full h-full border-0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs font-semibold text-[#157A56]">{film.category}</p>
                  <h2 className="font-display text-xl font-bold text-[#111815] mt-1">{film.title}</h2>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </div>
  );
}
