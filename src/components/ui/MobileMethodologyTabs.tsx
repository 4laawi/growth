"use client";

import React, { useState } from 'react';
import { FigmaSelectionFrame } from './StudioPrimitives';
import { ArrowRight } from 'lucide-react';

const PROCESS_STEPS = [
  {
    step: '01',
    label: 'Diagnostic',
    title: 'Diagnostic & Evaluare',
    deliverable: 'Diagnostic comercial gratuit',
    detail:
      'Analizăm oferta, publicul țintă și obiectivele de vânzare pentru a defini structura exactă.',
  },
  {
    step: '02',
    label: 'Recomandare',
    title: 'Recomandare Strategică',
    deliverable: 'Fără pachete inutile',
    detail:
      'Alegem tipul optim de pagină: landing page de campanie, site de prezentare sau magazin online.',
  },
  {
    step: '03',
    label: 'Acord Ferm',
    title: 'Ofertă & Scop Clar în Scris',
    deliverable: '30% avans / 70% la predare',
    detail:
      'Definim termenele de livrare, paginile incluse și costurile clare înainte de start.',
  },
  {
    step: '04',
    label: 'Lansare',
    title: 'Dezvoltare, Revizii & Lansare',
    deliverable: '100% proprietatea ta',
    detail:
      'Design, dezvoltare, 2 runde de revizii, conectare domeniu și predare completă a codului.',
  },
];

const WEBSITE_TYPES_CATALOG = [
  {
    id: 'site-prezentare',
    index: 1,
    shortTitle: 'Site de prezentare',
    priceRange: '€300–€400',
    description:
      'Ideal pentru profesioniști liberali, clinici, cabinete, agenții și B2B. Punere rapidă online, design curat, SEO on-page.',
    preset: 'Site de prezentare simplu (€300 – €400)',
  },
  {
    id: 'site-conversie',
    index: 2,
    shortTitle: 'Site Conversie',
    priceRange: '€700–€1.200',
    description:
      'Funnel lead-gen, pagini dedicate de servicii, formulare interactive și vizibilitate organică în Google.',
    preset: 'Site avansat orientat spre conversie (€700 – €1.200)',
  },
  {
    id: 'magazin-online',
    index: 3,
    shortTitle: 'Magazin Online',
    priceRange: '€1.000–€2.300+',
    description:
      'Catalog produse, variante, stoc, checkout rapid, plăți securizate cu cardul și generare automată AWB.',
    preset: 'Magazin online / Aplicație web (€1.000 – €2.300+)',
  },
  {
    id: 'site-programari',
    index: 4,
    shortTitle: 'Programări Online',
    priceRange: '€700–€1.200',
    description:
      'Sisteme de programări pentru clinici, saloane și închirieri auto — calendar clar și preluare rapidă pe WhatsApp.',
    preset: 'Site cu programări online / Landing Page Ads',
  },
  {
    id: 'lp-ads',
    index: 5,
    shortTitle: 'Landing Page Ads',
    priceRange: '€300–€600',
    description:
      'Pagini dedicate pentru campanii Google Ads și Meta Ads, optimizate pentru viteză mobilă și apeluri directe.',
    preset: 'Site cu programări online / Landing Page Ads',
  },
  {
    id: 'identitate-digitala',
    index: 6,
    shortTitle: 'Identitate Digitală',
    priceRange: '€1.200–€2.500+',
    description:
      'Design complet fără șabloane, arhitectură multilingvă RO/EN, copywriting și SEO tehnic din Ziua 1.',
    preset: 'Magazin online / Aplicație web (€1.000 – €2.300+)',
  },
];

interface MobileMethodologyTabsProps {
  onOpenContact: (presetService?: string) => void;
}

