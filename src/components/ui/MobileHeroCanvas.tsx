"use client";

import React, { useRef, useState } from 'react';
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
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);
  const railRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleScrollToPricing = () => {
    const targetId = isCreareSiteWeb ? 'grila-preturi-site' : 'pachete-preturi';
    if (!scrollToVisibleElement(targetId)) {
      onOpenContact();
    }
  };

  const handleStripScroll = () => {
    const container = railRef.current;
    if (!container || heroProjects.length === 0) return;

    if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 8) {
      if (activeProjectIdx !== heroProjects.length - 1) {
        setActiveProjectIdx(heroProjects.length - 1);
      }
      return;
    }

    const padLeft = parseFloat(getComputedStyle(container).paddingLeft) || 16;
    const anchorX = container.scrollLeft + padLeft;
    let closestIdx = 0;
    let closestDist = Infinity;

    heroProjects.forEach((_, idx) => {
      const el = cardRefs.current[idx];
      if (!el) return;
      const dist = Math.abs(el.offsetLeft - anchorX);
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
    const clamped = Math.max(0, Math.min(heroProjects.length - 1, idx));
    const container = railRef.current;
    const el = cardRefs.current[clamped];
    setActiveProjectIdx(clamped);
    if (!container || !el) return;
    const padLeft = parseFloat(getComputedStyle(container).paddingLeft) || 16;
    container.scrollTo({
      left: Math.max(0, el.offsetLeft - padLeft),
      behavior: 'smooth',
    });
  };

  return (
    <section
      id={isCreareSiteWeb ? 'creare-site-hero' : 'inicio'}
      aria-label={
        isCreareSiteWeb
          ? 'Creare site web profesional RoGrowth.ro'
          : 'Prezentare RoGrowth.ro'
      }
      className="relative w-full overflow-x-clip bg-white pt-[84px] pb-6 md:pt-[96px] md:pb-10"
    >
      {/* Minimal, focused Hero — 1 headline, 1 line, 1 primary CTA */}
      <div className="w-full max-w-[920px] mx-auto px-4 sm:px-6 md:px-10 pt-2 pb-2">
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
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2.5">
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

      {/* Phone (< 768px): Anchored swipeable preview strip + progress dots */}
      <div className="w-full mt-7 md:hidden">
        <div
          ref={railRef}
          onScroll={handleStripScroll}
          role="region"
          aria-label="Proiecte recente RoGrowth"
          className="flex gap-3 overflow-x-auto snap-x snap-mandatory scroll-pl-4 sm:scroll-pl-6 px-4 sm:px-6 pb-1 touch-pan-x scroll-smooth scrollbar-hide"
        >
          {heroProjects.map((project, idx) => (
            <button
              key={project.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              type="button"
              onClick={() => onSelectProject(project.id)}
              aria-label={`Vezi ${project.title} în portofoliu`}
              className="group snap-start shrink-0 w-[82vw] max-w-[320px] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D5FF9] rounded-2xl"
            >
              <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden bg-neutral-100 ring-1 ring-black/[0.06] shadow-[0_12px_30px_-10px_rgba(20,21,23,0.12)]">
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-active:scale-[1.02]"
                />
              </div>

              <div className="mt-2 px-0.5 flex items-baseline justify-between gap-2">
                <p className="text-[13px] font-semibold text-[#141517] truncate">
                  {project.title.split('—')[0].trim()}
                </p>
                <span className="text-[11px] font-mono-code text-neutral-400 shrink-0 tabular-nums">
                  {project.priceTier}
                </span>
              </div>
            </button>
          ))}
          <div className="shrink-0 w-1 sm:w-2" aria-hidden="true" />
        </div>

        <div className="mt-2.5 px-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-1" role="tablist" aria-label="Indicator proiecte">
            {heroProjects.map((project, idx) => (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={idx === activeProjectIdx}
                aria-label={`Arată ${project.title.split('—')[0].trim()}`}
                onClick={() => scrollToProjectIdx(idx)}
                className="min-h-[44px] px-1.5 flex items-center justify-center cursor-pointer"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeProjectIdx
                      ? 'w-5 bg-[#0D5FF9]'
                      : 'w-1.5 bg-neutral-300'
                  }`}
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() =>
              scrollToVisibleElement(isCreareSiteWeb ? 'grila-preturi-site' : 'servicios')
            }
            aria-label="Derulează la secțiunea următoare"
            className="min-h-[44px] px-2 inline-flex items-center gap-1.5 text-[11.5px] font-mono-code text-neutral-400 hover:text-[#141517] transition-colors cursor-pointer"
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
