"use client";

import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SectionHeader } from './StudioPrimitives';

const SQRT_5000 = Math.sqrt(5000);

export interface StaggerTestimonialItem {
  tempId: number;
  testimonial: string;
  by: string;
  contextTag: string;
  imgSrc: string;
}

export const DEFAULT_AVATAR = '/PFP/default-avatar.svg';

export const ROGROWTH_TESTIMONIALS: StaggerTestimonialItem[] = [
  {
    tempId: 0,
    testimonial:
      'Soluția noastră preferată din piață. Ne mișcăm de 5 ori mai rapid de când am construit site-ul cu RoGrowth.',
    by: 'Alex · Fondator, Tech & B2B București',
    contextTag: 'Viteză de execuție',
    imgSrc: '/PFP/MAN-011.webp',
  },
  {
    tempId: 1,
    testimonial:
      'Am liniștea că domeniul, codul sursă și baza de date sunt 100% pe numele nostru. Rar găsești transparența asta la alte agenții.',
    by: 'Dan · Administrator, Clinică Medicală',
    contextTag: '100% Proprietate Client',
    imgSrc: '/PFP/man02.webp',
  },
  {
    tempId: 2,
    testimonial:
      'Modul în care RoGrowth gândește pagina din perspectiva clientului final face planificarea campaniilor mult mai simplă.',
    by: 'Maria · Director Operațiuni, Imobiliare Ilfov',
    contextTag: 'Arhitectură Lead-Gen',
    imgSrc: '/PFP/HOUSE.webp',
  },
  {
    tempId: 3,
    testimonial:
      'Dacă aș putea aprecia atenția la detalii pe o scară de la 1 la 10, le-aș da 12 fără ezitare.',
    by: 'Andrei · Head of Design, Studio Creativ',
    contextTag: 'Meșteșug UI/UX',
    imgSrc: '/PFP/man-in-the-pool.webp',
  },
  {
    tempId: 4,
    testimonial:
      'Am fost sceptici la început după experiențe neplăcute cu freelanceri, dar după cum lucrează echipa RoGrowth, nu ne mai întoarcem la șabloane.',
    by: 'Paula · Coordonator Marketing, Retail RO',
    contextTag: 'Fără șabloane rigide',
    imgSrc: '/PFP/Romanian_flag_WOMAN.webp',
  },
  {
    tempId: 5,
    testimonial:
      'Căutam de ani de zile o echipă care să vorbească pe limba noastră, fără jargon tehnic inutil și fără costuri ascunse pe parcurs.',
    by: 'Petru · Director Vânzări, Distribuție B2B',
    contextTag: 'Preț fix în scris',
    imgSrc: '/PFP/man01.webp',
  },
  {
    tempId: 6,
    testimonial:
      'Am trecut pe arhitectura Next.js propusă de RoGrowth și site-ul se încarcă instantaneu pe orice telefon.',
    by: 'Adi · Inginer Software, Platformă SaaS',
    contextTag: 'Performanță mobilă',
    imgSrc: encodeURI("/PFP/I'm looking for a peaceful relationship_MAN.webp"),
  },
  {
    tempId: 7,
    testimonial:
      'Panoul de administrare este atât de simplu și intuitiv încât echipa noastră a învățat să actualizeze ofertele în 10 minute.',
    by: 'Marina · Manager Echipă, Centru Educațional',
    contextTag: 'Ușor de administrat',
    imgSrc: '/PFP/woman03.webp',
  },
  {
    tempId: 8,
    testimonial:
      'Ne place că arhitectura este construită să crească odată cu afacerea noastră: am pornit cu prezentare și am adăugat catalogul fără să refacem totul.',
    by: 'Tudor · Antreprenor, Închirieri Auto Otopeni',
    contextTag: 'Scalabilitate Ziua 1',
    imgSrc: encodeURI('/PFP/☼ Romania ☼.webp'),
  },
  {
    tempId: 9,
    testimonial:
      'Ne-au spus direct că nu avem nevoie de un pachet scump, ci de o pagină rapidă de €350 orientată pe apeluri și WhatsApp. Onestitate rară.',
    by: 'Daniel · Fondator, Servicii Locale București',
    contextTag: 'Diagnostic onest',
    imgSrc: DEFAULT_AVATAR,
  },
];

