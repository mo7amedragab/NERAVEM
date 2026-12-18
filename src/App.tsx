import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import { DedicatedIconDetail, Language, PageId } from './types';
import { loadSiteContent, SiteContent } from './i18n/content';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { CursorAmbientGlow } from './components/ui/CursorAmbientGlow';
import { IconDetailModal } from './components/ui/IconDetailModal';
import { HomePage } from './pages/HomePage';

const AuthPortalModal = lazy(() =>
  import('./components/ui/AuthPortalModal').then((m) => ({ default: m.AuthPortalModal }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const SoftwarePage = lazy(() =>
  import('./pages/SoftwarePage').then((m) => ({ default: m.SoftwarePage }))
);
const SecurityPage = lazy(() =>
  import('./pages/SecurityPage').then((m) => ({ default: m.SecurityPage }))
);
const NeriAiPage = lazy(() =>
  import('./pages/NeriAiPage').then((m) => ({ default: m.NeriAiPage }))
);
const WorkPage = lazy(() =>
  import('./pages/WorkPage').then((m) => ({ default: m.WorkPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'software',
  'security',
  'neri',
  'work',
  'contact',
];

function parseHashToPage(hash: string): PageId {
  const cleaned = hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (VALID_PAGES.includes(cleaned as PageId)) {
    return cleaned as PageId;
  }
  return 'home';
}

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem('neravem_lang');
    if (saved === 'en' || saved === 'ar') {
      return saved;
    }
  } catch {
    // Ignore storage read errors in restricted environments
  }
  return 'en';
}

export default function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [visualLanguage, setVisualLanguage] = useState<Language>(getInitialLanguage);
  const [langPhase, setLangPhase] = useState<'idle' | 'exiting' | 'swapping' | 'entering'>('idle');
  const [langDir, setLangDir] = useState<'to-ar' | 'to-en'>('to-ar');
  const [content, setContent] = useState<SiteContent | null>(null);
  const [currentPage, setCurrentPage] = useState<PageId>(() =>
    parseHashToPage(window.location.hash)
  );
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMounted, setAuthModalMounted] = useState(false);
  const [activeIconDetail, setActiveIconDetail] = useState<DedicatedIconDetail | null>(null);
  const [prefillContact, setPrefillContact] = useState<{
    projectType?: string;
    domainFocus?: string;
    summary?: string;
  }>({});

  const authUnsubscribeRef = useRef<(() => void) | null>(null);
  const authSubscribedRef = useRef(false);
  const langTimersRef = useRef<number[]>([]);
  const langRafsRef = useRef<number[]>([]);
  const langSwitchingRef = useRef(false);

  const clearLangTimers = useCallback(() => {
    for (const timerId of langTimersRef.current) {
      window.clearTimeout(timerId);
    }
    langTimersRef.current = [];
    for (const rafId of langRafsRef.current) {
      window.cancelAnimationFrame(rafId);
    }
    langRafsRef.current = [];
  }, []);

  const ensureAuthSubscription = useCallback(() => {
    if (authSubscribedRef.current) return;
    authSubscribedRef.current = true;
    void import('./lib/firebase').then(({ subscribeToAuth }) => {
      authUnsubscribeRef.current = subscribeToAuth((nextUser) => {
        setUser(nextUser);
        setAuthReady(true);
      });
    });
  }, []);

  useEffect(() => {
    return () => {
      authUnsubscribeRef.current?.();
      authUnsubscribeRef.current = null;
      clearLangTimers();
    };
  }, [clearLangTimers]);

  useEffect(() => {
    let cancelled = false;
    void loadSiteContent(language).then((loaded) => {
      if (!cancelled) {
        setContent(loaded);
        // Quietly warm the alternate language dictionary so switching animates instantaneously
        const otherLang: Language = language === 'ar' ? 'en' : 'ar';
        void loadSiteContent(otherLang);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [language]);

  const handleSetLanguage = useCallback(
    async (nextLang: Language) => {
      if (nextLang === language || langSwitchingRef.current) return;

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const nextContent = await loadSiteContent(nextLang);

      if (reducedMotion) {
        setVisualLanguage(nextLang);
        setLanguage(nextLang);
        setContent(nextContent);
        return;
      }

      langSwitchingRef.current = true;
      clearLangTimers();

      const nextDir = nextLang === 'ar' ? 'to-ar' : 'to-en';
      setLangDir(nextDir);
      // Immediately begin smooth canvas dome glide & header toggle slide
      setVisualLanguage(nextLang);
      setLangPhase('exiting');

      const swapTimer = window.setTimeout(() => {
        setLangPhase('swapping');
        const root = document.documentElement;
        root.lang = nextLang;
        root.dir = nextLang === 'ar' ? 'rtl' : 'ltr';
        setLanguage(nextLang);
        setContent(nextContent);

        const raf1 = window.requestAnimationFrame(() => {
          const raf2 = window.requestAnimationFrame(() => {
            setLangPhase('entering');
            const finishTimer = window.setTimeout(() => {
              setLangPhase('idle');
              langSwitchingRef.current = false;
            }, 620);
            langTimersRef.current.push(finishTimer);
          });
          langRafsRef.current.push(raf2);
        });
        langRafsRef.current.push(raf1);
      }, 175);

      langTimersRef.current = [swapTimer];
    },
    [clearLangTimers, language]
  );

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(parseHashToPage(window.location.hash));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = language === 'ar' ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem('neravem_lang', language);
    } catch {
      // Ignore storage write errors
    }
  }, [language]);

  useEffect(() => {
    if (!content) return;
    const meta = content.seo[currentPage];
    document.title = meta.title;

    const updateMeta = (selector: string, value: string) => {
      const element = document.querySelector(selector);
      if (element) {
        element.setAttribute('content', value);
      }
    };

    updateMeta('meta[name="description"]', meta.description);
    updateMeta('meta[property="og:title"]', meta.title);
    updateMeta('meta[property="og:description"]', meta.description);
    updateMeta('meta[name="twitter:title"]', meta.title);
    updateMeta('meta[name="twitter:description"]', meta.description);
  }, [content, currentPage]);

  const handleOpenAuth = useCallback(() => {
    setAuthModalMounted(true);
    setAuthModalOpen(true);
    ensureAuthSubscription();
  }, [ensureAuthSubscription]);

  const handleNavigate = useCallback((page: PageId, sectionId?: string) => {
    setCurrentPage(page);
    const targetHash = `#${page}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }

    if (sectionId) {
      window.requestAnimationFrame(() => {
        window.setTimeout(() => {
          const targetElement = document.getElementById(sectionId);
          if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'auto' });
          }
        }, 60);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const handleStartFocusedProject = (
    projectType?: string,
    domainFocus?: string,
    summary?: string
  ) => {
    setPrefillContact({ projectType, domainFocus, summary });
    handleNavigate('contact');
  };

  if (!content) {
    return (
      <div className="min-h-screen bg-[#050810] text-[#FFFFFF]" aria-busy="true" />
    );
  }

  return (
    <div
      className="nv-lang-root relative flex min-h-screen flex-col overflow-x-clip bg-[#050810] text-[#FFFFFF]"
      data-lang-phase={langPhase}
      data-lang-dir={langDir}
    >
      <CursorAmbientGlow />

      {langPhase !== 'idle' && (
        <div
          key={`lang-veil-${visualLanguage}`}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[65] overflow-hidden"
        >
          <div className="nv-lang-beam" data-lang-dir={langDir} />
        </div>
      )}

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FFFFFF]"
      >
        {content.nav.skipToContent}
      </a>

      <Header
        currentPage={currentPage}
        language={language}
        visualLanguage={visualLanguage}
        isSwitchingLanguage={langPhase !== 'idle'}
        content={content}
        user={user}
        onNavigate={handleNavigate}
        onSetLanguage={handleSetLanguage}
        onOpenAuth={handleOpenAuth}
      />

      <main
        id="main-content"
        tabIndex={-1}
        className={`flex-1 focus:outline-none ${currentPage === 'home' ? '' : 'pt-20 sm:pt-24'}`}
      >
        <Suspense
          fallback={
            <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
              <div className="h-6 w-48 rounded-lg bg-[#0F1626]" />
            </div>
          }
        >
          <div key={currentPage} className="nv-page-enter">
            {currentPage === 'home' && (
              <HomePage
                content={content}
                language={language}
                visualLanguage={visualLanguage}
                onNavigate={handleNavigate}
                onInspectIcon={setActiveIconDetail}
                onStartFocusedProject={handleStartFocusedProject}
              />
            )}
            {currentPage !== 'home' && (
              <div data-lang-morph="page">
                {currentPage === 'about' && (
                  <AboutPage content={content} onNavigate={handleNavigate} />
                )}
                {currentPage === 'software' && (
                  <SoftwarePage
                    content={content}
                    language={language}
                    onNavigate={handleNavigate}
                    onInspectIcon={setActiveIconDetail}
                  />
                )}
                {currentPage === 'security' && (
                  <SecurityPage content={content} onNavigate={handleNavigate} />
                )}
                {currentPage === 'neri' && (
                  <NeriAiPage content={content} onNavigate={handleNavigate} />
                )}
                {currentPage === 'work' && (
                  <WorkPage content={content} language={language} onNavigate={handleNavigate} />
                )}
                {currentPage === 'contact' && (
                  <ContactPage
                    content={content}
                    language={language}
                    user={user}
                    prefillProjectType={prefillContact.projectType}
                    prefillDomainFocus={prefillContact.domainFocus}
                    prefillSummary={prefillContact.summary}
                    onOpenAuth={handleOpenAuth}
                    onUserAuthenticated={(signedInUser) => {
                      setUser(signedInUser);
                      setAuthReady(true);
                      ensureAuthSubscription();
                    }}
                  />
                )}
              </div>
            )}
          </div>
        </Suspense>
      </main>

      <Footer
        language={language}
        visualLanguage={visualLanguage}
        isSwitchingLanguage={langPhase !== 'idle'}
        content={content}
        onNavigate={handleNavigate}
        onSetLanguage={handleSetLanguage}
      />

      {authModalMounted && (
        <Suspense fallback={null}>
          <AuthPortalModal
            isOpen={authModalOpen}
            language={language}
            user={user}
            authReady={authReady}
            onClose={() => setAuthModalOpen(false)}
            onNewInquiry={() => handleNavigate('contact')}
          />
        </Suspense>
      )}

      <IconDetailModal
        detail={activeIconDetail}
        language={language}
        onClose={() => setActiveIconDetail(null)}
        onStartProject={handleStartFocusedProject}
      />
    </div>
  );
}
