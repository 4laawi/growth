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
      aria-label={`Impresie de la ${authorFirstName}`}
      className={`rounded-2xl border p-5 select-none text-left flex flex-col justify-between gap-4 transition-colors duration-300 cursor-pointer ${
        isActive
          ? 'bg-[#0D5FF9] text-white border-[#0D5FF9] shadow-[0_12px_28px_-6px_rgba(13,95,249,0.28)]'
          : 'bg-neutral-50/80 dark:bg-[#131417] text-[#141517] dark:text-white border-neutral-200/80 dark:border-white/10'
      }`}
      style={{
        width: cardWidth,
        minHeight: 196,
      }}
    >
      <p
        className={`text-[14.5px] sm:text-[15.5px] font-medium leading-[1.48] ${
          isActive ? 'text-white' : 'text-[#141517] dark:text-white'
        }`}
      >
        „{testimonial.testimonial}”
      </p>

      <div
        className={`flex items-center gap-3 pt-3 border-t ${
          isActive
            ? 'border-white/20'
            : 'border-neutral-200/70 dark:border-white/10'
        }`}
      >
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
          className="h-9 w-9 rounded-full bg-neutral-100 object-cover object-top shrink-0"
        />
        <span
          className={`text-xs font-medium truncate ${
            isActive
              ? 'text-white/90'
              : 'text-neutral-600 dark:text-neutral-300'
          }`}
        >
          {testimonial.by}
        </span>
      </div>
    </button>
  );
};

export function MobileTestimonials() {
  const [cardWidth, setCardWidth] = useState(288);
  const [activeIndex, setActiveIndex] = useState(0);
  const railRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const updateSize = () => {
      const w = window.innerWidth;
      if (w >= 640) setCardWidth(340);
      else if (w <= 360) setCardWidth(268);
      else setCardWidth(290);
    };
    updateSize();
    window.addEventListener('resize', updateSize, { passive: true });
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  const visibleTestimonials = ROGROWTH_TESTIMONIALS.slice(0, 5);

  const scrollToIndex = (index: number) => {
    const clamped = Math.max(0, Math.min(visibleTestimonials.length - 1, index));
    const container = railRef.current;
    const targetCard = cardRefs.current[clamped];
    setActiveIndex(clamped);
    if (!container || !targetCard) return;

    const padLeft = parseFloat(getComputedStyle(container).paddingLeft) || 16;
    container.scrollTo({
      left: Math.max(0, targetCard.offsetLeft - padLeft),
      behavior: 'smooth',
    });
  };

  const handleRailScroll = () => {
    const container = railRef.current;
    if (!container || visibleTestimonials.length === 0) return;

    if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 8) {
      if (activeIndex !== visibleTestimonials.length - 1) {
        setActiveIndex(visibleTestimonials.length - 1);
      }
      return;
    }

    const padLeft = parseFloat(getComputedStyle(container).paddingLeft) || 16;
    const anchorX = container.scrollLeft + padLeft;
    let closestIdx = 0;
    let closestDist = Infinity;

    visibleTestimonials.forEach((_, idx) => {
      const cardEl = cardRefs.current[idx];
      if (!cardEl) return;
      const dist = Math.abs(cardEl.offsetLeft - anchorX);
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
        className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-1 -mx-4 px-4 sm:-mx-6 sm:px-6 scroll-pl-4 sm:scroll-pl-6 touch-pan-x scroll-smooth scrollbar-hide"
        role="region"
        aria-label="Testimoniale clienți"
      >
        {visibleTestimonials.map((testimonial, index) => (
          <div
            key={testimonial.tempId}
            ref={(el) => {
              cardRefs.current[index] = el;
            }}
            className="snap-start shrink-0 flex"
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
        <div className="shrink-0 w-1 sm:w-2" aria-hidden="true" />
      </div>

      <div className="mt-2.5 flex items-center justify-between">
        <div className="flex items-center gap-1" role="tablist" aria-label="Indicator testimoniale">
          {visibleTestimonials.map((t, idx) => (
            <button
              key={t.tempId}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Impresia ${idx + 1}`}
              onClick={() => scrollToIndex(idx)}
              className="min-h-[44px] px-1.5 flex items-center justify-center cursor-pointer"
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
        <span className="text-[11px] font-mono-code text-neutral-400 tabular-nums">
          {activeIndex + 1} / {visibleTestimonials.length}
        </span>
      </div>
    </div>
  );
}

export function MobileTestimonialsSection() {
  return (
    <section
      id="impresii"
      data-theme-section="true"
      aria-labelledby="impresii-heading"
      className="scroll-mt-20 bg-white dark:bg-transparent py-12 md:py-16 px-4 sm:px-6 md:px-10 overflow-x-clip transition-colors duration-500 ease-out"
    >
      <div className="max-w-[920px] w-full mx-auto mb-5">
        <h2
          id="impresii-heading"
          className="text-[clamp(1.75rem,7.2vw,2.3rem)] font-extrabold tracking-[-0.035em] leading-[1.08] text-[#141517] dark:text-white"
        >
          Ce spun clienții.
        </h2>
      </div>

      <div className="max-w-[920px] w-full mx-auto">
        <MobileTestimonials />
      </div>
    </section>
  );
}