interface TestimonialCardProps {
  testimonial: StaggerTestimonialItem;
  isActive: boolean;
  cardWidth: number;
  onClick: () => void;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  testimonial,
  isActive,
  cardWidth,
  onClick,
}) => {
  const authorFirstName = testimonial.by.split('·')[0]?.trim() || 'Antreprenor';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Selectează impresia de la ${authorFirstName}`}
      className={`relative border-2 p-5 sm:p-6 select-none text-left flex flex-col justify-between gap-5 transition-all duration-300 cursor-pointer ${
        isActive
          ? 'z-10 bg-[#0D5FF9] text-white border-[#0D5FF9] shadow-[0_14px_32px_-6px_rgba(13,95,249,0.34)]'
          : 'z-0 bg-white dark:bg-[#131417] text-[#141517] dark:text-white border-neutral-200 dark:border-white/10 shadow-[0_10px_28px_-10px_rgba(20,21,23,0.08)]'
      }`}
      style={{
        width: cardWidth,
        minHeight: 300,
        clipPath:
          'polygon(36px 0%, calc(100% - 36px) 0%, 100% 36px, 100% 100%, calc(100% - 36px) 100%, 36px 100%, 0 100%, 0 0)',
      }}
    >
      {/* Chamfered top-right corner border line */}
      <span
        aria-hidden="true"
        className={`absolute block origin-top-right rotate-45 ${
          isActive ? 'bg-[#004AD9]' : 'bg-neutral-200 dark:bg-white/15'
        }`}
        style={{
          right: -2,
          top: 36,
          width: SQRT_5000,
          height: 2,
        }}
      />

      <div>
        <div className="flex items-center justify-between gap-3 mb-4 pr-6">
          <img
            src={testimonial.imgSrc || DEFAULT_AVATAR}
            alt={authorFirstName}
            referrerPolicy="no-referrer"
            onError={(e) => {
              const target = e.currentTarget as HTMLImageElement;
              if (!target.src.endsWith(DEFAULT_AVATAR)) {
                target.src = DEFAULT_AVATAR;
              }
            }}
            className="h-11 w-10 bg-neutral-100 object-cover object-top shrink-0"
            style={{
              boxShadow: isActive ? '3px 3px 0px #004AD9' : '3px 3px 0px #141517',
            }}
          />
          <span
            className={`text-[10px] font-mono-code uppercase tracking-wider text-right ${
              isActive ? 'text-sky-200' : 'text-[#0D5FF9] dark:text-[#7DD3FC]'
            }`}
          >
            {testimonial.contextTag}
          </span>
        </div>

        <h3
          className={`text-[14.5px] sm:text-[16.5px] font-semibold leading-[1.42] tracking-[-0.015em] ${
            isActive ? 'text-white' : 'text-[#141517] dark:text-white'
          }`}
        >
          „{testimonial.testimonial}”
        </h3>
      </div>

      <p
        className={`text-xs sm:text-sm italic pt-2 border-t ${
          isActive
            ? 'text-white/90 border-white/20'
            : 'text-neutral-500 dark:text-neutral-400 border-neutral-100 dark:border-white/10'
        }`}
      >
        — {testimonial.by}
      </p>
    </button>
  );
};

export function MobileTestimonials() {
  const [cardWidth, setCardWidth] = useState(296);
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const railRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const updateSize = () => {
      const w = window.innerWidth;
      if (w >= 640) setCardWidth(350);
      else if (w <= 360) setCardWidth(272);
      else setCardWidth(296);
    };
    updateSize();
    window.addEventListener('resize', updateSize, { passive: true });
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  const visibleTestimonials = isExpanded
    ? ROGROWTH_TESTIMONIALS
    : ROGROWTH_TESTIMONIALS.slice(0, 4);

  const scrollToIndex = (index: number) => {
    const clamped = Math.max(0, Math.min(visibleTestimonials.length - 1, index));
    const container = railRef.current;
    const targetCard = cardRefs.current[clamped];
    setActiveIndex(clamped);
    if (!container || !targetCard) return;

    const offsetLeft =
      targetCard.offsetLeft - (container.clientWidth - targetCard.offsetWidth) / 2;
    container.scrollTo({ left: Math.max(0, offsetLeft), behavior: 'smooth' });
  };

  const handleRailScroll = () => {
    const container = railRef.current;
    if (!container) return;

    const containerCenter = container.scrollLeft + container.clientWidth / 2;
    let closestIdx = 0;
    let closestDist = Infinity;

    visibleTestimonials.forEach((_, idx) => {
      const cardEl = cardRefs.current[idx];
      if (!cardEl) return;
      const cardCenter = cardEl.offsetLeft + cardEl.offsetWidth / 2;
      const dist = Math.abs(cardCenter - containerCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });

    if (closestIdx !== activeIndex) {
      setActiveIndex(closestIdx);
    }
  };

  return (
    <div data-testid="mobile-testimonials-stage" className="relative w-full">
      <div
        ref={railRef}
        onScroll={handleRailScroll}
        className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory pb-4 -mx-5 px-5 sm:-mx-6 sm:px-6 touch-pan-x scroll-smooth scrollbar-hide"
        role="region"
        aria-label="Testimoniale clienți"
      >
        {visibleTestimonials.map((testimonial, index) => (
          <div
            key={testimonial.tempId}
            ref={(el) => {
              cardRefs.current[index] = el;
            }}
            className="snap-center shrink-0 flex"
            style={{ width: cardWidth }}
          >
            <TestimonialCard
              testimonial={testimonial}
              isActive={index === activeIndex}
              cardWidth={cardWidth}
              onClick={() => scrollToIndex(index)}
            />
          </div>
        ))}
      </div>

      {/* Controls: Prev/Next + Dots */}
      <div className="flex items-center justify-center gap-3 mt-2 mb-4">
        <button
          type="button"
          onClick={() => scrollToIndex(activeIndex - 1)}
          disabled={activeIndex === 0}
          aria-label="Testimonialul anterior"
          className="w-9 h-9 rounded-full border border-neutral-200 dark:border-white/15 bg-white dark:bg-[#131417] text-[#141517] dark:text-white flex items-center justify-center disabled:opacity-40 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-1.5">
          {visibleTestimonials.map((t, idx) => (
            <button
              key={t.tempId}
              type="button"
              onClick={() => scrollToIndex(idx)}
              aria-label={`Testimonial ${idx + 1}`}
              className="p-1 cursor-pointer"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? 'w-5 bg-[#0D5FF9]'
                    : 'w-1.5 bg-neutral-300 dark:bg-neutral-600'
                }`}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollToIndex(activeIndex + 1)}
          disabled={activeIndex === visibleTestimonials.length - 1}
          aria-label="Testimonialul următor"
          className="w-9 h-9 rounded-full border border-neutral-200 dark:border-white/15 bg-white dark:bg-[#131417] text-[#141517] dark:text-white flex items-center justify-center disabled:opacity-40 cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Expand/Collapse button */}
      {!isExpanded && ROGROWTH_TESTIMONIALS.length > 4 && (
        <div className="text-center">
          <button
            type="button"
            onClick={() => setIsExpanded(true)}
            className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-full bg-neutral-100 dark:bg-neutral-800 text-[#141517] dark:text-white text-xs font-semibold hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors cursor-pointer"
          >
            <span>Vezi toate ({ROGROWTH_TESTIMONIALS.length})</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {isExpanded && (
        <div className="text-center">
          <button
            type="button"
            onClick={() => {
              setIsExpanded(false);
              if (activeIndex >= 4) scrollToIndex(0);
            }}
            className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-full bg-neutral-100 dark:bg-neutral-800 text-[#141517] dark:text-white text-xs font-semibold hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Restrânge</span>
          </button>
        </div>
      )}
    </div>
  );
}

export function MobileTestimonialsSection() {
  return (
    <section
      id="impresii"
      data-theme-section="true"
      aria-labelledby="impresii-heading"
      className="bg-white dark:bg-transparent py-14 px-5 sm:px-6 overflow-x-clip transition-colors duration-500 ease-out"
    >
      <div className="max-w-[1240px] mx-auto mb-8">
        <SectionHeader
          id="impresii-heading"
          eyebrow="Testimoniale"
          title="Ce spun clienții."
          description="Ce apreciază antreprenorii: diagnosticul onest, prețul fix în scris, 100% proprietate cod."
          align="center"
        />
      </div>

      <MobileTestimonials />
    </section>
  );
}
