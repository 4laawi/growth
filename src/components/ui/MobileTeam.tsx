"use client";

import React from 'react';
import { scrollToVisibleElement } from '../../data/studioData';
import { SectionHeader } from './StudioPrimitives';
import { ArrowRight } from 'lucide-react';

const FRAMEWORK_LOGOS = [
  { id: 'nextjs', name: 'Next.js', role: 'App Router & SSR', src: '/assets/framework--logos/nextjs.png' },
  { id: 'tailwind', name: 'Tailwind CSS', role: 'Design System', src: '/assets/framework--logos/taiwlind-logo.webp' },
  { id: 'webdesign', name: 'Figma & UI/UX', role: 'Prototip & Flux', src: '/assets/framework--logos/web-design.png' },
  { id: 'angular', name: 'Angular', role: 'Portaluri B2B', src: '/assets/framework--logos/angular-logo.webp' },
  { id: 'html', name: 'HTML5', role: 'SEO Semantic', src: '/assets/framework--logos/html-logo.webp' },
  { id: 'css', name: 'CSS3', role: '60fps Fluid', src: '/assets/framework--logos/css.webp' },
  { id: 'python', name: 'Python', role: 'Automatizări', src: '/assets/framework--logos/python-logo.webp' },
  { id: 'mysql', name: 'MySQL', role: 'Date & Stoc', src: '/assets/framework--logos/mysql-logo.webp' },
];

export function MobileTeam({ onOpenCareersModal }: { onOpenCareersModal?: () => void }) {
  return (
    <section
      id="equipo"
      data-theme-section="true"
      aria-labelledby="equipo-heading-mobile"
      className="bg-transparent py-12 md:py-16 px-4 sm:px-6 md:px-10 transition-colors duration-500 ease-out overflow-x-clip"
    >
      <div className="max-w-[920px] mx-auto">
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
          description="Toate tehnologiile de producție la o privire — cod curat, testat pe telefon și fără șabloane greoaie."
          align="center"
        />

        {/* Scannable 2x4 (Phone) / 4x2 (Tablet) Architecture Grid — All labels always visible */}
        <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-3.5">
          {FRAMEWORK_LOGOS.map((tech) => (
            <div
              key={tech.id}
              className="rounded-2xl bg-white dark:bg-[#131417] border border-neutral-200/80 dark:border-white/10 p-3.5 sm:p-4 flex items-center gap-3 shadow-[0_6px_18px_rgba(20,21,23,0.04)]"
            >
              <div className="w-10 h-10 rounded-xl bg-neutral-50 dark:bg-white/5 border border-neutral-100 dark:border-white/10 p-1.5 flex items-center justify-center shrink-0">
                <img
                  src={tech.src}
                  alt={tech.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[13px] font-bold text-[#141517] dark:text-white truncate">
                  {tech.name}
                </p>
                <p className="text-[11px] font-mono-code text-neutral-500 dark:text-neutral-400 truncate">
                  {tech.role}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* In-flow CTA */}
        <div className="mt-7 text-center">
          <button
            type="button"
            onClick={() => {
              if (onOpenCareersModal) onOpenCareersModal();
              else {
                scrollToVisibleElement('portfolio');
              }
            }}
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-3 rounded-full bg-[#0D5FF9] hover:bg-[#004AD9] active:scale-[0.98] text-white text-[14px] font-semibold tracking-tight transition-all duration-200 shadow-[0_8px_20px_rgba(13,95,249,0.24)] cursor-pointer"
          >
            <span>Vezi proiectele realizate</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </div>
    </section>
  );
}
