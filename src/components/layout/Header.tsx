import { useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import { Globe, Menu, UserCheck, UserCircle2, X } from 'lucide-react';
import { Language, PageId } from '../../types';
import { SiteContent } from '../../i18n/content';
import { BrandLogo } from '../ui/BrandLogo';

interface HeaderProps {
  currentPage: PageId;
  language: Language;
  visualLanguage?: Language;
  isSwitchingLanguage?: boolean;
  content: SiteContent;
  user: User | null;
  onNavigate: (page: PageId, sectionId?: string) => void;
  onSetLanguage: (lang: Language) => void;
  onOpenAuth: () => void;
}

export function Header({
  currentPage,
  language,
  visualLanguage = language,
  isSwitchingLanguage = false,
  content,
  user,
  onNavigate,
  onSetLanguage,
  onOpenAuth,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleRoute = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  const primaryLinks: { page: PageId; label: string }[] = [
    { page: 'software', label: content.nav.software },
    { page: 'work', label: content.nav.work },
    { page: 'about', label: content.nav.about },
    { page: 'security', label: content.nav.security },
    { page: 'neri', label: content.nav.neri },
  ];

  const mobileLinks: { page: PageId; label: string }[] = [
    { page: 'home', label: content.nav.home },
    ...primaryLinks,
    { page: 'contact', label: content.nav.contact },
  ];

  const signInLabel = user
    ? (user.displayName?.split(' ')[0] || (language === 'ar' ? 'حسابي' : 'Workspace'))
    : language === 'ar'
      ? 'تسجيل الدخول'
      : 'Sign In';

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-2 sm:px-6">
      <div
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 bg-transparent px-3 transition-all duration-200 sm:h-[74px] sm:px-5"
      >
        {/* Brand Wordmark */}
        <a
          href="#home"
          data-lang-morph="header-brand"
          onClick={(e) => {
            e.preventDefault();
            handleRoute('home');
          }}
          aria-label={content.brand.name}
          className="shrink-0 whitespace-nowrap transition-transform duration-150 hover:scale-[1.02]"
        >
          <BrandLogo variant="horizontal" surface="dark" size="sm" isArabic={language === 'ar'} />
        </a>

        {/* Inline Text Navigation */}
        <nav
          aria-label={content.nav.primaryNavAria}
          data-lang-morph="header-nav"
          className="hidden lg:flex items-center justify-center gap-5 xl:gap-7"
        >
          {primaryLinks.map((item) => {
            const isActive = currentPage === item.page;
            return (
              <a
                key={item.page}
                href={`#${item.page}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleRoute(item.page);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[var(--accent)]'
                    : 'text-[#FFFFFF]/88 hover:text-[var(--accent)]'
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[var(--accent)] to-[#F97316] transition-transform duration-200 origin-center ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right Controls: Animated Language Segmented Switch + Client Account + Contact CTA */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <div
            dir="ltr"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#090E1A]/80 p-1 text-xs backdrop-blur-md"
            role="group"
            aria-label={content.nav.switchLanguageAria}
          >
            <Globe
              className={`ms-1.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)] transition-transform duration-500 ease-out ${
                visualLanguage === 'ar' ? 'rotate-180' : 'rotate-0'
              }`}
              aria-hidden="true"
            />
            <div className="relative grid grid-cols-2 items-center">
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-y-0 left-0 w-1/2 rounded-full bg-white/[0.12] transition-transform duration-300 ease-out ${
                  visualLanguage === 'ar' ? 'translate-x-full' : 'translate-x-0'
                }`}
              >
                <span className="absolute inset-x-2 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-[var(--accent)] to-[#F97316]" />
              </span>
              <button
                type="button"
                disabled={isSwitchingLanguage}
                onClick={() => onSetLanguage('en')}
                aria-pressed={visualLanguage === 'en'}
                className={`relative z-10 min-w-[34px] rounded-full px-2 py-1 text-center transition-colors duration-200 whitespace-nowrap ${
                  visualLanguage === 'en'
                    ? 'font-bold text-[#FFFFFF]'
                    : 'font-medium text-[#94A3B8] hover:text-[#FFFFFF]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                disabled={isSwitchingLanguage}
                onClick={() => onSetLanguage('ar')}
                aria-pressed={visualLanguage === 'ar'}
                lang="ar"
                className={`relative z-10 min-w-[34px] rounded-full px-2 py-1 text-center transition-colors duration-200 whitespace-nowrap ${
                  visualLanguage === 'ar'
                    ? 'font-bold text-[#FFFFFF]'
                    : 'font-medium text-[#94A3B8] hover:text-[#FFFFFF]'
                }`}
              >
                AR
              </button>
            </div>
          </div>

          <button
            type="button"
            data-lang-morph="header-auth"
            onClick={onOpenAuth}
            className="hidden sm:inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[#FFFFFF]/90 transition-colors hover:bg-white/[0.08] hover:text-[var(--accent)] whitespace-nowrap shrink-0"
          >
            {user ? (
              <UserCheck className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
            ) : (
              <UserCircle2 className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            )}
            <span>{signInLabel}</span>
          </button>

          <button
            type="button"
            data-lang-morph="header-contact"
            onClick={() => handleRoute('contact')}
            className="hidden sm:inline-flex min-h-[38px] items-center justify-center rounded-full border border-white/65 bg-transparent px-4 py-1.5 text-xs font-semibold text-[#FFFFFF] transition-all duration-200 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#FFFFFF] active:scale-[0.97] whitespace-nowrap shrink-0"
          >
            {content.nav.contact}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? content.nav.closeMenuAria : content.nav.openMenuAria}
            className="inline-flex lg:hidden min-h-[42px] min-w-[42px] items-center justify-center rounded-full text-[#FFFFFF] transition-colors hover:text-[var(--accent)]"
          >
            {mobileOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile / Android Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label={content.nav.mobileNavAria}
          className="nv-page-enter mx-auto mt-2 max-w-6xl rounded-[24px] border border-white/12 bg-[#090E1A]/95 p-4 shadow-2xl backdrop-blur-xl lg:hidden"
        >
          <div data-lang-morph="header-mobile" className="flex flex-col space-y-1">
            {mobileLinks.map((item) => {
              const active = currentPage === item.page;
              return (
                <a
                  key={item.page}
                  href={`#${item.page}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleRoute(item.page);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`flex min-h-[48px] items-center rounded-xl px-4 text-base font-medium transition-colors ${
                    active
                      ? 'bg-[var(--accent)]/15 text-[var(--accent)]'
                      : 'text-[#CBD5E1] hover:bg-white/[0.04] hover:text-[#FFFFFF]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="flex flex-col gap-2.5 pt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuth();
                }}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:border-[var(--accent)]"
              >
                {user ? (
                  <UserCheck className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                ) : (
                  <UserCircle2 className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                )}
                <span>{signInLabel}</span>
              </button>
              <button
                type="button"
                onClick={() => handleRoute('contact')}
                className="nv-btn-primary flex min-h-[48px] w-full items-center justify-center rounded-full px-6 py-3 text-sm font-semibold"
              >
                {content.nav.startProject}
              </button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
