"use client";

import React, { useRef, useState } from 'react';
import {
  PORTFOLIO_PROJECTS,
  scrollToVisibleElement,
} from '../../data/studioData';
import { ArrowRight } from 'lucide-react';

interface MobileHeroCanvasProps {
  onOpenContact: (presetService?: string) => void;
  onSelectProject: (projectId: string) => void;
  isCreareSiteWeb?: boolean;
}

const HERO_IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
  'kasata-imobiliare': { width: 1303, height: 953 },
  'dental-crown-health': { width: 795, height: 429 },
  'baristas-coffee': { width: 849, height: 608 },
  'rentdacia-bucuresti': { width: 620, height: 450 },
};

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
          ? 'Creare website profesional RoGrowth.ro'
          : 'Creare website-uri în București — RoGrowth.ro'
      }
      className="relative w-full overflow-x-clip bg-white pt-[84px] pb-4 md:pt-[96px] md:pb-10"
    >
      {/* Minimal, focused Hero — clean hierarchy, generous breathing room */}
      <div className="w-full max-w-[920px] mx-auto px-4 sm:px-6 md:px-10 pt-3 pb-1">
        {!isCreareSiteWeb && (
          <p className="mb-2 text-[11px] sm:text-xs font-medium uppercase tracking-[0.08em] text-neutral-500">
            Creare website-uri în București
          </p>
        )}

        <h1 className="text-[clamp(1.625rem,7.6vw,3.15rem)] font-extrabold tracking-[-0.04em] leading-[1.06] text-[#141517] max-w-[660px]">
          {isCreareSiteWeb ? (
            <>
              Website rapid, gândit să{' '}
              <span className="text-[#0D5FF9]">convertească.</span>
            </>
          ) : (
            <>
              <span className="block">Website-uri care</span>{' '}
              <span className="block">transformă vizitatorii</span>{' '}
              <span className="block text-[#0D5FF9]">în clienți</span>
            </>
          )}
        </h1>

        <p className="mt-3 text-[14px] sm:text-[15.5px] leading-[1.45] text-neutral-500 max-w-[36ch] sm:max-w-[460px]">
          {isCreareSiteWeb
            ? 'Preț fix de la 300 €. Design curat și 100% codul tău.'
            : 'Website-uri și magazine online de la 300 €. Preț fix, livrare în 2–4 săptămâni.'}
        </p>

        {/* Single primary CTA + clean high-contrast secondary link */}
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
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
            className="min-h-[44px] px-2.5 inline-flex items-center justify-center text-[14px] font-semibold text-[#141517] hover:text-[#0D5FF9] underline underline-offset-4 decoration-neutral-400 cursor-pointer transition-colors"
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
          {heroProjects.map((project, idx) => {
            const dims = HERO_IMAGE_DIMENSIONS[project.id] ?? { width: 800, height: 500 };
            const mobileSrc = project.mobileImage ?? project.image;
            return (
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
                    src={mobileSrc}
                    srcSet={
                      project.mobileImage
                        ? `${project.mobileImage} 800w, ${project.image} 1280w`
                        : undefined
                    }
                    sizes="(max-width: 767px) 82vw, 420px"
                    width={dims.width}
                    height={dims.height}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    fetchPriority={idx === 0 ? 'high' : undefined}
                    decoding="async"
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-active:scale-[1.02]"
                  />
                </div>

                <div className="mt-2 px-0.5 flex items-baseline justify-between gap-2">
                  <p className="text-[13px] font-semibold text-[#141517] truncate">
                    {project.title.split('—')[0].trim()}
                  </p>
                </div>
              </button>
            );
          })}
          <div className="shrink-0 w-1 sm:w-2" aria-hidden="true" />
        </div>

        <div className="mt-1 px-4 sm:px-6 flex items-center justify-center">
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Indicator proiecte">
            {heroProjects.map((project, idx) => (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={idx === activeProjectIdx}
                aria-label={`Arată ${project.title.split('—')[0].trim()}`}
                onClick={() => scrollToProjectIdx(idx)}
                className="min-h-[44px] min-w-[32px] px-1.5 flex items-center justify-center cursor-pointer"
              >
                <span
                  className={`block h-2.5 rounded-full transition-all duration-300 ${
                    idx === activeProjectIdx
                      ? 'w-7 bg-[#0D5FF9] shadow-[0_2px_8px_rgba(13,95,249,0.35)]'
                      : 'w-2.5 bg-neutral-400 hover:bg-neutral-500'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tablet (768px - 1023px): Balanced 2-Column Showcase Grid */}
      <div className="hidden md:grid md:grid-cols-2 gap-5 max-w-[920px] mx-auto px-10 mt-8">
        {heroProjects.map((project, idx) => {
          const dims = HERO_IMAGE_DIMENSIONS[project.id] ?? { width: 1280, height: 800 };
          return (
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
                  sizes="(max-width: 1023px) 44vw, 420px"
                  width={dims.width}
                  height={dims.height}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  fetchPriority={idx === 0 ? 'high' : undefined}
                  decoding="async"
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
          );
        })}
      </div>
    </section>
  );
}
