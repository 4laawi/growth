"use client";

import React, { useState, useRef, useEffect } from 'react';
import {
  ROGROWTH_CONTACT,
  scrollToVisibleElement,
  validateContactInquiry,
} from '../../data/studioData';
import { ToolSquircle, WhatsAppIcon } from '../StudioIcons';
import { ArrowRight, Phone, MapPin, CheckCircle2 } from 'lucide-react';

const EASE_OUT_EXPO = 'cubic-bezier(0.22, 1, 0.36, 1)';

interface MobileCollageFormProps {
  onOpenContact: (presetService?: string) => void;
  onOpenLegalModal: (type: 'terminos' | 'privacidad') => void;
  onNavigateDesignSystem?: () => void;
  isCreareSiteWeb?: boolean;
  /** Callback when form enters viewport - used to hide global WhatsApp FAB */
  onFormInView?: (inView: boolean) => void;
  selectedServicePreset?: string;
}

export function MobileCollageForm({
  isCreareSiteWeb = false,
  onFormInView,
  selectedServicePreset,
}: MobileCollageFormProps) {
  const [inlineName, setInlineName] = useState('');
  const [inlineEmail, setInlineEmail] = useState('');
  const [inlineOrg, setInlineOrg] = useState('');
  const [inlineService, setInlineService] = useState(
    selectedServicePreset || 'Site de prezentare simplu (€300 – €400)'
  );
  const [inlineMessage, setInlineMessage] = useState('');
  const [inlineErrors, setInlineErrors] = useState<Record<string, string>>({});
  const [inlineSubmitted, setInlineSubmitted] = useState(false);

  useEffect(() => {
    if (selectedServicePreset) {
      setInlineService(selectedServicePreset);
    }
  }, [selectedServicePreset]);

  const contactReveal = useRef<HTMLElement>(null);
  const [isRevealed, setIsRevealed] = useState(true);

  // Track form visibility for WhatsApp FAB coordination
  useEffect(() => {
    const el = contactReveal.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const inView = entry.isIntersecting;
        if (inView) setIsRevealed(true);
        onFormInView?.(inView);
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [onFormInView]);

  const handleInlineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateContactInquiry({
      name: inlineName,
      email: inlineEmail,
      organization: inlineOrg,
      service: inlineService,
      message: inlineMessage,
    });
    if (!res.valid) {
      setInlineErrors(res.errors);
      return;
    }
    setInlineErrors({});
    setInlineSubmitted(true);
  };

  const collageProjects = [
    {
      id: 'kasata-imobiliare',
      src: '/assets/aistudio/kasataaa_b747262d.webp',
      alt: 'Kasata Imobiliare',
    },
    {
      id: 'dental-crown-health',
      src: '/assets/aistudio/dentalcrownhealth_1219211c.webp',
      alt: 'Dental Crown Health',
    },
    {
      id: 'baristas-coffee',
      src: '/assets/aistudio/BARSITAS_bc81f494.webp',
      alt: 'Baristas Coffee',
    },
  ];

  const sectionId = isCreareSiteWeb ? 'creare-site-oferta' : 'contacto';
  const headingId = isCreareSiteWeb ? 'creare-oferta-heading' : 'hagamos-heading';
  const eyebrowText = isCreareSiteWeb
    ? 'Diagnostic Gratuit & Ofertă Scrisă în < 24h'
    : 'Diagnostic & Ofertă · București & Național';
  const headingText = isCreareSiteWeb
    ? 'Începem proiectul tău web?'
    : 'Începem proiectul tău?';
  const descriptionText = isCreareSiteWeb
    ? 'Spune-ne pe scurt ce vinde afacerea ta. Analizăm nevoia ta reală și revenim în mai puțin de 24 de ore cu recomandarea tehnică, prețul fix și termenul de livrare.'
    : 'Spune-ne pe scurt ce vinde afacerea ta. Analizăm nevoia reală și revenim sub 24h cu recomandarea tehnică, prețul fix și termenul de livrare.';

  return (
    <section
      ref={contactReveal}
      id={sectionId}
      data-section-revealed={isRevealed ? 'true' : 'false'}
      aria-labelledby={headingId}
      className="max-md:min-h-[100svh] max-md:flex max-md:flex-col max-md:justify-center max-md:snap-start max-md:scroll-mt-0 max-md:pt-20 max-md:pb-12 md:scroll-mt-24 md:py-16 px-4 sm:px-6 md:px-10 max-w-[920px] mx-auto border-t border-neutral-100 dark:border-white/10 transition-colors duration-500 ease-out"
    >
      {/* Compact Tablet Collage Strip (omitted on phones so leads reach the form immediately) */}
      <div
        style={{
          opacity: isRevealed ? 1 : 0,
          transform: isRevealed
            ? 'translate3d(0, 0, 0)'
            : 'translate3d(0, 18px, 0)',
          transition: `opacity 640ms ${EASE_OUT_EXPO}, transform 640ms ${EASE_OUT_EXPO}`,
        }}
        className="hidden md:flex mb-6 relative bg-onlines-dots rounded-2xl p-4 flex-col justify-between overflow-hidden border border-neutral-200/60 dark:border-white/10"
      >
        <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory w-full touch-pan-x scroll-smooth scrollbar-hide pb-1">
          {collageProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => {
                const targetId = isCreareSiteWeb
                  ? 'referinte-portofoliu'
                  : 'portfolio';
                if (!scrollToVisibleElement(`portfolio-project-${project.id}`)) {
                  scrollToVisibleElement(targetId);
                }
              }}
              aria-label={`Vezi proiectul ${project.alt}`}
              className="snap-center shrink-0 w-[205px] md:w-[240px] transition-transform duration-300 active:scale-[0.98] cursor-pointer"
            >
              <div className="rounded-xl bg-white p-1.5 shadow-[0_10px_26px_rgba(0,0,0,0.08)] border border-neutral-200/80">
                <div className="rounded-lg overflow-hidden aspect-[16/10] bg-neutral-100">
                  <img
                    src={project.src}
                    alt={project.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-2.5 flex items-center justify-center gap-2.5">
          <ToolSquircle tool="figma" size="sm" />
          <ToolSquircle tool="framer" size="sm" />
          <ToolSquircle tool="nextjs" size="sm" />
          <ToolSquircle tool="wordpress" size="sm" />
        </div>
      </div>

      {/* Quote Form */}
      <div className="space-y-4 w-full">
        <div>
          <p className="hidden md:block text-xs font-mono-code uppercase tracking-widest text-[#0D5FF9] mb-2">
            {eyebrowText}
          </p>
          <h2
            id={headingId}
            className="text-[clamp(1.65rem,6.8vw,2.5rem)] font-extrabold tracking-[-0.035em] leading-[1.08] text-[#141517] dark:text-white"
          >
            {headingText}
          </h2>
          <p className="mt-2 text-[14px] md:text-[15px] text-neutral-500 dark:text-neutral-300 font-normal leading-[1.5]">
            <span className="md:hidden">
              Spune-ne pe scurt ce vrei să construiești. Revenim sub 24h cu preț fix.
            </span>
            <span className="hidden md:inline">{descriptionText}</span>
          </p>
        </div>

        {inlineSubmitted ? (
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 space-y-3">
            <div className="flex items-center gap-2.5 text-emerald-800 font-bold text-base">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>Am primit solicitarea ta, {inlineName}!</span>
            </div>
            <p className="text-sm text-emerald-900/80 leading-relaxed">
              Echipa RoGrowth analizează detaliile pentru{' '}
              <strong>{inlineOrg}</strong> ({inlineService}) și îți răspunde în{' '}
              <strong>sub 24 de ore</strong> pe <strong>{inlineEmail}</strong> cu
              diagnosticul și oferta fixă în scris.
            </p>
            <button
              type="button"
              onClick={() => {
                setInlineName('');
                setInlineEmail('');
                setInlineOrg('');
                setInlineMessage('');
                setInlineSubmitted(false);
              }}
              className="text-xs font-semibold text-emerald-800 underline cursor-pointer"
            >
              Trimite o altă cerere de ofertă
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleInlineSubmit}
            noValidate
            aria-label={
              isCreareSiteWeb
                ? 'Formular ofertă creare site web RoGrowth.ro'
                : 'Formular rapid de ofertă RoGrowth.ro'
            }
            className="rounded-[24px] bg-neutral-50 dark:bg-[#131417] border border-neutral-200/80 dark:border-white/10 p-5 sm:p-6 space-y-4 shadow-sm transition-colors duration-500 ease-out"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label
                  htmlFor="mobile-name"
                  className="block text-xs font-semibold text-[#141517] dark:text-neutral-100 mb-1"
                >
                  Nume și prenume
                </label>
                <input
                  id="mobile-name"
                  type="text"
                  value={inlineName}
                  onChange={(e) => setInlineName(e.target.value)}
                  placeholder="Ex. Andrei Popescu"
                  className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0B0C0E] dark:text-white border border-neutral-200 dark:border-white/15 text-base focus:outline-none focus:border-[#0D5FF9]"
                  autoComplete="name"
                />
                {inlineErrors.name && (
                  <p className="mt-1 text-xs text-red-600">{inlineErrors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="mobile-email"
                  className="block text-xs font-semibold text-[#141517] dark:text-neutral-100 mb-1"
                >
                  Adresă de e-mail
                </label>
                <input
                  id="mobile-email"
                  type="email"
                  value={inlineEmail}
                  onChange={(e) => setInlineEmail(e.target.value)}
                  placeholder="contact@afacereata.ro"
                  className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0B0C0E] dark:text-white border border-neutral-200 dark:border-white/15 text-base focus:outline-none focus:border-[#0D5FF9]"
                  autoComplete="email"
                />
                {inlineErrors.email && (
                  <p className="mt-1 text-xs text-red-600">
                    {inlineErrors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label
                  htmlFor="mobile-org"
                  className="block text-xs font-semibold text-[#141517] dark:text-neutral-100 mb-1"
                >
                  Companie / Domeniu activitate
                </label>
                <input
                  id="mobile-org"
                  type="text"
                  value={inlineOrg}
                  onChange={(e) => setInlineOrg(e.target.value)}
                  placeholder="Ex. Clinică / Magazin / Imobiliare"
                  className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0B0C0E] dark:text-white border border-neutral-200 dark:border-white/15 text-base focus:outline-none focus:border-[#0D5FF9]"
                />
                {inlineErrors.organization && (
                  <p className="mt-1 text-xs text-red-600">
                    {inlineErrors.organization}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="mobile-service"
                  className="block text-xs font-semibold text-[#141517] dark:text-neutral-100 mb-1"
                >
                  Pachet estimativ
                </label>
                <select
                  id="mobile-service"
                  value={inlineService}
                  onChange={(e) => setInlineService(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0B0C0E] dark:text-white border border-neutral-200 dark:border-white/15 text-base focus:outline-none focus:border-[#0D5FF9] appearance-none bg-no-repeat bg-[right_12px_center]"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%236B7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E")`,
                    backgroundSize: '16px 16px',
                    paddingRight: '40px',
                  }}
                >
                  <option value="Site de prezentare simplu (€300 – €400)">
                    Site de prezentare simplu (€300 – €400)
                  </option>
                  <option value="Site avansat orientat spre conversie (€700 – €1.200)">
                    Site avansat orientat spre conversie (€700 – €1.200)
                  </option>
                  <option value="Magazin online / Aplicație web (€1.000 – €2.300+)">
                    Magazin online / Aplicație web (€1.000 – €2.300+)
                  </option>
                  <option value="Site cu programări online / Landing Page Ads">
                    Site cu programări online / Landing Page Ads
                  </option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="mobile-message"
                className="block text-xs font-semibold text-[#141517] dark:text-neutral-100 mb-1"
              >
                Detalii despre proiect și obiectiv
              </label>
              <textarea
                id="mobile-message"
                rows={3}
                value={inlineMessage}
                onChange={(e) => setInlineMessage(e.target.value)}
                placeholder="Ce servicii sau produse oferi și în cât timp dorești lansarea?"
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0B0C0E] dark:text-white border border-neutral-200 dark:border-white/15 text-base focus:outline-none focus:border-[#0D5FF9] resize-none"
              />
              {inlineErrors.message && (
                <p className="mt-1 text-xs text-red-600">
                  {inlineErrors.message}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-3 pt-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="submit"
                  className="w-full min-h-[46px] px-6 py-3 rounded-full bg-[#0D5FF9] hover:bg-[#004AD9] text-white text-sm font-semibold tracking-tight transition-all duration-200 shadow-[0_10px_25px_rgba(13,95,249,0.25)] inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Cere ofertă</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={ROGROWTH_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Scrie pe WhatsApp la ${ROGROWTH_CONTACT.phoneDisplay}`}
                  className="w-full min-h-[46px] px-5 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold tracking-tight transition-all duration-200 shadow-[0_8px_20px_rgba(5,150,105,0.22)] inline-flex items-center justify-center gap-2"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <span className="hidden md:block text-xs font-mono-code text-neutral-400 text-center">
                30% avans · 70% la predare · 100% proprietatea ta
              </span>
            </div>
          </form>
        )}

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs text-neutral-500 dark:text-neutral-400">
          <a
            href={ROGROWTH_CONTACT.phoneHref}
            className="inline-flex items-center gap-1.5 font-semibold text-[#141517] dark:text-white hover:text-[#0D5FF9] transition-colors tabular-nums"
          >
            <Phone className="w-3.5 h-3.5 text-[#0D5FF9] shrink-0" aria-hidden="true" />
            <span>{ROGROWTH_CONTACT.phoneDisplay}</span>
          </a>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-neutral-400 shrink-0" aria-hidden="true" />
            <span>{ROGROWTH_CONTACT.addressFull}</span>
          </span>
        </div>
      </div>
    </section>
  );
}
