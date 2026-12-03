"use client";

import React, { useRef, useEffect, useState } from 'react';
import { ServiceCardItem, computeStaggerDelayMs } from '../../data/studioData';
import { SectionHeader } from './StudioPrimitives';
import { Check, ArrowRight } from 'lucide-react';

const CREARE_SITE_PACKAGES: ServiceCardItem[] = [
  {
    id: 'prezentare',
    number: '01',
    title: 'Site de Prezentare',
    priceBadge: '€300 – €400',
    deliveryBadge: '2–3 săptămâni',
    cardDescription: 'Pentru afaceri care vor o prezență online profesională, credibilă și rapidă.',
    bottomCaption: 'Design unic, CMS ușor, SEO 100/100, garanție 30 zile.',
    variant: 'cobalt',
    hasCta: true,
    ctaLabel: 'Selectează acest pachet',
    deliverables: [
      'Design unic, mobile-first (Figma)',
      'Dezvoltare Next.js / WordPress',
      'CMS ușor de administrat',
      'SEO on-page complet (100/100)',
      'Google Analytics + Search Console',
      'Formulare de contact + WhatsApp',
      'Găzduire securizată + SSL + CDN',
      'Garanție 30 zile post-lansare',
    ],
    timeline: '2–3 săptămâni',
  },
  {
    id: 'conversie',
    number: '02',
    title: 'Site Orientat Conversie',
    priceBadge: '€700 – €1.200',
    deliveryBadge: '3–5 săptămâni',
    cardDescription: 'Pentru afaceri care vor lead-uri, vânzări sau programări automate pe site.',
    bottomCaption: 'Funel conversie, CRM, automatizări, A/B test, suport 3 luni.',
    variant: 'cobalt-deep',
    hasCta: true,
    ctaLabel: 'Selectează acest pachet',
    deliverables: [
      'Tot ce include pachetul Prezentare',
      'Landing pages de campanie (A/B ready)',
      'Funel de conversie optimizat',
      'CRM integrat (lead-uri direct în inbox)',
      'Automatizări: email, SMS, WhatsApp',
      'Tracking evenimente (GA4, Meta, Google Ads)',
      'Testare A/B inclusă (2 variante)',
      'Suport prioritar 3 luni',
    ],
    timeline: '3–5 săptămâni',
  },
  {
    id: 'ecommerce',
    number: '03',
    title: 'Magazin Online / App Web',
    priceBadge: '€1.000 – €2.300+',
    deliveryBadge: '6–10 săptămâni',
    cardDescription: 'Pentru magazin online complet sau aplicație web custom (SaaS, portal, marketplace).',
    bottomCaption: 'Catalog produse, checkout 1-page, AWB automat, admin complet, SLA 6 luni.',
    variant: 'periwinkle',
    hasCta: true,
    ctaLabel: 'Selectează acest pachet',
    deliverables: [
      'Tot ce include pachetul Conversie',
      'Catalog produse cu variante & stoc',
      'Coș + Checkout optimizat (1-page)',
      'Plăți: Card (Stripe), ramburs, rate',
      'AWB automat (Cargus, FAN, Sameday)',
      'Panou admin: comenzi, clienți, rapoarte',
      'Cont client: istoric, reorder, wishlist',
      'Suport dedicat 6 luni + SLA',
    ],
    timeline: '6–10 săptămâni',
  },
];

function getPricingVariantClasses(variant: ServiceCardItem['variant']): string {
  switch (variant) {
    case 'cobalt':
      return 'bg-gradient-to-br from-[#141517] via-[#1A1B1E] to-[#141517]';
    case 'cobalt-deep':
      return 'bg-gradient-to-br from-[#0D5FF9] via-[#1C64F2] to-[#0D5FF9] relative';
    case 'periwinkle':
      return 'bg-gradient-to-br from-[#5E5CE6] via-[#6D6AEE] to-[#5E5CE6]';
    default:
      return 'bg-gradient-to-br from-[#141517] via-[#1A1B1E] to-[#141517]';
  }
}

interface MobilePricingCompareProps {
  onSelect: (card: ServiceCardItem) => void;
  className?: string;
}

