"use client";

import React from 'react';
import {
  PORTFOLIO_PROJECTS,
  scrollToVisibleElement,
} from '../../data/studioData';
import { ArrowDown, ArrowRight } from 'lucide-react';

interface MobileHeroCanvasProps {
  onOpenContact: (presetService?: string) => void;
  onSelectProject: (projectId: string) => void;
  isCreareSiteWeb?: boolean;
}

const HERO_PROJECT_IDS = [
  'kasata-imobiliare',
  'dental-crown-health',
  'baristas-coffee',
  'rentdacia-bucuresti',
];

export function MobileHeroCanvas({
  onOpenContact,
  onSelectProject,
  isCreareSiteWeb = false,
}: MobileHeroCanvasProps) {
  const heroProjects = PORTFOLIO_PROJECTS.filter((p) =>
    HERO_PROJECT_IDS.includes(p.id)
  );

  const handleScrollToPricing = () => {
    const targetId = isCreareSiteWeb ? 'grila-preturi-site' : 'pachete-preturi';
    if (!scrollToVisibleElement(targetId)) {
      onOpenContact();
    }
  };

  return (
    <section
      id={isCreareSiteWeb ? 'creare-site-hero' : 'inicio'}
      aria-label={
        isCreareSiteWeb
          ? 'Creare site web profesional RoGrowth.ro'
          : 'Prezentare RoGrowth.ro'
      }
      className="relative w-full overflow-x-clip bg-white max-md:min-h-[100svh] max-md:flex max-md:flex-col max-md:justify-between max-md:snap-start pt-[84px] pb-5 md:block md:pt-[96px] md:pb-10"
    >
      {/* Minimal, focused Hero — 1 headline, 1 line, 1 primary CTA */}
      <div className="w-full max-w-[920px] mx-auto px-4 sm:px-6 md:px-10 max-md:my-auto max-md:py-4">
        <h1 className="text-[clamp(2rem,8.8vw,3.15rem)] font-extrabold tracking-[-0.04em] leading-[1.04] text-[#141517] text-balance max-w-[660px]">
          {isCreareSiteWeb ? (
            <>
              Site web rapid, gândit să{' '}
              <span className="text-[#0D5FF9]">convertească.</span>
            </>
          ) : (
            <>
              Construim site-uri care{' '}
              <span className="text-[#0D5FF9]">aduc clienți.</span>
            </>
          )}
          <span className="sr-only">
            {' '}
            — RoGrowth.ro, Agenție de Creare Site Web, Web Design și Magazine
            Online în București și toată România
          </span>
        </h1>

        <p className="mt-3.5 text-[15px] sm:text-[16px] leading-[1.5] text-neutral-600 max-w-[440px]">
          {isCreareSiteWeb
            ? 'Preț fix de la €300. Design curat și 100% codul tău.'
            : 'Site-uri și magazine online de la €300. Preț fix.'}
        </p>

        {/* Single primary CTA + quiet inline pricing link */}
        <div className="mt-6 flex items-center gap-5">
          <button
            type="button"
            onClick={() =>
              onOpenContact('Site de prezentare simplu (€300 – €400)')
            }
            className="min-h-[46px] px-6 py-2.5 rounded-full bg-[#0D5FF9] hover:bg-[#004AD9] active:scale-[0.98] text-white text-[14px] font-semibold tracking-tight shadow-[0_8px_20px_rgba(13,95,249,0.22)] inline-flex items-center justify-center gap-2 cursor-pointer transition-all"
          >
            <span>Cere ofertă gratuită</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>

          <button
            type="button"
            onClick={handleScrollToPricing}
            className="min-h-[44px] px-1 inline-flex items-center text-[13.5px] font-semibold text-neutral-600 hover:text-[#141517] underline underline-offset-4 decoration-neutral-300 cursor-pointer transition-colors"
          >
            Vezi prețurile
          </button>
        </div>
      </div>

      {/* Phone (< 768px): Anchored swipeable preview strip + quiet scroll cue */}
      <div className="w-full mt-4 md:hidden">
        <div
          role="region"
          aria-label="Proiecte recente RoGrowth"
          className="flex gap-3 overflow-x-auto snap-x snap-mandatory scroll-pl-4 sm:scroll-pl-6 px-4 sm:px-6 pb-1 touch-pan-x scrollbar-hide"
        >
          {heroProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project.id)}
              aria-label={`Vezi ${project.title} în portofoliu`}
              className="group snap-start shrink-0 w-[84vw] max-w-[330px] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D5FF9] rounded-2xl"
            >
              <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden bg-neutral-100 ring-1 ring-black/[0.06] shadow-[0_12px_30px_-10px_rgba(20,21,23,0.12)]">
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-active:scale-[1.02]"
                />
              </div>

              <div className="mt-2 px-0.5">
                <p className="text-[13px] font-semibold text-[#141517] truncate">
                  {project.title.split('—')[0].trim()}
                </p>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-3 flex justify-center">
          <button
            type="button"
            onClick={() =>
              scrollToVisibleElement(isCreareSiteWeb ? 'grila-preturi-site' : 'servicios')
            }
            aria-label="Derulează la secțiunea următoare"
            className="min-h-[44px] px-4 inline-flex items-center gap-1.5 text-[11.5px] font-mono-code text-neutral-400 hover:text-[#141517] transition-colors cursor-pointer"
          >
            <span>Derulează</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Tablet (768px - 1023px): Balanced 2-Column Showcase Grid */}
      <div className="hidden md:grid md:grid-cols-2 gap-5 max-w-[920px] mx-auto px-10 mt-8">
        {heroProjects.map((project) => (
          <button
            key={project.id}
            type="button"
            onClick={() => onSelectProject(project.id)}
            aria-label={`Vezi ${project.title} în portofoliu`}
            className="group text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D5FF9] rounded-2xl"
          >
            <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden bg-neutral-100 ring-1 ring-black/[0.06] shadow-[0_12px_30px_-10px_rgba(20,21,23,0.12)]">
              <img
                src={project.image}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>

            <div className="mt-2.5 px-0.5">
              <p className="text-[14px] font-semibold text-[#141517] truncate">
                {project.title.split('—')[0].trim()}
              </p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
