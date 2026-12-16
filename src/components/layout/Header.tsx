import { useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import { Menu, UserCheck, UserCircle2, X } from 'lucide-react';
import { Language, PageId } from '../../types';
import { SiteContent } from '../../i18n/content';
import { BrandLogo } from '../ui/BrandLogo';

interface HeaderProps {
  currentPage: PageId;
  language: Language;
  content: SiteContent;
  user: User | null;
  onNavigate: (page: PageId, sectionId?: string) => void;
  onSetLanguage: (lang: Language) => void;
  onOpenAuth: () => void;
}

export function Header({
  currentPage,
  language,
  content,
  user,
  onNavigate,
  onSetLanguage,
  onOpenAuth,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('scroll', handleScroll);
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
        className={`mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-3 transition-all duration-200 sm:h-[74px] sm:px-5 ${
          isScrolled || mobileOpen
            ? 'rounded-[32px] bg-[#050810]/70 shadow-[0_0_1px_1px_rgba(59,130,246,0.18)] backdrop-blur-md'
            : 'bg-transparent'
        }`}
      >
        {/* Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleRoute('home');
          }}
          aria-label={content.brand.name}
          className="shrink-0 whitespace-nowrap transition-transform duration-150 hover:scale-[1.02]"
        >
          <BrandLogo variant="horizontal" surface="dark" size="sm" isArabic={language === 'ar'} />
        </a>

        {/* Tallium-style Transparent Inline Text Navigation */}
        <nav
          aria-label={content.nav.primaryNavAria}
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
                    ? 'text-[#60A5FA]'
                    : 'text-[#FFFFFF]/85 hover:text-[#60A5FA]'
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#3B82F6] to-[#F97316] transition-transform duration-200 origin-center ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right Controls: Language + Client Account Login + Contact CTA */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <div
            className="inline-flex items-center px-1 py-1 text-xs"
            role="group"
            aria-label={content.nav.switchLanguageAria}
          >
            <button
              type="button"
              onClick={() => onSetLanguage('en')}
              aria-pressed={language === 'en'}
              className={`px-1.5 py-1 transition-colors whitespace-nowrap ${
                language === 'en'
                  ? 'font-bold text-[#FFFFFF]'
                  : 'font-medium text-[#94A3B8] hover:text-[#FFFFFF]'
              }`}
            >
              EN
            </button>
            <span className="mx-0.5 h-3.5 w-px bg-white/25" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onSetLanguage('ar')}
              aria-pressed={language === 'ar'}
              lang="ar"
              className={`px-1.5 py-1 transition-colors whitespace-nowrap ${
                language === 'ar'
                  ? 'font-bold text-[#FFFFFF]'
                  : 'font-medium text-[#94A3B8] hover:text-[#FFFFFF]'
              }`}
            >
              AR
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenAuth}
            className="hidden sm:inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[#FFFFFF]/90 transition-colors hover:bg-white/[0.08] hover:text-[#60A5FA] whitespace-nowrap shrink-0"
          >
            {user ? (
              <UserCheck className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
            ) : (
              <UserCircle2 className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
            )}
            <span>{signInLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => handleRoute('contact')}
            className="hidden sm:inline-flex min-h-[38px] items-center justify-center rounded-full border border-white/75 bg-transparent px-4 py-1.5 text-xs font-semibold text-[#FFFFFF] transition-all duration-200 hover:border-[#3B82F6] hover:bg-[#3B82F6] hover:text-[#FFFFFF] active:scale-[0.97] whitespace-nowrap shrink-0"
          >
            {content.nav.contact}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? content.nav.closeMenuAria : content.nav.openMenuAria}
            className="inline-flex lg:hidden min-h-[42px] min-w-[42px] items-center justify-center rounded-full text-[#FFFFFF] transition-colors hover:text-[#60A5FA]"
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
          className="nv-page-enter mx-auto mt-2 max-w-6xl rounded-[24px] border border-white/12 bg-[#050810]/95 p-4 shadow-2xl backdrop-blur-xl lg:hidden"
        >
          <div className="flex flex-col space-y-1">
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
                      ? 'bg-[#3B82F6]/15 text-[#60A5FA]'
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
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:border-[#3B82F6]"
              >
                {user ? (
                  <UserCheck className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                ) : (
                  <UserCircle2 className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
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
