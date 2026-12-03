import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  CrossoverScrollShowcase,
  DEFAULT_CROSSOVER_CARDS,
} from './ui/crossover-scroll-showcase';

interface CrossoverTextSectionProps {
  isDarkMode?: boolean;
}

const MOBILE_DEVICE_TABS = [
  { id: 'mobile', label: 'Mobil', card: DEFAULT_CROSSOVER_CARDS[0], spec: '9:16 · Thumb-first UX' },
  { id: 'desktop', label: 'Desktop', card: DEFAULT_CROSSOVER_CARDS[1], spec: '16:10 · Conversie' },
  { id: 'tablet', label: 'Tabletă', card: DEFAULT_CROSSOVER_CARDS[2], spec: '4:3 · E-Commerce' },
];

const INITIAL_AUTO_SWIPE_DELAY_MS = 900;
const AUTO_SWIPE_INTERVAL_MS = 2200;

export function CrossoverTextSection({ isDarkMode = false }: CrossoverTextSectionProps) {
  const [activeDeviceIdx, setActiveDeviceIdx] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const [isTouching, setIsTouching] = useState(false);
  const [timerResetKey, setTimerResetKey] = useState(0);

  const mobileStageRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const hasInitialSwipedRef = useRef(false);
  const programmaticTargetIdxRef = useRef<number | null>(null);
  const programmaticClearTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scrollToSlide = useCallback((idx: number, smooth = true) => {
    const clamped =
      ((idx % MOBILE_DEVICE_TABS.length) + MOBILE_DEVICE_TABS.length) %
      MOBILE_DEVICE_TABS.length;
    setActiveDeviceIdx(clamped);

    const rail = railRef.current;
    if (!rail || rail.clientWidth <= 0) return;

    programmaticTargetIdxRef.current = clamped;
    if (programmaticClearTimerRef.current) {
      clearTimeout(programmaticClearTimerRef.current);
    }
    programmaticClearTimerRef.current = setTimeout(() => {
      programmaticTargetIdxRef.current = null;
    }, 550);

    rail.scrollTo({
      left: clamped * rail.clientWidth,
      behavior: smooth ? 'smooth' : 'auto',
    });
  }, []);

  // Observe when the mobile section enters the viewport
  useEffect(() => {
    const el = mobileStageRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Auto-swipe with short initial delay when visible, pausing during touch/interaction
  useEffect(() => {
    if (!isInView || isTouching) return;

    if (
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    let intervalId: ReturnType<typeof setInterval> | undefined;

    const advanceSlide = () => {
      if (typeof document !== 'undefined' && document.hidden) return;
      setActiveDeviceIdx((prev) => {
        const next = (prev + 1) % MOBILE_DEVICE_TABS.length;
        const rail = railRef.current;
        if (rail && rail.clientWidth > 0) {
          programmaticTargetIdxRef.current = next;
          if (programmaticClearTimerRef.current) {
            clearTimeout(programmaticClearTimerRef.current);
          }
          programmaticClearTimerRef.current = setTimeout(() => {
            programmaticTargetIdxRef.current = null;
          }, 550);
          rail.scrollTo({
            left: next * rail.clientWidth,
            behavior: 'smooth',
          });
        }
        return next;
      });
    };

    if (!hasInitialSwipedRef.current) {
      timeoutId = setTimeout(() => {
        hasInitialSwipedRef.current = true;
        advanceSlide();
        intervalId = setInterval(advanceSlide, AUTO_SWIPE_INTERVAL_MS);
      }, INITIAL_AUTO_SWIPE_DELAY_MS);
    } else {
      intervalId = setInterval(advanceSlide, AUTO_SWIPE_INTERVAL_MS);
    }

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [isInView, isTouching, timerResetKey]);

  useEffect(() => {
    return () => {
      if (programmaticClearTimerRef.current) {
        clearTimeout(programmaticClearTimerRef.current);
      }
    };
  }, []);

  const handleManualSelect = (idx: number) => {
    hasInitialSwipedRef.current = true;
    scrollToSlide(idx, true);
    setTimerResetKey((prev) => prev + 1);
  };

  const handleRailScroll = () => {
    const rail = railRef.current;
    if (!rail || rail.clientWidth <= 0) return;
    const rawIdx = Math.round(rail.scrollLeft / rail.clientWidth);
    const clamped = Math.max(0, Math.min(MOBILE_DEVICE_TABS.length - 1, rawIdx));

    if (
      programmaticTargetIdxRef.current !== null &&
      clamped !== programmaticTargetIdxRef.current
    ) {
      return;
    }

    if (clamped !== activeDeviceIdx) {
      setActiveDeviceIdx(clamped);
    }
  };

  return (
    <section
      id="crossover-showcase"
      aria-labelledby="crossover-showcase-heading"
      className="relative w-full"
    >
      {/* Mobile (< 768px): Auto-swiping responsive device showcase */}
      <div
        ref={mobileStageRef}
        className={`md:hidden py-12 px-4 sm:px-6 transition-colors duration-500 ${
          isDarkMode ? 'bg-[#0B0C0E] text-white' : 'bg-[#EDEDEB] text-[#141517]'
        }`}
      >
        <div className="max-w-[520px] mx-auto text-center w-full">
          <p
            className={`text-[11px] font-mono-code uppercase tracking-widest mb-2 ${
              isDarkMode ? 'text-[#7DD3FC]' : 'text-[#0D5FF9]'
            }`}
          >
            Mobil · Desktop · Tabletă
          </p>
          <h2 className="text-[clamp(1.85rem,7.8vw,2.4rem)] font-bold tracking-[-0.035em] leading-[1.06] text-balance">
            Site-uri responsive
          </h2>
          <p
            className={`mt-2 text-[14.5px] leading-[1.5] ${
              isDarkMode ? 'text-neutral-300' : 'text-neutral-600'
            }`}
          >
            Încărcare instantă și experiență curată pe orice ecran.
          </p>

          {/* 44px-tall Device Switcher Pills */}
          <div
            role="tablist"
            aria-label="Previzualizare dispozitive responsive"
            className={`mt-5 inline-flex items-center gap-1 p-1 rounded-full border shadow-xs ${
              isDarkMode
                ? 'bg-white/10 border-white/15'
                : 'bg-white/85 border-neutral-200/80'
            }`}
          >
            {MOBILE_DEVICE_TABS.map((tab, idx) => {
              const isSelected = idx === activeDeviceIdx;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleManualSelect(idx)}
                  className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer active:scale-[0.98] ${
                    isSelected
                      ? isDarkMode
                        ? 'bg-[#0D5FF9] text-white shadow-xs'
                        : 'bg-[#141517] text-white shadow-xs'
                      : isDarkMode
                        ? 'text-neutral-300 hover:text-white'
                        : 'text-neutral-600 hover:text-[#141517]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Horizontal Auto-Swiping Device Stage */}
          <div className="mt-6">
            <div
              ref={railRef}
              onScroll={handleRailScroll}
              onTouchStart={() => setIsTouching(true)}
              onTouchEnd={() => {
                setIsTouching(false);
                hasInitialSwipedRef.current = true;
                setTimerResetKey((prev) => prev + 1);
              }}
              onTouchCancel={() => setIsTouching(false)}
              role="region"
              aria-label="Galerie dispozitive responsive"
              className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth touch-pan-x scrollbar-hide py-2"
            >
              {MOBILE_DEVICE_TABS.map((tab) => (
                <div
                  key={tab.id}
                  className="snap-center shrink-0 w-full flex items-center justify-center px-2"
                >
                  <div className="w-full max-w-[300px] h-[232px] flex items-center justify-center">
                    <img
                      src={tab.card.src}
                      alt={tab.card.alt}
                      referrerPolicy="no-referrer"
                      draggable={false}
                      className="max-h-[214px] w-auto object-contain drop-shadow-[0_6px_12px_rgba(20,21,23,0.12)] select-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tablet & Desktop (>= 768px): Full 60fps Scroll-Driven Crossover Stage */}
      <div className="hidden md:block">
        <CrossoverScrollShowcase
          line1="Site-uri"
          line2="responsive"
          seoHeading="Creare Site-uri Web Responsive & Optimizate pentru Conversii"
          seoSubtitle="Dezvoltăm platforme digitale moderne pentru companii din România. Arhitectură tehnică sigură, încărcare rapidă și experiență impecabilă pe mobil, tabletă și desktop."
          isDarkMode={isDarkMode}
        />
      </div>
    </section>
  );
}
