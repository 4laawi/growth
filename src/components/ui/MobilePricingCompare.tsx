"use client";

import React, { useState } from 'react';
import { SERVICE_CARDS, ServiceCardItem } from '../../data/studioData';
import { ArrowRight, Check } from 'lucide-react';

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
  packages?: ServiceCardItem[];
  onSelect: (card: ServiceCardItem) => void;
  sectionId?: string;
  className?: string;
}

export function MobilePricingCompare({
  packages = SERVICE_CARDS,
  onSelect,
  sectionId = 'pachete-preturi',
  className = '',
}: MobilePricingCompareProps) {
  const [selectedIdx, setSelectedIdx] = useState(1);
  const activeCard = packages[selectedIdx] || packages[0];

  if (!activeCard) return null;

  const isPopular = selectedIdx === 1;
  const bgStyles = getPricingVariantClasses(activeCard.variant);

  return (
    <section
      id={sectionId}
      data-theme-section="true"
      aria-labelledby={`${sectionId}-heading`}
      className={`max-md:min-h-[100svh] max-md:flex max-md:flex-col max-md:justify-center max-md:snap-start max-md:scroll-mt-0 max-md:pt-20 max-md:pb-14 md:scroll-mt-24 bg-transparent md:py-10 px-4 sm:px-6 transition-colors duration-500 ease-out overflow-x-clip ${className}`}
    >
      <div className="max-w-[540px] w-full mx-auto">
        <div className="text-center mb-5">
          <h2
            id={`${sectionId}-heading`}
            className="text-[clamp(1.75rem,7.2vw,2.3rem)] font-extrabold tracking-[-0.035em] leading-[1.08] text-[#141517] dark:text-white"
          >
            Prețuri fixe, fără surprize.
          </h2>
        </div>

        {/* Single Segmented Selector — directly displays the selected tier (zero horizontal carousel + arrow clutter) */}
        <div
          role="tablist"
          aria-label="Compară cele 3 pachete"
          className="grid grid-cols-3 gap-1.5 bg-neutral-100 dark:bg-white/10 p-1.5 rounded-2xl mb-4"
        >
          {packages.map((pkg, idx) => {
            const isSelected = idx === selectedIdx;
            const shortLabel =
              idx === 0 ? 'Prezentare' : idx === 1 ? 'Conversie' : 'E-Commerce';
            return (
              <button
                key={pkg.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedIdx(idx)}
                className={`min-h-[46px] px-2 py-2 rounded-xl text-center transition-all cursor-pointer active:scale-[0.98] flex flex-col items-center justify-center ${
                  isSelected
                    ? 'bg-[#141517] dark:bg-[#0D5FF9] text-white shadow-sm'
                    : 'text-neutral-600 dark:text-neutral-300 hover:bg-white/70'
                }`}
              >
                <span className="text-[11.5px] font-bold leading-tight truncate max-w-full">
                  {shortLabel}
                </span>
                <span
                  className={`text-[10.5px] font-mono-code tabular-nums leading-tight mt-0.5 ${
                    isSelected ? 'text-sky-200' : 'text-[#0D5FF9] dark:text-[#7DD3FC]'
                  }`}
                >
                  {pkg.priceBadge}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Package Card */}
        <div
          className={`rounded-2xl p-5 sm:p-6 text-white flex flex-col justify-between shadow-[0_18px_40px_rgba(13,95,249,0.18)] ${bgStyles}`}
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-[28px] font-extrabold tracking-tight text-white tabular-nums">
                {activeCard.priceBadge}
              </span>
              {isPopular ? (
                <span className="px-2.5 py-1 rounded-full text-[10.5px] font-bold bg-white/20 text-white">
                  Cel mai ales
                </span>
              ) : (
                <span className="text-[11px] font-mono-code text-white/75">
                  {activeCard.deliveryBadge}
                </span>
              )}
            </div>

            <h3 className="text-[19px] font-bold tracking-[-0.025em] leading-[1.2] mb-2">
              {activeCard.title}
            </h3>

            <p className="text-[13.5px] text-white/85 leading-relaxed mb-4">
              {activeCard.cardDescription}
            </p>

            <ul className="space-y-2 border-t border-white/15 pt-3.5 text-[13px] text-white/95">
              {activeCard.deliverables.slice(0, 3).map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-sky-200 shrink-0 mt-0.5" />
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-5">
            <button
              type="button"
              onClick={() => onSelect(activeCard)}
              className="w-full min-h-[46px] px-5 py-3 rounded-full bg-white text-[#0D5FF9] hover:bg-neutral-100 active:scale-[0.98] text-[14px] font-bold tracking-tight transition-all inline-flex items-center justify-center gap-2 cursor-pointer shadow-sm"
            >
              <span>Alege acest pachet</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>

        <p className="mt-4 text-center text-[11.5px] font-mono-code text-neutral-500 dark:text-neutral-400">
          30% avans · 70% la livrare · 100% codul tău
        </p>
      </div>
    </section>
  );
}
