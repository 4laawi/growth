"use client";

import React, { useRef, useState } from 'react';
import { PORTFOLIO_PROJECTS } from '../../data/studioData';
import { ArrowRight } from 'lucide-react';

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
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);

  const railRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const heroProjects = PORTFOLIO_PROJECTS.filter((p) =>
    HERO_PROJECT_IDS.includes(p.id)
  );

  const handleRailScroll = () => {
    const container = railRef.current;
    if (!container) return;

    const padLeft = parseFloat(getComputedStyle(container).paddingLeft) || 20;
    const containerLeft = container.scrollLeft + padLeft;
    let closestIdx = 0;
    let closestDist = Infinity;

    heroProjects.forEach((_, idx) => {
      const card = cardRefs.current[idx];
      if (!card) return;
      const dist = Math.abs(card.offsetLeft - containerLeft);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });

    if (closestIdx !== activeProjectIdx) {
      setActiveProjectIdx(closestIdx);
    }
  };

  const scrollToProjectIdx = (idx: number) => {
    const container = railRef.current;
    const card = cardRefs.current[idx];
    if (!container || !card) return;
    const padLeft = parseFloat(getComputedStyle(container).paddingLeft) || 20;
    container.scrollTo({
      left: Math.max(0, card.offsetLeft - padLeft),
      behavior: 'smooth',
    });
    setActiveProjectIdx(idx);
  };

  const handleScrollToPricing = () => {
    const targetId = isCreareSiteWeb ? 'grila-preturi-site' : 'pachete-preturi';
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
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
      className="relative w-full overflow-x-clip bg-white pt-[96px] sm:pt-[110px] pb-10"
    >
      {/* Clean Editorial Hero */}
      <div className="w-full max-w-[640px] mx-auto px-5 sm:px-6">
        <h1 className="text-[clamp(2.15rem,9vw,3rem)] font-extrabold tracking-[-0.04em] leading-[1.05] text-[#141517] text-balance">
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

        <p className="mt-4 text-[15.5px] sm:text-[16.5px] leading-[1.55] text-neutral-500 max-w-[440px]">
          {isCreareSiteWeb
            ? 'Prezentare, lead-gen sau magazin online, de la €300. Preț fix și codul 100% al tău.'
            : 'Site-uri de prezentare, landing page-uri și magazine online, de la €300.'}
        </p>

        {/* Single Clear CTA + Quiet Secondary Link */}
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          <button
            type="button"
            onClick={() =>
              onOpenContact('Site de prezentare simplu (€300 – €400)')
            }
            className="h-11 px-6 rounded-full bg-[#0D5FF9] hover:bg-[#004AD9] text-white text-[14px] font-semibold tracking-tight shadow-[0_10px_24px_rgba(13,95,249,0.22)] inline-flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-[0.98]"
          >
            <span>Cere ofertă gratuită</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>

          <button
            type="button"
            onClick={handleScrollToPricing}
            className="h-11 px-1 inline-flex items-center text-[14px] font-semibold text-neutral-600 hover:text-[#141517] cursor-pointer transition-colors"
          >
            Vezi prețurile
          </button>
        </div>
      </div>

      {/* Minimalist Project Showcase Rail */}
      <div className="w-full mt-10">
        <div
          ref={railRef}
          onScroll={handleRailScroll}
          role="region"
          aria-label="Proiecte recente RoGrowth"
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-pl-5 sm:scroll-pl-[max(1.5rem,calc((100vw-640px)/2+1.5rem))] px-5 sm:px-[max(1.5rem,calc((100vw-640px)/2+1.5rem))] pb-2 touch-pan-x scrollbar-hide"
        >
          {heroProjects.map((project, idx) => (
            <button
              key={project.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              type="button"
              onClick={() => onSelectProject(project.id)}
              aria-label={`Vezi studiul de caz ${project.title}`}
              className="group snap-start shrink-0 w-[82vw] max-w-[320px] text-left cursor-pointer focus:outline-none"
            >
              <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden bg-neutral-100 ring-1 ring-black/[0.06] shadow-[0_14px_34px_-12px_rgba(20,21,23,0.14)]">
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-active:scale-[1.02]"
                />
              </div>

              <div className="mt-2.5 flex items-baseline justify-between gap-3 px-0.5">
                <p className="text-[13.5px] font-semibold text-[#141517] truncate">
                  {project.title.split('—')[0].trim()}
                </p>
                <span className="text-[12px] text-neutral-400 tabular-nums shrink-0">
                  {project.priceTier}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Subtle Progress Dots */}
        <div className="flex items-center justify-center gap-1.5 mt-3">
          {heroProjects.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              onClick={() => scrollToProjectIdx(idx)}
              aria-label={`Arată proiectul ${project.title}`}
              className="p-1.5 cursor-pointer"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeProjectIdx
                    ? 'w-5 bg-[#141517]'
                    : 'w-1.5 bg-neutral-200'
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
