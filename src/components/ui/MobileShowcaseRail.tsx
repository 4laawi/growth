"use client";

import React, { useRef, useState } from 'react';
import {
  CLIENT_TRUST_BRANDS,
  FIGMA_LOGO_3D_SRC,
  FRAMER_LOGO_3D_SRC,
  LAYERED_SHOWCASE_CARDS,
} from './figma-framer-showcase';
import { PortfolioProject } from '../../data/studioData';
import { BrowserProjectCard } from './StudioPrimitives';
import { ArrowRight } from 'lucide-react';

interface MobileShowcaseRailProps {
  onSelectProjectById?: (projectId: string) => void;
  onOpenContact?: () => void;
  projects?: PortfolioProject[];
  onSelectProject?: (project: PortfolioProject) => void;
  variant?: 'showcase' | 'portfolio';
}

export function MobileShowcaseRail({
  onSelectProjectById,
  onOpenContact,
  projects,
  onSelectProject,
  variant = 'showcase',
}: MobileShowcaseRailProps) {
  const [centerIndex, setCenterIndex] = useState(0);
  const railRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const handleScroll = () => {
    const container = railRef.current;
    if (!container) return;

    const containerCenter = container.scrollLeft + container.clientWidth / 2;
    let closestIndex = 0;
    let closestDistance = Infinity;

    const itemsCount =
      variant === 'showcase'
        ? LAYERED_SHOWCASE_CARDS.length
        : projects?.length || 0;

    for (let i = 0; i < itemsCount; i++) {
      const itemEl = itemRefs.current[i];
      if (!itemEl) continue;
      const itemCenter = itemEl.offsetLeft + itemEl.offsetWidth / 2;
      const distance = Math.abs(itemCenter - containerCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = i;
      }
    }

    if (closestIndex !== centerIndex) {
      setCenterIndex(closestIndex);
    }
  };

  const scrollToIndex = (index: number) => {
    const container = railRef.current;
    const itemEl = itemRefs.current[index];
    if (!container || !itemEl) return;

    const offsetLeft =
      itemEl.offsetLeft - (container.clientWidth - itemEl.offsetWidth) / 2;

    container.scrollTo({ left: Math.max(0, offsetLeft), behavior: 'smooth' });
    setCenterIndex(index);
  };

  if (variant === 'showcase') {
    const activeItem = LAYERED_SHOWCASE_CARDS[centerIndex] || LAYERED_SHOWCASE_CARDS[0];

    return (
      <section
        id="figma-framer-showcase"
        aria-label="Design în Figma și dezvoltare Framer & Next.js"
        className="w-full py-12 px-4 sm:px-6 overflow-x-clip"
      >
        {/* Mobile Editorial Craft Intro Card */}
        <div className="max-w-[680px] mx-auto mb-7 rounded-[24px] bg-[#F7F4EE] dark:bg-[#131418] border border-[#EBE5D9] dark:border-white/10 p-5 sm:p-7 shadow-[0_14px_34px_-12px_rgba(20,21,23,0.06)]">
          <div className="flex items-center gap-2.5 mb-3">
            <img
              src={FIGMA_LOGO_3D_SRC}
              alt="Figma"
              referrerPolicy="no-referrer"
              className="w-8 h-8 object-contain -rotate-6"
            />
            <img
              src={FRAMER_LOGO_3D_SRC}
              alt="Framer"
              referrerPolicy="no-referrer"
              className="w-8 h-8 object-contain -ml-3 rotate-12"
            />
            <span className="text-[11px] font-mono-code uppercase tracking-widest text-[#0D5FF9] dark:text-[#7DD3FC] font-semibold">
              Figma + Framer &amp; Next.js
            </span>
          </div>

          <h2 className="text-[clamp(1.65rem,7vw,2.4rem)] font-extrabold tracking-[-0.035em] leading-[1.08] text-[#1D1B1A] dark:text-white">
            Design în{' '}
            <span className="font-serif italic font-normal">Figma</span>, lansat
            în{' '}
            <span className="font-serif italic font-normal text-[#0D5FF9] dark:text-[#7DD3FC]">
              Framer &amp; Next.js
            </span>
          </h2>

          <p className="mt-3 text-[14px] text-neutral-600 dark:text-neutral-300 leading-relaxed">
            Fiecare ecran este gândit pentru mobil de la zero: scor 100/100 Core
            Web Vitals și zero dependențe inutile.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12px] font-bold text-neutral-400 dark:text-neutral-500">
            {CLIENT_TRUST_BRANDS.map((brand) => (
              <span key={brand}>{brand}</span>
            ))}
          </div>
        </div>

        {/* Interactive Dual-Preview Mobile Rail */}
        <div
          ref={railRef}
          className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory pb-3 -mx-4 px-4 sm:-mx-6 sm:px-6 touch-pan-x scroll-smooth scrollbar-hide"
          onScroll={handleScroll}
          role="region"
          aria-label="Galerie proiecte recente"
        >
          {LAYERED_SHOWCASE_CARDS.map((item, idx) => (
            <div
              key={item.id}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              className={`snap-center shrink-0 w-[280px] sm:w-[320px] max-w-[82vw] transition-all duration-300 ${
                idx === centerIndex ? 'scale-[1.01] z-10' : 'opacity-85'
              }`}
            >
              <button
                type="button"
                onClick={() => {
                  if (onSelectProjectById) {
                    onSelectProjectById(item.projectId);
                  } else {
                    onOpenContact?.();
                  }
                }}
                aria-label={`Deschide studiul de caz ${item.title} (${item.client})`}
                className={`group relative rounded-[22px] bg-gradient-to-br ${item.surfaceClass} p-4 pt-5 pb-0 h-[240px] overflow-hidden text-left shadow-[0_14px_34px_-12px_rgba(0,0,0,0.14)] border border-neutral-200/70 dark:border-white/10 w-full cursor-pointer flex flex-col justify-end`}
              >
                <div className="relative w-full h-[200px]">
                  <div className="absolute left-0 top-1 w-[84%] h-[192px] rounded-t-xl overflow-hidden bg-white shadow-[0_12px_28px_rgba(0,0,0,0.22)] border border-white/40">
                    <img
                      src={item.primaryImage}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  <div className="absolute right-0 bottom-0 w-[42%] h-[170px] rounded-t-xl overflow-hidden bg-[#141517] shadow-[0_14px_30px_rgba(0,0,0,0.34)] border-2 border-b-0 border-white/80 rotate-2 z-10">
                    <img
                      src={item.secondaryImage}
                      alt={`${item.title} — versiune mobilă`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              </button>
            </div>
          ))}
        </div>

        {/* Active Project Meta Caption */}
        {activeItem && (
          <div className="max-w-[680px] mx-auto mt-3 flex items-center justify-between gap-2 px-1">
            <div className="min-w-0">
              <p className="text-[13px] font-bold text-[#141517] dark:text-white truncate">
                {activeItem.title}
              </p>
              <p className="text-[11px] font-mono-code text-[#0D5FF9] dark:text-[#7DD3FC] truncate">
                {activeItem.metricTag} · {activeItem.client}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectProjectById?.(activeItem.projectId)}
              className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-neutral-100 dark:bg-white/10 text-[11px] font-semibold text-[#141517] dark:text-white cursor-pointer"
            >
              <span>Detalii</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        )}

        {/* Progress dots */}
        <div className="flex items-center justify-center gap-1.5 mt-3">
          {LAYERED_SHOWCASE_CARDS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToIndex(idx)}
              aria-label={`Vezi proiectul ${item.title}`}
              className="p-1 cursor-pointer"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  idx === centerIndex
                    ? 'w-5 bg-[#0D5FF9]'
                    : 'w-1.5 bg-neutral-300 dark:bg-neutral-600'
                }`}
              />
            </button>
          ))}
        </div>
      </section>
    );
  }

  // Portfolio variant
  const items = projects || [];
  return (
    <div className="w-full">
      <div
        ref={railRef}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 touch-pan-x scroll-smooth scrollbar-hide"
        onScroll={handleScroll}
        role="region"
        aria-label="Portofoliu proiecte"
      >
        {items.map((project, idx) => (
          <div
            key={project.id}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            className={`snap-center shrink-0 w-[300px] sm:w-[340px] max-w-[88vw] transition-all duration-300 ${
              idx === centerIndex ? 'scale-[1.01] z-10' : 'opacity-85'
            }`}
          >
            <BrowserProjectCard
              project={project}
              onSelect={(p) => onSelectProject?.(p)}
            />
          </div>
        ))}
      </div>

      {/* Progress dots */}
      <div className="flex items-center justify-center gap-1.5 mt-3">
        {items.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => scrollToIndex(idx)}
            aria-label={`Vezi proiectul ${idx + 1}`}
            className="p-1 cursor-pointer"
          >
            <span
              className={`block h-1.5 rounded-full transition-all duration-300 ${
                idx === centerIndex
                  ? 'w-5 bg-[#0D5FF9]'
                  : 'w-1.5 bg-neutral-300 dark:bg-neutral-600'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
