"use client";

import React, { useState } from 'react';
import { FigmaSelectionFrame, MacBookHardwareFrame } from './StudioPrimitives';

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
        className="scroll-mt-20 py-10 px-4 sm:px-6"
      >
        <div className="max-w-[720px] mx-auto rounded-[28px] border border-neutral-200/90 bg-[#F5F6F8] text-[#141517] p-5 sm:p-8 grid gap-7 shadow-[0_4px_25px_rgba(0,0,0,0.03)]">
          {/* Core Philosophy + 4-Step Selector List */}
          <div className="space-y-5">
            <FigmaSelectionFrame
              mode="light"
              showMidHandles={false}
              className="inline-block px-3.5 py-1.5"
            >
              <h2
                id="de-cero-a-uno-heading-mobile"
                className="text-[clamp(1.75rem,7vw,2.6rem)] font-bold tracking-[-0.03em] leading-none"
              >
                Ziua 1, nu Ziua 100
              </h2>
            </FigmaSelectionFrame>

            <p className="text-[15px] sm:text-[16px] font-semibold leading-[1.5] tracking-[-0.01em] text-neutral-700">
              Fără pachete rigide sau costuri inutile. Diagnosticăm nevoile reale
              ale afacerii și lansăm rapid pe o fundație curată.
            </p>

            {/* All 4 Workflow Steps */}
            <div className="space-y-2">
              {PROCESS_STEPS.map((item, idx) => {
                const isActive = activeStepIdx === idx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStepIdx(idx)}
                    className={`w-full text-left p-3.5 min-h-[48px] rounded-xl border transition-all duration-200 cursor-pointer flex items-center gap-3 ${
                      isActive
                        ? 'bg-white border-[#0D5FF9] text-[#141517] shadow-sm'
                        : 'bg-white/65 border-neutral-200/80 text-neutral-700 hover:bg-white'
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
          </div>

          {/* Sleek MacBook Pro Display Mockup with Readable Step Detail */}
          <div className="flex flex-col items-center">
            <MacBookHardwareFrame className="max-w-[460px]">
              <div className="pt-2 flex items-center justify-between text-[10px] sm:text-xs font-mono-code text-white/85">
                <span>ROGROWTH.RO · FLUX TRANSPARENT</span>
                <span>ETAPA {activeStep.step}/04</span>
              </div>

              <div className="my-auto py-3 space-y-2">
                <p className="text-[11px] font-mono-code uppercase tracking-wider text-sky-200">
                  {activeStep.label} · {activeStep.deliverable}
                </p>
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight leading-snug">
                  {activeStep.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/95 leading-relaxed">
                  {activeStep.detail}
                </p>
              </div>

              {/* Interactive step selector inside the laptop screen */}
              <div className="grid grid-cols-4 gap-1.5 pt-2.5 border-t border-white/20">
                {PROCESS_STEPS.map((s, idx) => (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => setActiveStepIdx(idx)}
                    className={`px-1.5 py-1.5 rounded-md text-left transition-colors cursor-pointer ${
                      activeStepIdx === idx
                        ? 'bg-white text-[#0D5FF9] font-semibold'
                        : 'bg-white/10 text-white/85 hover:bg-white/20'
                    }`}
                  >
                    <span className="block text-[10px] font-mono-code leading-none mb-0.5">
                      {s.step}
                    </span>
                    <span className="block text-[10px] truncate">{s.label}</span>
                  </button>
                ))}
              </div>
            </MacBookHardwareFrame>

            <button
              type="button"
              onClick={() =>
                onOpenContact('Site de prezentare simplu (€300 – €400)')
              }
              className="mt-6 w-full min-h-[46px] px-6 py-3.5 rounded-full bg-[#0D5FF9] hover:bg-[#256EFF] text-white text-[14px] font-semibold tracking-tight transition-colors duration-200 cursor-pointer shadow-[0_8px_22px_rgba(13,95,249,0.22)]"
            >
              Solicită diagnostic &amp; ofertă
            </button>
          </div>
        </div>
      </section>

      {/* Website Types Section */}
      <section id="tipuri-site-mobile" className="py-8 px-4 sm:px-6">
        <div className="max-w-[720px] mx-auto flex flex-col gap-5">
          <div className="text-center">
            <p className="text-[11px] font-mono-code uppercase tracking-widest text-[#0D5FF9] mb-2">
              Ce tip de site ți se potrivește?
            </p>
            <h2 className="text-[clamp(1.65rem,6.5vw,2.4rem)] font-extrabold tracking-[-0.035em] leading-tight text-[#141517]">
              Alege tipul potrivit de site
            </h2>
          </div>

          {/* Horizontal pill scroll */}
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-2 pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 scroll-smooth scrollbar-hide">
            {WEBSITE_TYPES_CATALOG.map((type, idx) => (
              <button
                key={type.id}
                type="button"
                onClick={() => setActiveWebsiteTypeIdx(idx)}
                className={`snap-center shrink-0 min-h-[40px] px-4 py-2 rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  activeWebsiteTypeIdx === idx
                    ? 'bg-[#141517] text-white shadow-sm'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                }`}
              >
                {type.shortTitle} · {type.priceRange}
              </button>
            ))}
          </div>

          {/* Active type details */}
          <div className="rounded-[24px] bg-neutral-50/90 border border-neutral-200/90 p-5 sm:p-6 grid gap-5">
            <div>
              <div className="flex items-center justify-between text-xs font-mono-code text-[#0D5FF9] mb-1.5">
                <span>TIPUL 0{activeWebsiteType.index} / 06</span>
                <span className="font-bold tabular-nums">
                  {activeWebsiteType.priceRange}
                </span>
              </div>
              <h3 className="text-xl font-extrabold text-[#141517] tracking-tight leading-tight">
                {activeWebsiteType.shortTitle}
              </h3>
            </div>

            <p className="text-[14.5px] sm:text-[15px] text-neutral-600 leading-relaxed">
              {activeWebsiteType.description}
            </p>

            <button
              type="button"
              onClick={() => onOpenContact(activeWebsiteType.preset)}
              className="w-full min-h-[44px] py-3 px-5 rounded-full bg-[#0D5FF9] hover:bg-[#004AD9] text-white text-[13px] font-semibold tracking-tight transition-all duration-200 inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Cere ofertă: {activeWebsiteType.shortTitle}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
