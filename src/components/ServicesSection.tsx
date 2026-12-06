import React, { useEffect, useRef } from 'react';
import {
  SERVICE_CARDS,
  ServiceCardItem,
  computeManifestoScrollState,
  computeWordSmoothReveal,
  computeStaggerDelayMs,
} from '../data/studioData';
import { PricingTierCard } from './ui/StudioPrimitives';
import { MobilePricingCompare } from './ui/MobilePricingCompare';

interface ServicesSectionProps {
  onOpenServiceModal: (service: ServiceCardItem) => void;
}

interface PricingTablesSectionProps {
  onOpenServiceModal: (service: ServiceCardItem) => void;
}

const MANIFESTO_WORDS = [
  'Website-uri',
  'care',
  'transformă',
  'vizitatorii',
  'în',
  'clienți.',
];

const SUB_WORDS = [
  'Creăm',
  'website-uri',
  'moderne,',
  'rapide',
  'și',
  'profesionale',
  'care',
  'îți',
  'pun',
  'afacerea',
  'în',
  'valoare,',
  'atrag',
  'clienți',
  'noi',
  'și',
  'te',
  'ajută',
  'să',
  'te',
  'diferențiezi',
  'de',
  'concurență.',
];

const TOTAL_WORDS = MANIFESTO_WORDS.length + SUB_WORDS.length;

// Indices in MANIFESTO_WORDS that receive cobalt editorial emphasis & self-drawing underline
const ACCENT_WORD_INDICES = new Set([2, 3, 4, 5]); // "transformă vizitatorii în clienți."
const UNDERLINE_WORD_INDICES = new Set([5]); // "clienți."

