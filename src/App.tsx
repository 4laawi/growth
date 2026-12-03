/**
 * ROGROWTH.RO — ROOT APPLICATION & ROUTER SHELL
 * IMPORTANT FOR AI AGENTS: Before creating or editing pages (e.g. /creare-siteweb),
 * read `/UI_DESIGN_SYSTEM.md`, `/src/design-system/tokens.ts`, and `/src/components/ui/StudioPrimitives.tsx`.
 */
import React, { useState, useEffect } from 'react';
import {
  HiringNotification,
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  ROGROWTH_CONTACT,
  ServiceCardItem,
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
import {
  CareersModal,
  ContactModal,
  ProjectCaseModal,
  ServiceDetailModal,
} from './components/StudioModals';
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

  const [careersModalOpen, setCareersModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<HiringNotification | null>(null);

  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(
    null
  );
  const [selectedService, setSelectedService] = useState<ServiceCardItem | null>(
    null
  );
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
    if (typeof window !== 'undefined' && window.location.pathname !== route) {
      window.history.pushState({}, '', anchorId ? `${route}#${anchorId}` : route);
    }
    setIsDarkSectionActive(false);
    setCurrentRoute(route);
    if (anchorId) {
      setTimeout(() => {
        const el = document.getElementById(anchorId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 40);
    } else if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSectionNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    anchorId: string
  ) => {
    setMobileMenuOpen(false);
    if (currentRoute !== '/') {
      e.preventDefault();
      navigateToRoute('/', anchorId);
    }
  };

  const handleOpenContact = (presetService?: string) => {
    setMobileMenuOpen(false);
    if (presetService) setContactServicePreset(presetService);
    setContactModalOpen(true);
  };

  const handleOpenCareers = (job?: HiringNotification) => {
    setSelectedJob(job || null);
    setCareersModalOpen(true);
  };

  const handleSelectProjectById = (projectId: string) => {
    const found = PORTFOLIO_PROJECTS.find((p) => p.id === projectId);
    if (found) setSelectedProject(found);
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
        className={`fixed top-0 inset-x-0 z-40 flex items-center justify-between gap-3 sm:gap-6 md:gap-8 px-4 sm:px-6 md:px-10 py-3.5 md:py-4 backdrop-blur-md border-b transition-colors duration-500 ease-out ${effectiveDarkMode
            ? 'bg-[#050505]/85 border-white/10'
            : 'bg-white/85 border-neutral-100/80'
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
          className={`text-[20px] font-extrabold tracking-[-0.04em] whitespace-nowrap shrink-0 ${effectiveDarkMode ? 'text-white' : 'text-[#141517]'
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
                const el = document.getElementById('grila-preturi-site');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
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
                const el = document.getElementById('referinte-portofoliu');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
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

        {/* Zone 3: 1 primary action button ("Cere o ofertă" pill) + Mobile Hamburger Menu Trigger */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => handleOpenContact()}
            className={`px-4 sm:px-5 py-2 text-[12.5px] sm:text-[13px] font-semibold text-white rounded-full transition-colors duration-300 whitespace-nowrap shrink-0 cursor-pointer ${effectiveDarkMode
                ? 'bg-[#0D5FF9] hover:bg-[#256EFF]'
                : 'bg-[#141517] hover:bg-[#0D5FF9]'
              }`}
          >
            Cere o ofertă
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
            className={`md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors duration-200 cursor-pointer shrink-0 ${effectiveDarkMode
                ? 'border-white/15 bg-white/10 text-white hover:bg-white/20'
                : 'border-neutral-200/90 bg-neutral-50 text-[#141517] hover:bg-neutral-100'
              }`}
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer (Phones & Small Tablets) */}
      {mobileMenuOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-30 bg-black/25 backdrop-blur-[2px] md:hidden"
          />
          <nav
            id="mobile-nav-menu"
            aria-label="Navigare mobilă RoGrowth.ro"
            className={`fixed top-[66px] inset-x-4 z-40 md:hidden max-h-[calc(100svh-84px)] overflow-y-auto rounded-2xl border p-3 shadow-[0_24px_60px_rgba(0,0,0,0.16)] backdrop-blur-xl transition-colors duration-300 ${effectiveDarkMode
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
                className={`flex items-center justify-between px-4 py-3 min-h-[44px] rounded-xl text-[15px] font-semibold transition-colors ${currentRoute === '/creare-siteweb'
                    ? 'bg-[#0D5FF9]/10 text-[#0D5FF9]'
                    : effectiveDarkMode
                      ? 'text-neutral-200 hover:bg-white/10'
                      : 'text-[#141517] hover:bg-neutral-100/80'
                  }`}
              >
                <span>Creare Site Web</span>
                <span className="text-[11px] font-mono-code opacity-60">01</span>
              </a>

              <a
                href={currentRoute === '/creare-siteweb' ? '#grila-preturi-site' : '#metodologia'}
                onClick={(e) => {
                  if (currentRoute === '/creare-siteweb') {
                    e.preventDefault();
                    setMobileMenuOpen(false);
                    const el = document.getElementById('grila-preturi-site');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    handleSectionNavClick(e, 'metodologia');
                  }
                }}
                className={`flex items-center justify-between px-4 py-3 min-h-[44px] rounded-xl text-[15px] font-semibold transition-colors ${effectiveDarkMode
                    ? 'text-neutral-200 hover:bg-white/10'
                    : 'text-[#141517] hover:bg-neutral-100/80'
                  }`}
              >
                <span>Servicii</span>
                <span className="text-[11px] font-mono-code opacity-60">02</span>
              </a>

              <a
                href={currentRoute === '/creare-siteweb' ? '#referinte-portofoliu' : '#portfolio'}
                onClick={(e) => {
                  if (currentRoute === '/creare-siteweb') {
                    e.preventDefault();
                    setMobileMenuOpen(false);
                    const el = document.getElementById('referinte-portofoliu');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    handleSectionNavClick(e, 'portfolio');
                  }
                }}
                className={`flex items-center justify-between px-4 py-3 min-h-[44px] rounded-xl text-[15px] font-semibold transition-colors ${effectiveDarkMode
                    ? 'text-neutral-200 hover:bg-white/10'
                    : 'text-[#141517] hover:bg-neutral-100/80'
                  }`}
              >
                <span>Portofoliu</span>
                <span className="text-[11px] font-mono-code opacity-60">03</span>
              </a>

              <a
                href="/design-system"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToRoute('/design-system');
                }}
                className={`flex items-center justify-between px-4 py-3 min-h-[44px] rounded-xl text-[15px] font-semibold transition-colors ${currentRoute === '/design-system'
                    ? 'bg-[#0D5FF9]/10 text-[#0D5FF9]'
                    : effectiveDarkMode
                      ? 'text-neutral-200 hover:bg-white/10'
                      : 'text-[#141517] hover:bg-neutral-100/80'
                  }`}
              >
                <span>Sistem UI</span>
                <span className="text-[11px] font-mono-code opacity-60">04</span>
              </a>
            </div>

            <div
              className={`mt-2 pt-2.5 border-t flex items-center justify-between gap-2 px-1 ${effectiveDarkMode ? 'border-white/10' : 'border-neutral-100'
                }`}
            >
              <a
                href={ROGROWTH_CONTACT.phoneHref}
                className={`inline-flex items-center px-3 py-2 min-h-[40px] rounded-full text-xs font-mono-code tabular-nums ${effectiveDarkMode
                    ? 'text-neutral-300 hover:text-white'
                    : 'text-neutral-600 hover:text-[#141517]'
                  }`}
              >
                {ROGROWTH_CONTACT.phoneDisplay}
              </a>
              <a
                href={ROGROWTH_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors"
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
            onOpenServiceModal={(service) => setSelectedService(service)}
            onOpenLegalModal={(type) => setLegalModalType(type)}
            onSelectProject={(project) => setSelectedProject(project)}
          />
        ) : currentRoute === '/creare-siteweb' ? (
          <CreareSiteWebPage
            onNavigateHome={() => navigateToRoute('/')}
            onNavigateDesignSystem={() => navigateToRoute('/design-system')}
            onOpenContact={handleOpenContact}
            onOpenServiceModal={(service) => setSelectedService(service)}
            onSelectProject={(project) => setSelectedProject(project)}
            onOpenLegalModal={(type) => setLegalModalType(type)}
            isDarkMode={effectiveDarkMode}
            onDarkModeChange={setIsDarkSectionActive}
          />
        ) : (
          <>
            {/* 1. Interactive Hero Canvas ("rogrowth." + Mod Studio) */}
            <HeroCanvas
              onOpenContact={() => handleOpenContact()}
              onSelectProject={handleSelectProjectById}
            />

            {/* 2. Scroll-Illuminated Manifesto */}
            <ServicesSection
              onOpenServiceModal={(service) => setSelectedService(service)}
            />

            {/* 2B. Scroll-Driven Crossover Typography & 3-Image Parallax Showcase ("Ninety minutes") */}
            <CrossoverTextSection isDarkMode={effectiveDarkMode} />

            {/* 3. Methodology ("Ziua 1, nu Ziua 100" + 4-Step Transparent Workflow) */}
            <DarkMethodologySection
              onOpenContact={handleOpenContact}
              onDarkModeChange={setIsDarkSectionActive}
            />

            {/* 4. Team & Frameworks Architecture ("Arhitectură pentru performanță.") */}
            <TeamSection
              onOpenCareersModal={handleOpenCareers}
              isDarkMode={false}
            />

            {/* 5. Design & Build Craft Showcase (Figma + Framer/Next.js layered previews) */}
            <FigmaFramerShowcaseSection
              variant="homepage"
              onOpenContact={handleOpenContact}
              onSelectProjectById={handleSelectProjectById}
            />

            {/* 6. Real Portfolio Projects & Case Studies Showcase */}
            <DetailsAndPortfolioSection
              onSelectProject={(project) => setSelectedProject(project)}
            />

            {/* 7. What People Say / Impressions Section (Stagger Testimonials) */}
            <StaggerTestimonialsSection />

            {/* 8. Pricing Tables — after proof, before contact */}
            <PricingTablesSection
              onOpenServiceModal={(service) => setSelectedService(service)}
            />

            {/* 6. "Construim site-ul afacerii tale?" Collage & Bucharest/National Footer */}
            <InsightsAndContactSection
              onOpenContact={() => handleOpenContact()}
              onOpenLegalModal={(type) => setLegalModalType(type)}
              onNavigateDesignSystem={() => navigateToRoute('/design-system')}
              onFormInView={setContactFormInView}
            />
          </>
        )}
      </main>

      {/* Interactive Modals (Shared Across All Routes) */}
      <ContactModal
        isOpen={contactModalOpen}
        initialService={contactServicePreset}
        onClose={() => setContactModalOpen(false)}
        submittedCount={submittedInquiriesCount}
        onInquirySubmitted={() =>
          setSubmittedInquiriesCount((prev) => prev + 1)
        }
      />

      <CareersModal
        isOpen={careersModalOpen}
        selectedJob={selectedJob}
        onClose={() => setCareersModalOpen(false)}
      />

      <ProjectCaseModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenContact={handleOpenContact}
      />

      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onOpenContact={handleOpenContact}
      />

      {legalModalType && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-lg rounded-[24px] bg-white p-7 shadow-2xl border border-neutral-200">
            <button
              type="button"
              onClick={() => setLegalModalType(null)}
              aria-label="Închide nota legală"
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-[#141517] cursor-pointer"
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

      {/* Floating WhatsApp Direct Button - Hidden when contact form is in view */}
      {!contactFormInView && (
        <a
          href={ROGROWTH_CONTACT.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Contactează-ne pe WhatsApp (${ROGROWTH_CONTACT.phoneDisplay})`}
          className="fixed bottom-5 right-5 z-40 inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-[0_10px_28px_rgba(5,150,105,0.28)] transition-all duration-200 hover:-translate-y-0.5"
        >
          <WhatsAppIcon className="w-5 h-5 shrink-0" />
        </a>
      )}
    </div>
  );
}
