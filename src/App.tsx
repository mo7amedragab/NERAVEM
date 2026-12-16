import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import { DedicatedIconDetail, Language, PageId } from './types';
import { CONTENT } from './i18n/content';
import { subscribeToAuth } from './lib/firebase';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { AuthPortalModal } from './components/ui/AuthPortalModal';
import { CursorAmbientGlow } from './components/ui/CursorAmbientGlow';
import { IconDetailModal } from './components/ui/IconDetailModal';
import { HomePage } from './pages/HomePage';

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
  const [currentPage, setCurrentPage] = useState<PageId>(() =>
    parseHashToPage(window.location.hash)
  );
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [activeIconDetail, setActiveIconDetail] = useState<DedicatedIconDetail | null>(null);
  const [prefillContact, setPrefillContact] = useState<{
    projectType?: string;
    domainFocus?: string;
    summary?: string;
  }>({});

  const content = CONTENT[language];

  useEffect(() => {
    const unsubscribe = subscribeToAuth((nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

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

  return (
    <div className="relative flex min-h-screen flex-col bg-[#050810] text-[#FFFFFF]">
      <CursorAmbientGlow />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#3B82F6] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FFFFFF]"
      >
        {content.nav.skipToContent}
      </a>

      <Header
        currentPage={currentPage}
        language={language}
        content={content}
        user={user}
        onNavigate={handleNavigate}
        onSetLanguage={setLanguage}
        onOpenAuth={() => setAuthModalOpen(true)}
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
                onNavigate={handleNavigate}
                onInspectIcon={setActiveIconDetail}
                onStartFocusedProject={handleStartFocusedProject}
              />
            )}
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
                onOpenAuth={() => setAuthModalOpen(true)}
              />
            )}
          </div>
        </Suspense>
      </main>

      <Footer
        language={language}
        content={content}
        onNavigate={handleNavigate}
        onSetLanguage={setLanguage}
      />

      <AuthPortalModal
        isOpen={authModalOpen}
        language={language}
        user={user}
        authReady={authReady}
        onClose={() => setAuthModalOpen(false)}
        onNewInquiry={() => handleNavigate('contact')}
      />

      <IconDetailModal
        detail={activeIconDetail}
        language={language}
        onClose={() => setActiveIconDetail(null)}
        onStartProject={handleStartFocusedProject}
      />
    </div>
  );
}