export function ServicesSection({}: ServicesSectionProps) {
  const manifestoTrackRef = useRef<HTMLDivElement>(null);
  const stageContainerRef = useRef<HTMLDivElement>(null);
  const ambientAuraRef = useRef<HTMLDivElement>(null);
  const kickerLineLeftRef = useRef<HTMLSpanElement>(null);
  const kickerLineRightRef = useRef<HTMLSpanElement>(null);

  const wordSpanRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const wordUnderlineRefs = useRef<Record<number, HTMLSpanElement | null>>({});
  const subWordSpanRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    let rafId: number | null = null;
    let currentProgress = 0;
    let targetProgress = 0;
    let currentEntryProgress = 1;
    let targetEntryProgress = 1;
    let isInitialized = false;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const applyVisualFrame = (progress: number, entryProgress: number) => {
      const trackEl = manifestoTrackRef.current;
      if (!trackEl) return;

      const revealedCount = Math.round(progress * TOTAL_WORDS);
      trackEl.setAttribute('data-revealed-words', String(revealedCount));
      trackEl.setAttribute('data-reveal-progress', progress.toFixed(3));

      // 1. Seamless stage entry glide (compositor transform + opacity only)
      if (stageContainerRef.current) {
        const entryY = (1 - entryProgress) * 18;
        const entryOpacity = 0.35 + 0.65 * entryProgress;
        stageContainerRef.current.style.opacity = entryOpacity.toFixed(3);
        stageContainerRef.current.style.transform = `translate3d(0, ${entryY.toFixed(2)}px, 0)`;
      }

      // 2. Kicker flanking hairlines scaleX reveal
      const kickerScale = Math.min(1, Math.max(0.15, entryProgress * 0.6 + progress * 0.4));
      if (kickerLineLeftRef.current) {
        kickerLineLeftRef.current.style.transform = `scaleX(${kickerScale.toFixed(3)})`;
      }
      if (kickerLineRightRef.current) {
        kickerLineRightRef.current.style.transform = `scaleX(${kickerScale.toFixed(3)})`;
      }

      // 3. Ambient radial spotlight (single compositor layer, no filter:blur)
      if (ambientAuraRef.current) {
        const waveCrest = Math.sin(progress * Math.PI);
        const auraOpacity = 0.035 + 0.065 * waveCrest;
        const auraScale = 0.92 + 0.12 * progress;
        const auraY = (0.5 - progress) * 24;
        ambientAuraRef.current.style.opacity = auraOpacity.toFixed(3);
        ambientAuraRef.current.style.transform = `translate3d(0, ${auraY.toFixed(1)}px, 0) scale(${auraScale.toFixed(3)})`;
      }

      // 4. Primary headline words: continuous smoothstep wave (transform + opacity only)
      for (let i = 0; i < MANIFESTO_WORDS.length; i++) {
        const el = wordSpanRefs.current[i];
        if (!el) continue;

        const w = computeWordSmoothReveal(progress, i, TOTAL_WORDS, 3.6);
        const isLit = i < revealedCount || w >= 0.5;
        el.setAttribute('data-word-lit', isLit ? 'true' : 'false');
        el.setAttribute('data-word-weight', w.toFixed(2));

        const translateY = (1 - w) * 11;
        const scale = 0.968 + 0.032 * w;
        const opacity = 0.13 + 0.87 * w;

        el.style.opacity = opacity.toFixed(3);
        el.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0) scale(${scale.toFixed(3)})`;

        const underlineEl = wordUnderlineRefs.current[i];
        if (underlineEl) {
          underlineEl.style.transform = `scaleX(${w.toFixed(3)})`;
          underlineEl.style.opacity = (w * 0.92).toFixed(3);
        }
      }

      // 5. Sub-statement words: seamless continuation of the same smoothstep wave
      for (let j = 0; j < SUB_WORDS.length; j++) {
        const el = subWordSpanRefs.current[j];
        if (!el) continue;

        const globalIdx = MANIFESTO_WORDS.length + j;
        const w = computeWordSmoothReveal(progress, globalIdx, TOTAL_WORDS, 3.6);
        const isLit = globalIdx < revealedCount || w >= 0.5;
        el.setAttribute('data-word-lit', isLit ? 'true' : 'false');
        el.setAttribute('data-word-weight', w.toFixed(2));

        const translateY = (1 - w) * 8;
        const opacity = 0.14 + 0.86 * w;

        el.style.opacity = opacity.toFixed(3);
        el.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0)`;
      }
    };

    const tick = () => {
      const diffProgress = targetProgress - currentProgress;
      const diffEntry = targetEntryProgress - currentEntryProgress;

      if (
        prefersReducedMotion ||
        (Math.abs(diffProgress) < 0.0008 && Math.abs(diffEntry) < 0.002)
      ) {
        currentProgress = targetProgress;
        currentEntryProgress = targetEntryProgress;
        applyVisualFrame(currentProgress, currentEntryProgress);
        rafId = null;
        return;
      }

      // Smooth inertial damping (0.22 factor gives silky 60fps settling with zero lag)
      currentProgress += diffProgress * 0.22;
      currentEntryProgress += diffEntry * 0.22;
      applyVisualFrame(currentProgress, currentEntryProgress);
      rafId = window.requestAnimationFrame(tick);
    };

    const measureAndSchedule = () => {
      if (!manifestoTrackRef.current) return;

      // On compact mobile viewports (< 768px), skip the 155vh sticky scroll lock
      // and show the manifesto cleanly illuminated at natural flow height.
      if (typeof window !== 'undefined' && window.innerWidth < 768) {
        targetProgress = 1;
        targetEntryProgress = 1;
        currentProgress = 1;
        currentEntryProgress = 1;
        isInitialized = true;
        applyVisualFrame(1, 1);
        return;
      }

      const rect = manifestoTrackRef.current.getBoundingClientRect();
      const viewportH = window.innerHeight || 900;

      const state = computeManifestoScrollState(
        rect.top,
        rect.height,
        viewportH,
        TOTAL_WORDS
      );
      targetProgress = state.progress;

      // Entry glide as section travels from bottom of viewport (0.92 * vh) to trigger zone (0.28 * vh)
      const entryStart = viewportH * 0.92;
      const entryEnd = viewportH * 0.28;
      const rawEntry = (entryStart - rect.top) / Math.max(1, entryStart - entryEnd);
      const clampedEntry = Math.max(0, Math.min(1, rawEntry));
      targetEntryProgress = clampedEntry * clampedEntry * (3 - 2 * clampedEntry);

      if (!isInitialized) {
        isInitialized = true;
        currentProgress = targetProgress;
        currentEntryProgress = targetEntryProgress;
        applyVisualFrame(currentProgress, currentEntryProgress);
        return;
      }

      // If scrolled by a large programmatic jump (e.g. instant scrollTo in tests), snap closer
      if (Math.abs(targetProgress - currentProgress) > 0.45) {
        currentProgress = targetProgress;
        currentEntryProgress = targetEntryProgress;
        applyVisualFrame(currentProgress, currentEntryProgress);
        return;
      }

      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    measureAndSchedule();
    window.addEventListener('scroll', measureAndSchedule, { passive: true });
    window.addEventListener('resize', measureAndSchedule, { passive: true });
    return () => {
      window.removeEventListener('scroll', measureAndSchedule);
      window.removeEventListener('resize', measureAndSchedule);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <section
      id="servicios"
      data-theme-section="true"
      aria-labelledby="manifesto-heading"
      className="relative bg-transparent transition-colors duration-500 ease-out"
    >
      {/* Full-Window Scroll-Reveal Manifesto Track (Desktop/Tablet) & Natural Flow (Mobile) */}
      <div
        ref={manifestoTrackRef}
        data-testid="manifesto-scroll-track"
        data-revealed-words={0}
        data-reveal-progress="0.000"
        data-total-words={TOTAL_WORDS}
        className="relative max-md:py-14 md:h-[155vh] w-full border-t border-neutral-100"
      >
        <div className="relative md:sticky md:top-0 h-auto md:h-[86vh] w-full flex flex-col items-center justify-center px-5 sm:px-6 md:px-12 lg:px-20 overflow-hidden">
          {/* Featherlight Compositor Radial Aura (No GPU-heavy filter:blur) */}
          <div
            ref={ambientAuraRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform"
            style={{
              opacity: 0.04,
              background:
                'radial-gradient(46% 42% at 50% 48%, rgba(13, 95, 249, 0.14) 0%, rgba(13, 95, 249, 0.03) 55%, rgba(255, 255, 255, 0) 100%)',
            }}
          />

          <div
            ref={stageContainerRef}
            className="relative z-10 max-w-[920px] mx-auto text-center will-change-transform px-1 sm:px-0"
          >
            {/* Editorial Kicker with Self-Drawing Flanking Hairlines */}
            <div className="inline-flex items-center gap-3.5 mb-4 md:mb-7">
              <span
                ref={kickerLineLeftRef}
                aria-hidden="true"
                className="hidden sm:inline-block w-7 h-[1.5px] bg-[#0D5FF9]/40 origin-right"
                style={{ transform: 'scaleX(0.3)' }}
              />
              <p className="text-xs font-mono-code uppercase tracking-widest text-[#0D5FF9]">
                Claritate &amp; Performanță Web
              </p>
              <span
                ref={kickerLineRightRef}
                aria-hidden="true"
                className="hidden sm:inline-block w-7 h-[1.5px] bg-[#0D5FF9]/40 origin-left"
                style={{ transform: 'scaleX(0.3)' }}
              />
            </div>

            <h2
              id="manifesto-heading"
              className="text-[clamp(1.45rem,6vw,2.2rem)] md:text-[clamp(1.75rem,4.8vw,4.15rem)] font-bold tracking-[-0.035em] leading-[1.16] md:leading-[1.12] text-balance"
            >
              {MANIFESTO_WORDS.map((word, idx) => {
                const isAccentWord = ACCENT_WORD_INDICES.has(idx);
                const hasUnderline = UNDERLINE_WORD_INDICES.has(idx);

                return (
                  <React.Fragment key={idx}>
                    <span
                      ref={(el) => {
                        wordSpanRefs.current[idx] = el;
                      }}
                      data-word-lit="false"
                      data-word-weight="0.00"
                      className={`relative inline-block will-change-[transform,opacity] ${
                        isAccentWord ? 'text-[#0D5FF9]' : 'text-[#141517]'
                      }`}
                      style={{
                        opacity: 0.13,
                        transform: 'translate3d(0, 11px, 0) scale(0.968)',
                      }}
                    >
                      {word}
                      {hasUnderline && (
                        <span
                          ref={(el) => {
                            wordUnderlineRefs.current[idx] = el;
                          }}
                          aria-hidden="true"
                          className="pointer-events-none absolute left-0 right-0 -bottom-1 h-[2.5px] rounded-full bg-[#0D5FF9] origin-left will-change-[transform,opacity]"
                          style={{
                            transform: 'scaleX(0)',
                            opacity: 0,
                          }}
                        />
                      )}
                    </span>{' '}
                  </React.Fragment>
                );
              })}
            </h2>

            <p className="mt-3.5 md:mt-8 text-[14.5px] md:text-[clamp(1.05rem,2.1vw,1.6rem)] font-medium md:font-semibold tracking-[-0.015em] leading-[1.45] md:leading-[1.38] max-w-[640px] mx-auto">
              {SUB_WORDS.map((word, idx) => (
                <React.Fragment key={idx}>
                  <span
                    ref={(el) => {
                      subWordSpanRefs.current[idx] = el;
                    }}
                    data-word-lit="false"
                    data-word-weight="0.00"
                    className="inline-block text-neutral-600 md:text-neutral-700 will-change-[transform,opacity]"
                    style={{
                      opacity: 0.14,
                      transform: 'translate3d(0, 8px, 0)',
                    }}
                  >
                    {word}
                  </span>{' '}
                </React.Fragment>
              ))}
            </p>

            <p className="mt-5 md:mt-7 text-xs sm:text-sm font-mono-code uppercase tracking-widest text-[#0D5FF9]">
              Hai să construim următorul nivel al afacerii tale →
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PricingTablesSection({
  onOpenServiceModal,
}: PricingTablesSectionProps) {
  return (
    <>
      {/* Phone (< 768px): Quick-compare tier tabs + horizontal rail */}
      <div className="md:hidden">
        <MobilePricingCompare
          packages={SERVICE_CARDS}
          onSelect={onOpenServiceModal}
          sectionId="pachete-preturi"
        />
      </div>

      {/* Tablet (2-col balanced) & Desktop (3-col) */}
      <section
        id="pachete-preturi"
        data-theme-section="true"
        aria-labelledby="pricing-heading"
        className="hidden md:block bg-transparent pt-10 pb-20 lg:pt-12 lg:pb-24 transition-colors duration-500 ease-out"
      >
        {/* Trust Strip — Authentic Boutique Capacity */}
        <div className="max-w-[1240px] mx-auto px-6 md:px-10 lg:px-20 mb-10">
          <p className="text-xs font-mono-code text-[#0D5FF9] text-center tracking-widest uppercase">
            4 proiecte/lună · 100% proprietate client · Garanție 30 zile post-lansare
          </p>
        </div>

        <div className="max-w-[1240px] mx-auto px-6 md:px-10 lg:px-20">
          <div className="mb-10 lg:mb-12">
            <p className="text-xs font-mono-code uppercase tracking-widest text-[#0D5FF9] mb-2">
              Prețuri fixe · În scris
            </p>
            <h2
              id="pricing-heading"
              className="text-[clamp(2rem,4vw,3.3rem)] font-extrabold tracking-[-0.035em] leading-[1.06] text-[#141517]"
            >
              Prețuri fixe. Fără costuri ascunse. Gata de lansat.
            </h2>
          </div>

          <div
            id="pachete-preturi-cards"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch scroll-mt-24"
          >
            {SERVICE_CARDS.map((card, idx) => (
              <div
                key={card.id}
                style={{
                  transitionDelay: `${computeStaggerDelayMs(idx, 90, 270)}ms`,
                }}
                className={`transition-all duration-700 ease-out opacity-100 translate-y-0 ${
                  idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <PricingTierCardCRO
                  card={card}
                  index={idx}
                  onSelect={onOpenServiceModal}
                />
              </div>
            ))}
          </div>

          {/* Payment Terms Strip */}
          <div className="mt-10 pt-6 border-t border-neutral-200/80 flex flex-wrap items-center justify-center gap-4 text-xs text-neutral-500">
            <span className="font-semibold text-[#141517]">Termeni:</span>
            <span className="tabular-nums font-mono-code text-[#0D5FF9]">30% avans</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums font-mono-code text-[#0D5FF9]">70% la live</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-code text-[#0D5FF9]">2 revizii incluse</span>
          </div>
        </div>
      </section>
    </>
  );
}

// CRO-enhanced PricingTierCard with value anchoring + authentic scarcity
function PricingTierCardCRO({
  card,
  index,
  onSelect,
}: {
  card: ServiceCardItem;
  index: number;
  onSelect: (card: ServiceCardItem) => void;
}) {
  const isMostPopular = card.id.includes('conversie');
  const isEntry = card.id.includes('prezentare');
  const isScale = card.id.includes('ecommerce');

  const badgeLabel = isMostPopular
    ? '🔸 Cel mai ales'
    : isEntry
    ? 'Punct de plecare'
    : 'Pentru scalare';

  const scarcityNote = isMostPopular
    ? 'Limitat la 4 proiecte/lună pentru calitate'
    : '';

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
        className={`group relative rounded-2xl p-6 sm:p-7 md:p-8 min-h-[380px] md:min-h-[500px] lg:min-h-[530px] text-white flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-[0_18px_40px_rgba(13,95,249,0.16)] cursor-pointer flex-1 ${bgStyles}`}
      >
        <div>
          {/* Top Index + Badge */}
          <div className="flex items-center justify-between text-xs font-mono-code text-white/80 pb-4 mb-5 border-b border-white/15">
            <span>{card.number}. PACHET</span>
            {index === 1 && (
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-white/20 text-white">
                {badgeLabel}
              </span>
            )}
          </div>

          {/* Prominent Price Display */}
          <div className="mb-4">
            <span className="text-[28px] lg:text-[32px] font-extrabold tracking-tight text-white tabular-nums block">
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

          {/* Concrete Deliverables directly visible on card */}
          <ul className="space-y-2.5 border-t border-white/15 pt-4 text-[12.5px] text-white/95">
            {card.deliverables.slice(0, 3).map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <svg className="w-3.5 h-3.5 text-sky-200 shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                <span className="leading-snug">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-7 flex items-center justify-between">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(card);
            }}
            className="w-full min-h-[44px] px-5 py-3 rounded-full bg-white text-[#0D5FF9] hover:bg-neutral-100 text-[13px] font-bold tracking-tight transition-colors whitespace-nowrap shrink-0 cursor-pointer text-center shadow-sm"
          >
            Selectează acest pachet
          </button>
        </div>
      </div>
    </div>
  );
}

// Helper imported from StudioPrimitives - re-exported locally to avoid circular import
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
