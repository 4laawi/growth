/**
 * ROGROWTH.RO — ROOT APPLICATION & ROUTER SHELL
 * IMPORTANT FOR AI AGENTS: Before creating or editing pages (e.g. /creare-siteweb),
 * read `/UI_DESIGN_SYSTEM.md`, `/src/design-system/tokens.ts`, and `/src/components/ui/StudioPrimitives.tsx`.
 */
import React, { useState, useEffect } from 'react';
import {
  PortfolioProject,
  ROGROWTH_CONTACT,
  ServiceCardItem,
  resolveContactServicePresetForCard,
  resolveContactServicePresetForProject,
  scrollToVisibleElement,
} from './data/studioData';
import { AppRoute, resolveAppRoute } from './design-system/tokens';
import { HeroCanvas } from './components/HeroCanvas';
import { ServicesSection, PricingTablesSection } from './components/ServicesSection';
import { CrossoverTextSection } from './components/CrossoverTextSection';
import { DarkMethodologySection } from './components/DarkMethodologySection';
import { TeamSection } from './components/TeamSection';
import { DetailsAndPortfolioSection } from './components/DetailsAndPortfolioSection';
import { InsightsAndContactSection } from './components/InsightsAndContactSection';
import { StaggerTestimonialsSection } from './components/ui/stagger-testimonials';
import { FigmaFramerShowcaseSection } from './components/ui/figma-framer-showcase';
import { DesignSystemPage } from './pages/DesignSystemPage';
import { CreareSiteWebPage } from './pages/CreareSiteWebPage';
import { ContactModal } from './components/StudioModals';
import { WhatsAppIcon } from './components/StudioIcons';
import { Menu, X } from 'lucide-react';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined'
      ? resolveAppRoute(window.location.pathname)
      : '/'
  );
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDarkSectionActive, setIsDarkSectionActive] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [contactServicePreset, setContactServicePreset] = useState<string>(
    'Site de prezentare simplu (€300 – €400)'
  );
  const [submittedInquiriesCount, setSubmittedInquiriesCount] = useState(0);

  // Track when contact form is in view to hide WhatsApp FAB
  const [contactFormInView, setContactFormInView] = useState(false);

  const [legalModalType, setLegalModalType] = useState<
    'terminos' | 'privacidad' | null
  >(null);

  const effectiveDarkMode =
    (currentRoute === '/' || currentRoute === '/creare-siteweb') &&
    isDarkSectionActive;

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', effectiveDarkMode);
    }
  }, [effectiveDarkMode]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 120);
    };
    const handlePopState = () => {
      setCurrentRoute(resolveAppRoute(window.location.pathname));
      setMobileMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const navigateToRoute = (route: AppRoute, anchorId?: string) => {
    setMobileMenuOpen(false);
    setContactFormInView(false);
    if (typeof window !== 'undefined' && window.location.pathname !== route) {
      window.history.pushState({}, '', anchorId ? `${route}#${anchorId}` : route);
    }
    setIsDarkSectionActive(false);
    setCurrentRoute(route);
    if (anchorId) {
      setTimeout(() => {
        scrollToVisibleElement(anchorId);
      }, 40);
    } else if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSectionNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    anchorId: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (currentRoute !== '/') {
      navigateToRoute('/', anchorId);
      return;
    }
    scrollToVisibleElement(anchorId);
  };

  const handleOpenContact = (presetService?: string) => {
    setMobileMenuOpen(false);
    if (presetService) setContactServicePreset(presetService);
    if (currentRoute === '/') {
      scrollToVisibleElement('contacto');
    } else if (currentRoute === '/creare-siteweb') {
      scrollToVisibleElement('creare-site-oferta');
    } else {
      setContactModalOpen(true);
    }
  };

  const handleScrollToPortfolioProject = (projectId: string) => {
    setMobileMenuOpen(false);
    const portfolioFallbackId =
      currentRoute === '/creare-siteweb' ? 'referinte-portofoliu' : 'portfolio';
    if (!scrollToVisibleElement(`portfolio-project-${projectId}`)) {
      scrollToVisibleElement(portfolioFallbackId);
    }
  };

  const handleSelectPortfolioCard = (project: PortfolioProject) => {
    handleOpenContact(resolveContactServicePresetForProject(project.id));
  };

  const handleSelectServiceCard = (service: ServiceCardItem) => {
    handleOpenContact(resolveContactServicePresetForCard(service.id));
  };

  return (
    <div
      data-theme-mode={effectiveDarkMode ? 'dark' : 'light'}
      className={`min-h-screen transition-colors duration-500 ease-out ${effectiveDarkMode
          ? 'bg-[#050505] text-white'
          : 'bg-white text-[#141517]'
        }`}
    >
      {/* Sticky 3-Zone Top Bar (Shared Across All Routes) */}
      <header
        className={`fixed top-0 inset-x-0 z-40 flex items-center justify-between gap-2 sm:gap-6 md:gap-8 px-4 sm:px-6 md:px-10 py-2 md:py-3.5 backdrop-blur-md border-b transition-colors duration-500 ease-out ${effectiveDarkMode
            ? 'bg-[#050505]/90 border-white/10'
            : 'bg-white/90 border-neutral-100/90'
          }`}
      >
        {/* Zone 1: Single text element wordmark (morphs between 'rogrowth.ro' and "'_" on scroll) */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigateToRoute('/');
          }}
          aria-label="RoGrowth.ro Acasă"
          className={`inline-flex items-center min-h-[44px] text-[18px] sm:text-[20px] font-extrabold tracking-[-0.04em] whitespace-nowrap shrink-0 ${effectiveDarkMode ? 'text-white' : 'text-[#141517]'
            }`}
        >
          {scrolled ? "'_" : 'rogrowth.ro'}
        </a>

        {/* Zone 2: 4 concise single-line text navigation links */}
        <nav
          aria-label="Navigare principală RoGrowth.ro"
          className={`hidden md:flex items-center gap-7 text-[13px] font-medium ${effectiveDarkMode ? 'text-neutral-400' : 'text-neutral-500'
            }`}
        >
          <a
            href="/creare-siteweb"
            onClick={(e) => {
              e.preventDefault();
              navigateToRoute('/creare-siteweb');
            }}
            className={`hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${effectiveDarkMode ? 'hover:text-white' : 'hover:text-[#141517]'
              } ${currentRoute === '/creare-siteweb'
                ? 'text-[#0D5FF9] font-semibold underline'
                : ''
              }`}
          >
            Creare Site Web
          </a>
          <a
            href={currentRoute === '/creare-siteweb' ? '#grila-preturi-site' : '#metodologia'}
            onClick={(e) => {
              if (currentRoute === '/creare-siteweb') {
                e.preventDefault();
                scrollToVisibleElement('grila-preturi-site');
              } else {
                handleSectionNavClick(e, 'metodologia');
              }
            }}
            className={`hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${effectiveDarkMode ? 'hover:text-white' : 'hover:text-[#141517]'
              }`}
          >
            Servicii
          </a>
          <a
            href={currentRoute === '/creare-siteweb' ? '#referinte-portofoliu' : '#portfolio'}
            onClick={(e) => {
              if (currentRoute === '/creare-siteweb') {
                e.preventDefault();
                scrollToVisibleElement('referinte-portofoliu');
              } else {
                handleSectionNavClick(e, 'portfolio');
              }
            }}
            className={`hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${effectiveDarkMode ? 'hover:text-white' : 'hover:text-[#141517]'
              }`}
          >
            Portofoliu
          </a>
          <a
            href="/design-system"
            onClick={(e) => {
              e.preventDefault();
              navigateToRoute('/design-system');
            }}
            className={`hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${effectiveDarkMode ? 'hover:text-white' : 'hover:text-[#141517]'
              } ${currentRoute === '/design-system'
                ? 'text-[#0D5FF9] font-semibold underline'
                : ''
              }`}
          >
            Sistem UI
          </a>
        </nav>

        {/* Zone 3: Desktop CTA always visible; on mobile show CTA only after scrolling past hero */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => handleOpenContact()}
            className={`${scrolled ? 'inline-flex' : 'hidden md:inline-flex'} items-center justify-center min-h-[44px] px-4 sm:px-5 py-2.5 text-[13px] font-semibold text-white rounded-full transition-colors duration-300 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer ${effectiveDarkMode
                ? 'bg-[#0D5FF9] hover:bg-[#256EFF]'
                : 'bg-[#141517] hover:bg-[#0D5FF9]'
              }`}
          >
            Cere ofertă
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={
              mobileMenuOpen
                ? 'Închide meniul de navigare'
                : 'Deschide meniul de navigare'
            }
            className={`md:hidden inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-full border text-[13px] font-semibold transition-colors duration-200 active:scale-[0.98] cursor-pointer shrink-0 ${effectiveDarkMode
                ? 'border-white/15 bg-white/10 text-white hover:bg-white/20'
                : 'border-neutral-200/90 bg-neutral-50 text-[#141517] hover:bg-neutral-100'
              }`}
          >
            {mobileMenuOpen ? (
              <>
                <X className="w-4 h-4 shrink-0" />
                <span>Închide</span>
              </>
            ) : (
              <>
                <Menu className="w-4 h-4 shrink-0" />
                <span>Meniu</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer (Phones) */}
      {mobileMenuOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-30 bg-black/30 backdrop-blur-[2px] md:hidden"
          />
          <nav
            id="mobile-nav-menu"
            aria-label="Navigare mobilă RoGrowth.ro"
            className={`fixed top-[66px] inset-x-4 z-40 md:hidden max-h-[calc(100dvh-84px)] overflow-y-auto rounded-2xl border p-3 shadow-[0_24px_60px_rgba(0,0,0,0.18)] backdrop-blur-xl transition-colors duration-300 ${effectiveDarkMode
                ? 'bg-[#0B0C0E]/95 border-white/15 text-white'
                : 'bg-white/95 border-neutral-200/90 text-[#141517]'
              }`}
          >
            <div className="flex flex-col gap-1">
              <a
                href="/creare-siteweb"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToRoute('/creare-siteweb');
                }}
                className={`flex items-center px-4 py-3 min-h-[44px] rounded-xl text-[15px] font-semibold transition-colors ${currentRoute === '/creare-siteweb'
                    ? 'bg-[#0D5FF9]/10 text-[#0D5FF9]'
                    : effectiveDarkMode
                      ? 'text-neutral-200 hover:bg-white/10'
                      : 'text-[#141517] hover:bg-neutral-100/80'
                  }`}
              >
                <span>Creare Site Web</span>
              </a>

              <a
                href={currentRoute === '/creare-siteweb' ? '#grila-preturi-site' : '#metodologia'}
                onClick={(e) => {
                  if (currentRoute === '/creare-siteweb') {
                    e.preventDefault();
                    setMobileMenuOpen(false);
                    scrollToVisibleElement('grila-preturi-site');
                  } else {
                    handleSectionNavClick(e, 'metodologia');
                  }
                }}
                className={`flex items-center px-4 py-3 min-h-[44px] rounded-xl text-[15px] font-semibold transition-colors ${effectiveDarkMode
                    ? 'text-neutral-200 hover:bg-white/10'
                    : 'text-[#141517] hover:bg-neutral-100/80'
                  }`}
              >
                <span>Servicii &amp; Prețuri</span>
              </a>

              <a
                href={currentRoute === '/creare-siteweb' ? '#referinte-portofoliu' : '#portfolio'}
                onClick={(e) => {
                  if (currentRoute === '/creare-siteweb') {
                    e.preventDefault();
                    setMobileMenuOpen(false);
                    scrollToVisibleElement('referinte-portofoliu');
                  } else {
                    handleSectionNavClick(e, 'portfolio');
                  }
                }}
                className={`flex items-center px-4 py-3 min-h-[44px] rounded-xl text-[15px] font-semibold transition-colors ${effectiveDarkMode
                    ? 'text-neutral-200 hover:bg-white/10'
                    : 'text-[#141517] hover:bg-neutral-100/80'
                  }`}
              >
                <span>Portofoliu</span>
              </a>

              <a
                href="/design-system"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToRoute('/design-system');
                }}
                className={`flex items-center px-4 py-3 min-h-[44px] rounded-xl text-[15px] font-semibold transition-colors ${currentRoute === '/design-system'
                    ? 'bg-[#0D5FF9]/10 text-[#0D5FF9]'
                    : effectiveDarkMode
                      ? 'text-neutral-200 hover:bg-white/10'
                      : 'text-[#141517] hover:bg-neutral-100/80'
                  }`}
              >
                <span>Sistem UI</span>
              </a>
            </div>

            <div
              className={`mt-2 pt-2.5 border-t flex items-center justify-between gap-2 px-1 ${effectiveDarkMode ? 'border-white/10' : 'border-neutral-100'
                }`}
            >
              <button
                type="button"
                onClick={() => handleOpenContact()}
                className="flex-1 min-h-[44px] px-4 py-2.5 rounded-full bg-[#0D5FF9] hover:bg-[#004AD9] text-white text-xs font-semibold transition-colors active:scale-[0.98] cursor-pointer"
              >
                Cere ofertă gratuită
              </button>
              <a
                href={ROGROWTH_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors active:scale-[0.98]"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                <span>WhatsApp</span>
              </a>
            </div>
          </nav>
        </>
      )}

      <main>
        {currentRoute === '/design-system' ? (
          <DesignSystemPage
            onNavigateHome={() => navigateToRoute('/')}
            onOpenContact={handleOpenContact}
            onOpenServiceModal={handleSelectServiceCard}
            onOpenLegalModal={(type) => setLegalModalType(type)}
            onSelectProject={(project) =>
              navigateToRoute('/', `portfolio-project-${project.id}`)
            }
          />
        ) : currentRoute === '/creare-siteweb' ? (
          <CreareSiteWebPage
            onNavigateHome={() => navigateToRoute('/')}
            onNavigateDesignSystem={() => navigateToRoute('/design-system')}
            onOpenContact={handleOpenContact}
            onOpenServiceModal={handleSelectServiceCard}
            onSelectProject={handleSelectPortfolioCard}
            onOpenLegalModal={(type) => setLegalModalType(type)}
            isDarkMode={effectiveDarkMode}
            onDarkModeChange={setIsDarkSectionActive}
            onFormInView={setContactFormInView}
          />
        ) : (
          <>
            {/* 1. Interactive Hero Canvas ("rogrowth." + Mod Studio) */}
            <HeroCanvas
              onOpenContact={handleOpenContact}
              onSelectProject={handleScrollToPortfolioProject}
            />

            {/* 2. Scroll-Illuminated Manifesto */}
            <ServicesSection onOpenServiceModal={handleSelectServiceCard} />

            {/* 2B. Scroll-Driven Crossover Typography & 3-Image Parallax Showcase ("Ninety minutes") */}
            <CrossoverTextSection isDarkMode={effectiveDarkMode} />

            {/* 3. Methodology ("Ziua 1, nu Ziua 100" + 4-Step Transparent Workflow) */}
            <DarkMethodologySection
              onOpenContact={handleOpenContact}
              onDarkModeChange={setIsDarkSectionActive}
            />

            {/* 4. Team & Frameworks Architecture ("Arhitectură pentru performanță.") */}
            <TeamSection isDarkMode={false} />

            {/* 5. Design & Build Craft Showcase (Figma + Framer/Next.js layered previews) */}
            <FigmaFramerShowcaseSection
              variant="homepage"
              onOpenContact={handleOpenContact}
              onSelectProjectById={handleScrollToPortfolioProject}
            />

            {/* 6. Real Portfolio Projects & Case Studies Showcase */}
            <DetailsAndPortfolioSection
              onSelectProject={handleSelectPortfolioCard}
            />

            {/* 7. What People Say / Impressions Section (Stagger Testimonials) */}
            <StaggerTestimonialsSection />

            {/* 8. Pricing Tables — after proof, before contact */}
            <PricingTablesSection
              onOpenServiceModal={handleSelectServiceCard}
            />

            {/* 6. "Construim site-ul afacerii tale?" Collage & Bucharest/National Footer */}
            <InsightsAndContactSection
              onOpenContact={handleOpenContact}
              onOpenLegalModal={(type) => setLegalModalType(type)}
              onNavigateDesignSystem={() => navigateToRoute('/design-system')}
              onFormInView={setContactFormInView}
              selectedServicePreset={contactServicePreset}
            />
          </>
        )}
      </main>

      {/* Contact Modal fallback (used only when no inline form is on the route) */}
      <ContactModal
        isOpen={contactModalOpen}
        initialService={contactServicePreset}
        onClose={() => setContactModalOpen(false)}
        submittedCount={submittedInquiriesCount}
        onInquirySubmitted={() =>
          setSubmittedInquiriesCount((prev) => prev + 1)
        }
      />

      {legalModalType && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-lg rounded-[24px] bg-white p-5 sm:p-7 shadow-2xl border border-neutral-200">
            <button
              type="button"
              onClick={() => setLegalModalType(null)}
              aria-label="Închide nota legală"
              className="absolute top-4 right-4 sm:top-5 sm:right-5 w-11 h-11 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-[#141517] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <h2
              id="legal-modal-title"
              className="text-xl font-bold text-[#141517] mb-3"
            >
              {legalModalType === 'terminos'
                ? 'Termeni Comerciali & Drepturi de Proprietate'
                : 'Politica de Confidențialitate'}
            </h2>
            <p className="text-sm text-neutral-600 leading-relaxed">
              {legalModalType === 'terminos'
                ? `RoGrowth.ro (${ROGROWTH_CONTACT.addressFull}, România · ${ROGROWTH_CONTACT.phoneDisplay}) operează pe principii de transparență totală: 100% proprietatea clientului asupra domeniului, codului sursă și bazei de date la plata finală (fără vendor lock-in). Termeni standard: 30% avans / 70% la predare (sau 30% / 40% / 30% pentru proiecte mari), 2 runde structurate de revizii majore incluse și garanție tehnică post-lansare.`
                : 'Respectăm confidențialitatea fiecărui antreprenor și IMM care ne contactează. Datele transmise prin formularul de ofertare sunt utilizate exclusiv pentru evaluarea nevoilor proiectului, recomandarea tehnică și întocmirea ofertei comerciale.'}
            </p>
          </div>
        </div>
      )}

      {/* Floating WhatsApp Direct Button - Hidden on Hero on phones (zero text overlap), shown once scrolled */}
      {!contactFormInView && !mobileMenuOpen && (
        <a
          href={ROGROWTH_CONTACT.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Contactează-ne pe WhatsApp (${ROGROWTH_CONTACT.phoneDisplay})`}
          className={`${scrolled ? 'inline-flex' : 'hidden md:inline-flex'} fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 sm:right-5 z-40 items-center justify-center w-11 h-11 md:w-12 md:h-12 rounded-full bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white shadow-[0_10px_28px_rgba(5,150,105,0.28)] transition-all duration-200 hover:-translate-y-0.5`}
        >
          <WhatsAppIcon className="w-5 h-5 shrink-0" />
        </a>
      )}
    </div>
  );
}
