"use client";

import React, { useEffect, useRef, useState } from 'react';
import {
  FIGMA_LOGO_3D_SRC,
  FRAMER_LOGO_3D_SRC,
  LAYERED_SHOWCASE_CARDS,
} from './figma-framer-showcase';
import { PortfolioProject } from '../../data/studioData';
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';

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
  const [isAutoPaused, setIsAutoPaused] = useState(false);
  const railRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const centerIndexRef = useRef(0);

  const itemsCount =
    variant === 'showcase'
      ? LAYERED_SHOWCASE_CARDS.length
      : projects?.length || 0;

  useEffect(() => {
    centerIndexRef.current = centerIndex;
  }, [centerIndex]);

  useEffect(() => {
    setCenterIndex(0);
    centerIndexRef.current = 0;
    if (railRef.current) {
      railRef.current.scrollTo({ left: 0 });
    }
  }, [projects?.length]);

  useEffect(() => {
    if (variant !== 'portfolio' || itemsCount <= 1 || isAutoPaused) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      const nextIndex = (centerIndexRef.current + 1) % itemsCount;
      const container = railRef.current;
      const itemEl = itemRefs.current[nextIndex];
      if (!container || !itemEl) return;

      container.scrollTo({
        left: itemEl.offsetLeft,
        behavior: 'smooth',
      });
      setCenterIndex(nextIndex);
      centerIndexRef.current = nextIndex;
    }, 3200);

    return () => window.clearInterval(timer);
  }, [variant, itemsCount, isAutoPaused]);

  const handleScroll = () => {
    const container = railRef.current;
    if (!container || itemsCount === 0) return;

    if (variant === 'portfolio') {
      const containerLeft = container.scrollLeft;
      let closestIndex = 0;
      let closestDistance = Infinity;

      for (let i = 0; i < itemsCount; i++) {
        const itemEl = itemRefs.current[i];
        if (!itemEl) continue;
        const distance = Math.abs(itemEl.offsetLeft - containerLeft);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = i;
        }
      }

      if (closestIndex !== centerIndex) {
        setCenterIndex(closestIndex);
      }
      return;
    }

    const containerCenter = container.scrollLeft + container.clientWidth / 2;
    let closestIndex = 0;
    let closestDistance = Infinity;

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
    const clamped = Math.max(0, Math.min(itemsCount - 1, index));
    const container = railRef.current;
    const itemEl = itemRefs.current[clamped];
    if (!container || !itemEl) return;

    if (variant === 'portfolio') {
      container.scrollTo({
        left: itemEl.offsetLeft,
        behavior: 'smooth',
      });
      setCenterIndex(clamped);
      return;
    }

    const offsetLeft =
      itemEl.offsetLeft - (container.clientWidth - itemEl.offsetWidth) / 2;

    container.scrollTo({ left: Math.max(0, offsetLeft), behavior: 'smooth' });
    setCenterIndex(clamped);
  };

  if (variant === 'showcase') {
    const activeItem = LAYERED_SHOWCASE_CARDS[centerIndex] || LAYERED_SHOWCASE_CARDS[0];

    return (
      <section
        id="figma-framer-showcase"
        aria-label="Design în Figma și dezvoltare Framer & Next.js"
        className="w-full py-6 md:py-16 px-4 sm:px-6 md:px-10 overflow-x-clip"
      >
        {/* Clean Editorial Craft Card (No duplicate carousel on phones — Portfolio follows right below) */}
        <div className="max-w-[920px] mx-auto md:mb-8 rounded-[22px] md:rounded-[24px] bg-[#F7F4EE] dark:bg-[#131418] border border-[#EBE5D9] dark:border-white/10 p-5 sm:p-7 md:p-9 shadow-[0_10px_28px_-12px_rgba(20,21,23,0.06)]">
          <div className="flex items-center gap-2.5 mb-2.5">
            <img
              src={FIGMA_LOGO_3D_SRC}
              alt="Figma"
              referrerPolicy="no-referrer"
              className="w-7 h-7 object-contain -rotate-6"
            />
            <img
              src={FRAMER_LOGO_3D_SRC}
              alt="Framer"
              referrerPolicy="no-referrer"
              className="w-7 h-7 object-contain -ml-3 rotate-12"
            />
            <span className="text-[11px] font-mono-code uppercase tracking-widest text-[#0D5FF9] dark:text-[#7DD3FC] font-semibold">
              Figma + Next.js
            </span>
          </div>

          <h2 className="text-[clamp(1.45rem,6vw,2.4rem)] font-extrabold tracking-[-0.035em] leading-[1.1] text-[#1D1B1A] dark:text-white">
            Design în{' '}
            <span className="font-serif italic font-normal">Figma</span>, codat
            curat în{' '}
            <span className="font-serif italic font-normal text-[#0D5FF9] dark:text-[#7DD3FC]">
              Framer &amp; Next.js
            </span>
          </h2>

          <p className="mt-2.5 text-[14px] sm:text-[15.5px] text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-[560px]">
            Optimizat pentru mobil de la zero: viteză 100/100 și zero dependențe inutile.
          </p>
        </div>

        {/* Tablet (768px - 1023px): Dual-Preview Showcase Rail */}
        <div className="hidden md:block">
          <div
            ref={railRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3 touch-pan-x scroll-smooth scrollbar-hide"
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
                className={`snap-center shrink-0 w-[380px] transition-all duration-300 ${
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
                  aria-label={`Vezi proiectul ${item.title} (${item.client}) în portofoliu`}
                  className={`group relative rounded-[22px] bg-gradient-to-br ${item.surfaceClass} p-4 pt-5 pb-0 h-[250px] overflow-hidden text-left shadow-[0_14px_34px_-12px_rgba(0,0,0,0.14)] border border-neutral-200/70 dark:border-white/10 w-full cursor-pointer flex flex-col justify-end active:scale-[0.99] transition-transform`}
                >
                  <div className="relative w-full h-[210px]">
                    <div className="absolute left-0 top-1 w-[84%] h-[202px] rounded-t-xl overflow-hidden bg-white shadow-[0_12px_28px_rgba(0,0,0,0.22)] border border-white/40">
                      <img
                        src={item.primaryImage}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>

                    <div className="absolute right-0 bottom-0 w-[42%] h-[180px] rounded-t-xl overflow-hidden bg-[#141517] shadow-[0_14px_30px_rgba(0,0,0,0.34)] border-2 border-b-0 border-white/80 rotate-2 z-10">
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

          {activeItem && (
            <div className="max-w-[920px] mx-auto mt-3 flex items-center justify-between gap-3 px-0.5">
              <div className="min-w-0 flex-1">
                <p className="text-[13.5px] font-bold text-[#141517] dark:text-white truncate">
                  {activeItem.title}
                </p>
                <p className="text-[11.5px] font-mono-code text-[#0D5FF9] dark:text-[#7DD3FC] truncate">
                  {activeItem.metricTag} · {activeItem.client}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => scrollToIndex(centerIndex - 1)}
                  disabled={centerIndex === 0}
                  aria-label="Proiectul anterior din galerie"
                  className="w-11 h-11 rounded-full border border-neutral-200 dark:border-white/15 bg-white dark:bg-[#131417] text-[#141517] dark:text-white flex items-center justify-center disabled:opacity-35 active:scale-95 transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToIndex(centerIndex + 1)}
                  disabled={centerIndex === LAYERED_SHOWCASE_CARDS.length - 1}
                  aria-label="Proiectul următor din galerie"
                  className="w-11 h-11 rounded-full border border-neutral-200 dark:border-white/15 bg-white dark:bg-[#131417] text-[#141517] dark:text-white flex items-center justify-center disabled:opacity-35 active:scale-95 transition-all cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectProjectById?.(activeItem.projectId)}
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-neutral-100 dark:bg-white/10 text-[12px] font-semibold text-[#141517] dark:text-white hover:bg-neutral-200 dark:hover:bg-white/20 active:scale-[0.98] cursor-pointer"
                >
                  <span>Vezi jos</span>
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    );
  }

  // Portfolio variant (used on Phone < 768px): single-card auto-looping carousel with progress dots
  const items = projects || [];
  return (
    <div
      className="w-full"
      onTouchStart={() => setIsAutoPaused(true)}
      onTouchEnd={() => setIsAutoPaused(false)}
      onPointerDown={() => setIsAutoPaused(true)}
      onPointerUp={() => setIsAutoPaused(false)}
      onMouseEnter={() => setIsAutoPaused(true)}
      onMouseLeave={() => setIsAutoPaused(false)}
    >
      <div
        ref={railRef}
        className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-1 touch-pan-x scroll-smooth scrollbar-hide"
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
            className="snap-center shrink-0 w-full"
          >
            {project.liveUrl.startsWith('http') ? (
              <a
                id={`portfolio-project-${project.id}`}
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Vizitează site-ul ${project.title}`}
                className="group block w-full scroll-mt-24 text-left rounded-2xl bg-white dark:bg-[#131417] border border-neutral-200/80 dark:border-white/10 overflow-hidden shadow-[0_8px_24px_rgba(20,21,23,0.06)] active:scale-[0.99] transition-transform cursor-pointer"
              >
                <div className="aspect-[16/10] bg-neutral-100 dark:bg-neutral-900 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-[15px] font-bold text-[#141517] dark:text-white truncate leading-snug">
                      {project.title.split('—')[0].trim()}
                    </h3>
                    <p className="mt-0.5 text-[12px] text-neutral-500 dark:text-neutral-400 truncate">
                      {project.categoryLabel.split('·')[0].trim()}
                    </p>
                  </div>
                  <span className="w-9 h-9 rounded-full bg-neutral-100 dark:bg-white/10 text-[#0D5FF9] dark:text-[#7DD3FC] flex items-center justify-center shrink-0">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </a>
            ) : (
              <button
                id={`portfolio-project-${project.id}`}
                type="button"
                onClick={() => onSelectProject?.(project)}
                aria-label={`Cere ofertă similară cu ${project.title}`}
                className="group w-full scroll-mt-24 text-left rounded-2xl bg-white dark:bg-[#131417] border border-neutral-200/80 dark:border-white/10 overflow-hidden shadow-[0_8px_24px_rgba(20,21,23,0.06)] active:scale-[0.99] transition-transform cursor-pointer"
              >
                <div className="aspect-[16/10] bg-neutral-100 dark:bg-neutral-900 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-[15px] font-bold text-[#141517] dark:text-white truncate leading-snug">
                      {project.title.split('—')[0].trim()}
                    </h3>
                    <p className="mt-0.5 text-[12px] text-neutral-500 dark:text-neutral-400 truncate">
                      {project.categoryLabel.split('·')[0].trim()}
                    </p>
                  </div>
                  <span className="w-9 h-9 rounded-full bg-neutral-100 dark:bg-white/10 text-[#0D5FF9] dark:text-[#7DD3FC] flex items-center justify-center shrink-0">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </button>
            )}
          </div>
        ))}
      </div>

      {items.length > 1 && (
        <div className="mt-2.5 flex items-center justify-center">
          <div className="flex items-center gap-1" role="tablist" aria-label="Indicator portofoliu">
            {items.map((project, idx) => (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={idx === centerIndex}
                aria-label={`Proiectul ${idx + 1}: ${project.title.split('—')[0].trim()}`}
                onClick={() => scrollToIndex(idx)}
                className="min-h-[44px] px-1.5 flex items-center justify-center cursor-pointer"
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
      )}
    </div>
  );
}
