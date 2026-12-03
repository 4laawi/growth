import React, { useState } from 'react';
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

export function CrossoverTextSection({ isDarkMode = false }: CrossoverTextSectionProps) {
  const [activeDeviceIdx, setActiveDeviceIdx] = useState(0);
  const activeDevice = MOBILE_DEVICE_TABS[activeDeviceIdx] || MOBILE_DEVICE_TABS[0];

  return (
    <section
      id="crossover-showcase"
      aria-labelledby="crossover-showcase-heading"
      className="relative w-full"
    >
      {/* Mobile (< 768px): Full-screen calm device switcher */}
      <div
        className={`md:hidden min-h-[100svh] flex flex-col justify-center snap-start pt-20 pb-14 px-4 sm:px-6 transition-colors duration-500 ${
          isDarkMode ? 'bg-[#0B0C0E] text-white' : 'bg-[#EDEDEB] text-[#141517]'
        }`}
      >
        <div className="max-w-[520px] mx-auto text-center w-full">
          <h2 className="text-[clamp(1.85rem,7.8vw,2.4rem)] font-bold tracking-[-0.035em] leading-[1.06] text-balance">
            Site-uri responsive
          </h2>
          <p
            className={`mt-2.5 text-[14.5px] leading-[1.5] ${
              isDarkMode ? 'text-neutral-300' : 'text-neutral-600'
            }`}
          >
            Încărcare instantă și experiență curată pe orice ecran.
          </p>

          {/* 44px-tall Device Switcher Pills */}
          <div
            role="tablist"
            aria-label="Previzualizare dispozitive responsive"
            className="mt-5 inline-flex items-center gap-1 p-1 rounded-full bg-white/85 border border-neutral-200/80 shadow-xs"
          >
            {MOBILE_DEVICE_TABS.map((tab, idx) => {
              const isSelected = idx === activeDeviceIdx;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveDeviceIdx(idx)}
                  className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#141517] text-white shadow-xs'
                      : 'text-neutral-600 hover:text-[#141517]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Crisp Device Stage */}
          <div className="mt-7 flex flex-col items-center">
            <div className="w-full max-w-[290px] h-[240px] flex items-center justify-center">
              <img
                src={activeDevice.card.src}
                alt={activeDevice.card.alt}
                referrerPolicy="no-referrer"
                className="max-h-[235px] w-auto object-contain drop-shadow-[0_16px_32px_rgba(20,21,23,0.16)]"
              />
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