export function MobileMethodologyTabs({
  onOpenContact,
}: MobileMethodologyTabsProps) {
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const [activeWebsiteTypeIdx, setActiveWebsiteTypeIdx] = useState<number>(0);

  const activeStep = PROCESS_STEPS[activeStepIdx];
  const activeWebsiteType = WEBSITE_TYPES_CATALOG[activeWebsiteTypeIdx];

  return (
    <div className="w-full bg-transparent transition-colors duration-500 ease-out">
      {/* Methodology Section */}
      <section
        id="metodologia"
        aria-labelledby="de-cero-a-uno-heading-mobile"
        className="max-md:min-h-[100svh] max-md:flex max-md:flex-col max-md:justify-center max-md:snap-start max-md:scroll-mt-0 max-md:pt-20 max-md:pb-14 md:scroll-mt-20 md:py-16 px-4 sm:px-6 md:px-10"
      >
        <div className="max-w-[920px] w-full mx-auto rounded-[22px] md:rounded-[28px] border border-neutral-200/90 bg-[#F5F6F8] text-[#141517] p-5 sm:p-7 md:p-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center shadow-[0_4px_25px_rgba(0,0,0,0.03)]">
          {/* Phone (< 768px): Clean, scannable 4-step list with zero accordion button clutter */}
          <div className="md:hidden space-y-4">
            <div>
              <h2
                id="de-cero-a-uno-heading-mobile"
                className="text-[clamp(1.65rem,7vw,2.15rem)] font-bold tracking-[-0.03em] leading-[1.1]"
              >
                Ziua 1, nu Ziua 100
              </h2>
              <p className="mt-2 text-[14px] leading-[1.5] text-neutral-600">
                Fără pachete rigide. Diagnostic clar și lansare rapidă.
              </p>
            </div>

            <ol className="divide-y divide-neutral-200/80 border-y border-neutral-200/80">
              {PROCESS_STEPS.map((item) => (
                <li key={item.step} className="py-3 flex items-start gap-3">
                  <span className="text-[11px] font-mono-code font-bold text-[#0D5FF9] pt-0.5 shrink-0 tabular-nums">
                    {item.step}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[14.5px] font-bold text-[#141517] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-[13px] text-neutral-600 leading-snug">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <button
              type="button"
              onClick={() =>
                onOpenContact('Site de prezentare simplu (€300 – €400)')
              }
              className="w-full min-h-[44px] px-6 py-2.5 rounded-full bg-[#0D5FF9] hover:bg-[#004AD9] active:scale-[0.98] text-white text-[14px] font-semibold tracking-tight transition-all duration-200 inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Solicită diagnostic gratuit</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>

          {/* Tablet (768px - 1023px): Core Philosophy + 4-Step Interactive Selector */}
          <div className="hidden md:block md:col-span-6 space-y-4">
            <FigmaSelectionFrame
              mode="light"
              showMidHandles={false}
              className="inline-block px-3.5 py-1.5"
            >
              <h2 className="text-[clamp(1.65rem,6.5vw,2.5rem)] font-bold tracking-[-0.03em] leading-none">
                Ziua 1, nu Ziua 100
              </h2>
            </FigmaSelectionFrame>

            <p className="text-[15.5px] font-semibold leading-[1.5] tracking-[-0.01em] text-neutral-700">
              Fără pachete rigide sau costuri inutile. Diagnosticăm nevoile reale
              ale afacerii și lansăm rapid pe o fundație curată.
            </p>

            <div className="space-y-2 pt-1">
              {PROCESS_STEPS.map((item, idx) => {
                const isActive = activeStepIdx === idx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStepIdx(idx)}
                    aria-expanded={isActive}
                    className={`w-full text-left p-3.5 min-h-[48px] rounded-xl border transition-all duration-200 active:scale-[0.99] cursor-pointer flex items-center gap-3 ${
                      isActive
                        ? 'bg-white border-[#0D5FF9] text-[#141517] shadow-sm'
                        : 'bg-white/75 border-neutral-200/80 text-neutral-700 hover:bg-white'
                    }`}
                  >
                    <span
                      className={`text-xs font-mono-code font-bold px-2 py-1 rounded shrink-0 ${
                        isActive
                          ? 'bg-[#0D5FF9] text-white'
                          : 'bg-neutral-100 text-neutral-600'
                      }`}
                    >
                      {item.step}
                    </span>
                    <span className="text-sm font-bold truncate">
                      {item.title}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() =>
                onOpenContact('Site de prezentare simplu (€300 – €400)')
              }
              className="mt-2 min-h-[46px] px-6 py-3 rounded-full bg-[#0D5FF9] hover:bg-[#004AD9] active:scale-[0.98] text-white text-[14px] font-semibold tracking-tight transition-all duration-200 inline-flex items-center justify-center gap-2 cursor-pointer shadow-[0_8px_22px_rgba(13,95,249,0.22)]"
            >
              <span>Solicită diagnostic &amp; ofertă</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>

          {/* Tablet (768px - 1023px): Clean Cobalt Detail Card on the Right */}
          <div className="hidden md:flex md:col-span-6 flex-col justify-between rounded-[22px] bg-gradient-to-br from-[#0D5FF9] via-[#1C64F2] to-[#3B76F6] p-7 text-white min-h-[300px] shadow-[0_18px_40px_rgba(13,95,249,0.24)]">
            <div className="flex items-center justify-between text-xs font-mono-code text-white/80 pb-4 border-b border-white/20">
              <span>ROGROWTH.RO · FLUX TRANSPARENT</span>
              <span className="tabular-nums">ETAPA {activeStep.step}/04</span>
            </div>

            <div className="my-auto py-5 space-y-3">
              <p className="text-xs font-mono-code uppercase tracking-wider text-sky-200">
                {activeStep.label} · {activeStep.deliverable}
              </p>
              <h3 className="text-2xl font-bold text-white tracking-tight leading-snug">
                {activeStep.title}
              </h3>
              <p className="text-sm text-white/95 leading-relaxed">
                {activeStep.detail}
              </p>
            </div>

            <div className="pt-3 border-t border-white/20 text-xs font-mono-code text-white/80">
              30% avans · 70% la lansare · 2 revizii incluse
            </div>
          </div>
        </div>
      </section>

      {/* Website Types Section (Tablet only; on phones Pricing already covers tiers without 6 redundant tabs) */}
      <section id="tipuri-site-mobile" className="hidden md:block py-12 px-10">
        <div className="max-w-[920px] mx-auto flex flex-col gap-5">
          <div className="text-center">
            <p className="text-[11px] font-mono-code uppercase tracking-widest text-[#0D5FF9] mb-2">
              Ce tip de site ți se potrivește?
            </p>
            <h2 className="text-[clamp(1.6rem,6vw,2.4rem)] font-extrabold tracking-[-0.035em] leading-tight text-[#141517]">
              Alege tipul potrivit de site
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Tipuri de site-uri web"
            className="grid grid-cols-3 gap-2"
          >
            {WEBSITE_TYPES_CATALOG.map((type, idx) => (
              <button
                key={type.id}
                type="button"
                role="tab"
                aria-selected={activeWebsiteTypeIdx === idx}
                onClick={() => setActiveWebsiteTypeIdx(idx)}
                className={`min-h-[44px] px-4 py-2.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap cursor-pointer active:scale-[0.98] ${
                  activeWebsiteTypeIdx === idx
                    ? 'bg-[#141517] text-white shadow-sm'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                }`}
              >
                {type.shortTitle} · {type.priceRange}
              </button>
            ))}
          </div>

          <div className="rounded-[24px] bg-neutral-50/90 border border-neutral-200/90 p-8 flex flex-row items-center justify-between gap-5">
            <div className="space-y-2 max-w-[540px]">
              <div className="flex items-center gap-4 text-xs font-mono-code text-[#0D5FF9]">
                <span>TIPUL 0{activeWebsiteType.index} / 06</span>
                <span className="font-bold tabular-nums">
                  {activeWebsiteType.priceRange}
                </span>
              </div>
              <h3 className="text-2xl font-extrabold text-[#141517] tracking-tight leading-tight">
                {activeWebsiteType.shortTitle}
              </h3>
              <p className="text-[15px] text-neutral-600 leading-relaxed">
                {activeWebsiteType.description}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenContact(activeWebsiteType.preset)}
              className="shrink-0 min-h-[46px] py-3 px-6 rounded-full bg-[#0D5FF9] hover:bg-[#004AD9] active:scale-[0.98] text-white text-[13.5px] font-semibold tracking-tight transition-all duration-200 inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Cere ofertă: {activeWebsiteType.shortTitle}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