export function MobilePricingCompare({ onSelect, className = '' }: MobilePricingCompareProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [centerIndex, setCenterIndex] = useState(1); // Start centered on Conversie (index 1)
  const [isInitialized, setIsInitialized] = useState(false);

  const scrollToIndex = (index: number) => {
    const container = railRef.current;
    const itemEl = itemRefs.current[index];
    if (!container || !itemEl) return;

    const containerRect = container.getBoundingClientRect();
    const itemRect = itemEl.getBoundingClientRect();
    const offsetLeft = itemRect.left - containerRect.left - (containerRect.width - itemRect.width) / 2;

    container.scrollTo({ left: container.scrollLeft + offsetLeft, behavior: 'smooth' });
    setCenterIndex(index);
  };

  const handleScroll = () => {
    const container = railRef.current;
    if (!container) return;

    const containerCenter = container.scrollLeft + container.clientWidth / 2;
    let closestIndex = 0;
    let closestDistance = Infinity;

    CREARE_SITE_PACKAGES.forEach((_, i) => {
      const itemEl = itemRefs.current[i];
      if (!itemEl) return;
      const itemCenter = itemEl.offsetLeft + itemEl.offsetWidth / 2;
      const distance = Math.abs(itemCenter - containerCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = i;
      }
    });

    setCenterIndex(closestIndex);
  };

  // Initialize scroll position to center item (Conversie)
  useEffect(() => {
    if (isInitialized) return;
    const container = railRef.current;
    if (!container) return;

    const initScroll = () => {
      const centerItem = itemRefs.current[centerIndex];
      if (!centerItem) return;
      const offsetLeft = centerItem.offsetLeft - (container.clientWidth - centerItem.offsetWidth) / 2;
      container.scrollLeft = Math.max(0, offsetLeft);
      setIsInitialized(true);
    };

    if (container.clientWidth > 0) {
      initScroll();
    } else {
      const ro = new ResizeObserver(() => {
        initScroll();
        ro.disconnect();
      });
      ro.observe(container);
    }
  }, [centerIndex]);

  return (
    <section
      id="pachete-preturi"
      data-theme-section="true"
      aria-labelledby="pricing-heading"
      className={`bg-transparent py-14 px-6 transition-colors duration-500 ease-out ${className}`}
    >
      <div className="max-w-[1240px] mx-auto">
        {/* Trust Strip */}
        <div className="mb-8 text-center">
          <p className="text-xs font-mono-code text-[#0D5FF9] tracking-widest uppercase">
            4 proiecte/lună · 100% proprietate client · Garanție 30 zile post-lansare
          </p>
        </div>

        <SectionHeader
          id="pricing-heading"
          eyebrow="Prețuri fixe · În scris"
          title="Prețuri fixe. Fără costuri ascunse. Gata de lansat."
          align="center"
          className="mb-10"
        />

        {/* Horizontal Pricing Rail */}
        <div className="relative">
          <div
            ref={railRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-6 -mx-4 px-4 touch-pan-x scroll-smooth"
            onScroll={handleScroll}
            role="region"
            aria-label="Comparativ pachete de preț"
          >
            {CREARE_SITE_PACKAGES.map((card, idx) => (
              <div
                key={card.id}
                ref={(el) => { itemRefs.current[idx] = el; }}
                className={`
                  snap-center shrink-0 w-[300px] max-w-[90vw] transition-all duration-700
                  ${idx === centerIndex ? 'scale-[1.02] z-10' : 'opacity-85'}
                `}
                style={{
                  scrollSnapAlign: 'center',
                  transitionDelay: `${computeStaggerDelayMs(idx, 90, 270)}ms`,
                }}
              >
                <MobilePricingCard
                  card={card}
                  index={idx}
                  isActive={idx === centerIndex}
                  onSelect={onSelect}
                />
              </div>
            ))}
          </div>

          {/* Progress dots */}
          <div className="flex items-center justify-center gap-1.5 mt-4">
            {CREARE_SITE_PACKAGES.map((pkg, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => scrollToIndex(idx)}
                aria-label={`Vezi pachetul ${pkg.title}`}
                className={`
                  w-2 h-2 rounded-full transition-all duration-300
                  ${idx === centerIndex
                    ? 'bg-[#0D5FF9] scale-150 shadow-[0_0_0_6px_rgba(13,95,249,0.2)]'
                    : idx === 1
                    ? 'bg-[#0D5FF9]/40 hover:bg-[#0D5FF9]/60'
                    : 'bg-neutral-300 dark:bg-neutral-600 hover:bg-neutral-400 dark:hover:bg-neutral-500'
                  }
                `}
              />
            ))}
          </div>
        </div>

        {/* Payment Terms Strip */}
        <div className="mt-8 pt-6 border-t border-neutral-200/80 dark:border-white/10 flex flex-wrap items-center justify-center gap-4 text-xs text-neutral-500 dark:text-neutral-400">
          <span className="font-semibold text-[#141517] dark:text-white">Termeni:</span>
          <span className="tabular-nums font-mono-code text-[#0D5FF9] dark:text-[#7DD3FC]">30% avans</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums font-mono-code text-[#0D5FF9] dark:text-[#7DD3FC]">70% la live</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-code text-[#0D5FF9] dark:text-[#7DD3FC]">2 revizii incluse</span>
        </div>
      </div>
    </section>
  );
}

function MobilePricingCard({
  card,
  index,
  isActive,
  onSelect,
}: {
  card: ServiceCardItem;
  index: number;
  isActive: boolean;
  onSelect: (card: ServiceCardItem) => void;
}) {
  const isMostPopular = card.id === 'conversie';
  const isEntry = card.id === 'prezentare';
  const isScale = card.id === 'ecommerce';

  const badgeLabel = isMostPopular
    ? '🔸 Cel mai ales'
    : isEntry
    ? 'Punct de plecare'
    : 'Pentru scalare';

  const scarcityNote = isMostPopular ? 'Limitat la 4 proiecte/lună pentru calitate' : '';

  const bgStyles = getPricingVariantClasses(card.variant);

  return (
    <div className="flex flex-col">
      <div
        onClick={() => onSelect(card)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(card);
          }
        }}
        aria-label={`${card.title} (${card.priceBadge}) — Selectează acest pachet`}
        className={`group relative rounded-2xl p-6 sm:p-7 min-h-[460px] text-white flex flex-col justify-between transition-all duration-300 cursor-pointer ${bgStyles} ${isActive ? 'shadow-[0_24px_50px_rgba(13,95,249,0.25)] ring-2 ring-[#0D5FF9]/30' : 'shadow-[0_18px_40px_rgba(13,95,249,0.16)] hover:-translate-y-1'}`}
      >
        <div>
          {/* Top Index + Badge */}
          <div className="flex items-center justify-between text-xs font-mono-code text-white/80 pb-4 mb-5 border-b border-white/15">
            <span>{card.number}. PACHET</span>
            {isMostPopular && (
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-white/20 text-white">
                {badgeLabel}
              </span>
            )}
          </div>

          {/* Prominent Price Display */}
          <div className="mb-4">
            <span className="text-[30px] lg:text-[34px] font-extrabold tracking-tight text-white tabular-nums block">
              {card.priceBadge}
            </span>
            {scarcityNote && (
              <p className="mt-1.5 text-[11px] font-mono-code text-white/70">
                {scarcityNote}
              </p>
            )}
          </div>

          <h3 className="text-[20px] lg:text-[22px] font-bold tracking-[-0.025em] leading-[1.2] mb-3 text-balance">
            {card.title}
          </h3>

          <p className="text-[13px] lg:text-[13.5px] text-white/85 leading-relaxed font-normal mb-5">
            {card.cardDescription}
          </p>

          {/* Concrete Deliverables directly visible on card - show 4 on mobile */}
          <ul className="space-y-2.5 border-t border-white/15 pt-4 text-[12.5px] text-white/95">
            {card.deliverables.slice(0, 4).map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <svg className="w-3.5 h-3.5 text-sky-200 shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                <span className="leading-snug">{item}</span>
              </li>
            ))}
            {card.deliverables.length > 4 && (
              <li className="flex items-start gap-2 text-white/60">
                <span className="w-3.5 h-3.5 shrink-0 mt-0.5" />+{card.deliverables.length - 4} altele
              </li>
            )}
          </ul>
        </div>

        <div className="pt-6">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(card);
            }}
            className="w-full px-5 py-3 rounded-full bg-white text-[#0D5FF9] hover:bg-neutral-100 text-[13px] font-bold tracking-tight transition-colors whitespace-nowrap shrink-0 cursor-pointer text-center shadow-sm"
          >
            Selectează acest pachet
          </button>
        </div>
      </div>
    </div>
  );
}