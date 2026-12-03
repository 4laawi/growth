"use client";

import React, { useEffect, useRef, useState } from 'react';
import { SectionHeader } from './StudioPrimitives';

const FRAMEWORK_LOGOS = [
  { id: 'nextjs', name: 'Next.js', src: '/assets/framework--logos/nextjs.png' },
  { id: 'angular', name: 'Angular', src: '/assets/framework--logos/angular-logo.webp' },
  { id: 'tailwind', name: 'Tailwind CSS', src: '/assets/framework--logos/taiwlind-logo.webp' },
  { id: 'webdesign', name: 'UI/UX & Web Design', src: '/assets/framework--logos/web-design.png' },
  { id: 'html', name: 'HTML5', src: '/assets/framework--logos/html-logo.webp' },
  { id: 'css', name: 'CSS3', src: '/assets/framework--logos/css.webp' },
  { id: 'python', name: 'Python', src: '/assets/framework--logos/python-logo.webp' },
  { id: 'mysql', name: 'MySQL', src: '/assets/framework--logos/mysql-logo.webp' },
];

export function MobileTeam({ onOpenCareersModal }: { onOpenCareersModal?: () => void }) {
  const [centerIndex, setCenterIndex] = useState(3); // Start centered on "UI/UX & Web Design"
  const railRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const didInitRef = useRef(false);

  const scrollToIndex = (index: number) => {
    const container = railRef.current;
    const itemEl = itemRefs.current[index];
    if (!container || !itemEl) return;

    const offsetLeft =
      itemEl.offsetLeft - (container.clientWidth - itemEl.offsetWidth) / 2;

    container.scrollTo({ left: Math.max(0, offsetLeft), behavior: 'smooth' });
    setCenterIndex(index);
  };

  const handleScroll = () => {
    const container = railRef.current;
    if (!container) return;

    const containerCenter = container.scrollLeft + container.clientWidth / 2;
    let closestIndex = 0;
    let closestDistance = Infinity;

    FRAMEWORK_LOGOS.forEach((_, i) => {
      const itemEl = itemRefs.current[i];
      if (!itemEl) return;
      const itemCenter = itemEl.offsetLeft + itemEl.offsetWidth / 2;
      const distance = Math.abs(itemCenter - containerCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = i;
      }
    });

    if (closestIndex !== centerIndex) {
      setCenterIndex(closestIndex);
    }
  };

  // Initialize scroll position to center item once on mount
  useEffect(() => {
    const container = railRef.current;
    if (!container || didInitRef.current) return;

    const initScroll = () => {
      if (didInitRef.current) return;
      const centerItem = itemRefs.current[3];
      if (!centerItem || container.clientWidth === 0) return;
      const offsetLeft =
        centerItem.offsetLeft - (container.clientWidth - centerItem.offsetWidth) / 2;
      container.scrollLeft = Math.max(0, offsetLeft);
      didInitRef.current = true;
    };

    initScroll();
    const ro = new ResizeObserver(() => {
      initScroll();
    });
    ro.observe(container);
    return () => ro.disconnect();
  }, []);

  return (
    <section
      id="equipo"
      data-theme-section="true"
      aria-labelledby="equipo-heading-mobile"
      className="bg-transparent py-14 px-5 sm:px-6 transition-colors duration-500 ease-out overflow-x-clip"
    >
      <div className="max-w-[1240px] mx-auto">
        <SectionHeader
          id="equipo-heading-mobile"
          eyebrow="Tehnologii moderne & cod curat"
          title={
            <>
              Arhitectură pentru{' '}
              <span className="relative inline-block bg-[#0D5FF9]/[0.12] px-2.5 py-0.5 rounded-lg text-[#0D5FF9]">
                performanță.
              </span>
            </>
          }
          align="center"
        />

        {/* Horizontal Logo Rail */}
        <div className="mt-8">
          <p className="text-[11px] font-mono-code uppercase tracking-widest text-[#0D5FF9] text-center mb-4">
            Stack tehnic validat în producție
          </p>

          <div
            ref={railRef}
            className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory pt-2 pb-8 -mx-5 px-5 sm:-mx-6 sm:px-6 touch-pan-x scroll-smooth scrollbar-hide"
            onScroll={handleScroll}
            role="region"
            aria-label="Tehnologii folosite de RoGrowth"
          >
            {FRAMEWORK_LOGOS.map((logo, idx) => {
              const isSelected = idx === centerIndex;
              return (
                <button
                  key={logo.id}
                  type="button"
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  onClick={() => scrollToIndex(idx)}
                  aria-label={`${logo.name}${isSelected ? ' (selectat)' : ''}`}
                  className={`snap-center shrink-0 w-24 sm:w-28 transition-all duration-300 cursor-pointer relative text-center ${
                    isSelected ? 'scale-105 z-10' : 'opacity-65'
                  }`}
                >
                  <div
                    className={`w-full aspect-square rounded-2xl bg-white/95 dark:bg-neutral-800/80 flex items-center justify-center p-3.5 sm:p-4 border-2 transition-all duration-300 ${
                      isSelected
                        ? 'border-[#0D5FF9] shadow-[0_10px_24px_rgba(13,95,249,0.18)]'
                        : 'border-neutral-200/70 dark:border-neutral-700'
                    }`}
                  >
                    <img
                      src={logo.src}
                      alt={logo.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span
                    className={`absolute -bottom-6 left-1/2 -translate-x-1/2 text-[11px] font-semibold whitespace-nowrap transition-opacity duration-200 ${
                      isSelected
                        ? 'text-[#0D5FF9] opacity-100'
                        : 'text-neutral-500 opacity-0 pointer-events-none'
                    }`}
                  >
                    {logo.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Progress dots */}
          <div className="flex items-center justify-center gap-1.5 mt-1">
            {FRAMEWORK_LOGOS.map((logo, idx) => (
              <button
                key={logo.id}
                type="button"
                onClick={() => scrollToIndex(idx)}
                aria-label={`Selectează ${logo.name}`}
                className="p-1 cursor-pointer"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    idx === centerIndex
                      ? 'w-4 bg-[#0D5FF9]'
                      : 'w-1.5 bg-neutral-300 dark:bg-neutral-600'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* In-flow CTA */}
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => {
              if (onOpenCareersModal) onOpenCareersModal();
              else {
                const el = document.getElementById('portfolio');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-8 py-3.5 rounded-full bg-[#0D5FF9] hover:bg-[#004AD9] text-white text-[14px] font-semibold tracking-tight transition-all duration-200 shadow-[0_8px_20px_rgba(13,95,249,0.24)] cursor-pointer"
          >
            Vezi proiectele realizate
          </button>
        </div>
      </div>
    </section>
  );
}
