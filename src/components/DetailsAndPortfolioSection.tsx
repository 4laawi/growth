import React, { useState } from 'react';
import {
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  filterPortfolioProjects,
  computeStaggerDelayMs,
} from '../data/studioData';
import { BrowserProjectCard, useSectionReveal } from './ui/StudioPrimitives';
import { MobileShowcaseRail } from './ui/MobileShowcaseRail';

interface DetailsAndPortfolioSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
}

const EASE_OUT_EXPO = 'cubic-bezier(0.22, 1, 0.36, 1)';

export function DetailsAndPortfolioSection({
  onSelectProject,
}: DetailsAndPortfolioSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    'todos' | PortfolioProject['category']
  >('todos');

  const showcaseReveal = useSectionReveal<HTMLDivElement>();

  const filteredProjects = filterPortfolioProjects(
    PORTFOLIO_PROJECTS,
    selectedCategory
  );

  return (
    <section
      id="portfolio"
      data-theme-section="true"
      aria-labelledby="portfolio-heading"
      className="max-md:min-h-[100svh] max-md:flex max-md:flex-col max-md:justify-center max-md:snap-start max-md:scroll-mt-0 max-md:pt-20 max-md:pb-14 md:scroll-mt-24 bg-transparent md:py-20 lg:py-24 overflow-x-clip transition-colors duration-500 ease-out"
    >
      {/* Real Portfolio Projects & Case Studies Showcase */}
      <div
        ref={showcaseReveal.ref}
        id="portfolio-showcase"
        data-section-revealed={showcaseReveal.isRevealed ? 'true' : 'false'}
        className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 md:px-10 lg:px-16"
      >
        <div
          style={{
            opacity: showcaseReveal.isRevealed ? 1 : 0,
            transform: showcaseReveal.isRevealed
              ? 'translate3d(0, 0, 0)'
              : 'translate3d(0, 20px, 0)',
            transition: `opacity 600ms ${EASE_OUT_EXPO}, transform 600ms ${EASE_OUT_EXPO}`,
          }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 md:gap-5 mb-6 md:mb-12"
        >
          <div>
            <p className="hidden md:block text-xs font-mono-code uppercase tracking-widest text-[#0D5FF9] mb-2">
              Portofoliu
            </p>
            <h2
              id="portfolio-heading"
              className="text-[clamp(1.75rem,7.2vw,2.3rem)] md:text-[clamp(1.85rem,4vw,3.3rem)] font-extrabold tracking-[-0.035em] leading-[1.08] text-[#141517]"
            >
              <span className="md:hidden">Proiecte reale.</span>
              <span className="hidden md:inline">
                Proiecte reale. Next.js, WordPress, WooCommerce.
              </span>
            </h2>
            <p className="md:hidden mt-1.5 text-[13.5px] text-neutral-500">
              Glisează proiectele și apasă pe cel apropiat de afacerea ta.
            </p>
          </div>

          {/* Interactive Category Filter Controls (Tablet & Desktop; phone swipes all 6 cleanly) */}
          <div className="hidden md:block overflow-x-auto scrollbar-hide max-w-full self-stretch lg:self-end shrink-0">
            <div className="inline-flex items-center gap-1.5 bg-neutral-100 p-1.5 rounded-full">
              {(
                [
                  { id: 'todos', label: 'Toate proiectele (6)' },
                  { id: 'gobierno', label: 'Clinici & Prezentare' },
                  { id: 'experiencia', label: 'Imobiliare & Rezervări' },
                  { id: 'producto', label: 'Magazin Online' },
                  { id: 'identidad', label: 'Brand & Catalog' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`min-h-[36px] px-4 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer active:scale-[0.98] ${selectedCategory === tab.id
                      ? 'bg-[#141517] text-white shadow-sm'
                      : 'text-neutral-600 hover:text-[#141517]'
                    }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Phone (< 768px): Compact Snap-Scroll Portfolio Rail */}
        <div className="md:hidden pb-2">
          <MobileShowcaseRail
            variant="portfolio"
            projects={filteredProjects}
            onSelectProject={onSelectProject}
          />
        </div>

        {/* Tablet (2-col) & Desktop (3-col) Real Project Showcase Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 pb-6">
          {filteredProjects.map((project, idx) => {
            const delayMs = computeStaggerDelayMs(idx, 75, 360);
            return (
              <div
                key={project.id}
                id={`portfolio-project-${project.id}`}
                style={{
                  opacity: showcaseReveal.isRevealed ? 1 : 0,
                  transform: showcaseReveal.isRevealed
                    ? 'translate3d(0, 0, 0)'
                    : 'translate3d(0, 22px, 0)',
                  transition: `opacity 600ms ${EASE_OUT_EXPO} ${delayMs}ms, transform 600ms ${EASE_OUT_EXPO} ${delayMs}ms`,
                }}
                className="flex scroll-mt-24"
              >
                <BrowserProjectCard
                  project={project}
                  onSelect={onSelectProject}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
