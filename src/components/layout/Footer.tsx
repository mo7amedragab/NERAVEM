import { Globe, Mail, Phone } from 'lucide-react';
import { Language, PageId } from '../../types';
import { SiteContent } from '../../i18n/content';
import { CONTACT_EMAIL, CONTACT_PHONE } from '../../config/contact';
import { BrandLogo } from '../ui/BrandLogo';

interface FooterProps {
  language: Language;
  visualLanguage?: Language;
  isSwitchingLanguage?: boolean;
  content: SiteContent;
  onNavigate: (page: PageId, sectionId?: string) => void;
  onSetLanguage: (lang: Language) => void;
}

export function Footer({
  language,
  visualLanguage = language,
  isSwitchingLanguage = false,
  content,
  onNavigate,
  onSetLanguage,
}: FooterProps) {
  const handleRoute = (
    event: React.MouseEvent<HTMLAnchorElement>,
    page: PageId,
    sectionId?: string
  ) => {
    event.preventDefault();
    onNavigate(page, sectionId);
  };

  return (
    <footer className="border-t border-[var(--nv-border-subtle)] bg-[#050810]">
      {/* Upper Footer */}
      <div data-lang-morph="footer-upper" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="space-y-5 md:col-span-5">
            <BrandLogo variant="horizontal" surface="dark" size="md" isArabic={language === 'ar'} />
            <p className="max-w-sm text-sm leading-relaxed text-[#94A3B8]">
              {content.footer.description}
            </p>
            <p className="text-xs font-medium text-[#60A5FA]">{content.footer.honestyFootNote}</p>
          </div>

          <div className="space-y-4 md:col-span-2">
            <h3 className="font-mono-tech text-xs text-[#94A3B8]">
              {content.footer.companyHeading}
            </h3>
            <ul className="space-y-3 text-sm text-[#CBD5E1]">
              <li>
                <a
                  href="#home"
                  onClick={(e) => handleRoute(e, 'home')}
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  {content.nav.home}
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleRoute(e, 'about')}
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  {content.nav.about}
                </a>
              </li>
              <li>
                <a
                  href="#work"
                  onClick={(e) => handleRoute(e, 'work')}
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  {content.nav.work}
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => handleRoute(e, 'contact')}
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  {content.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4 md:col-span-2">
            <h3 className="font-mono-tech text-xs text-[#94A3B8]">
              {content.footer.divisionsHeading}
            </h3>
            <ul className="space-y-3 text-sm text-[#CBD5E1]">
              <li>
                <a
                  href="#software"
                  onClick={(e) => handleRoute(e, 'software')}
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  {content.nav.software}
                </a>
              </li>
              <li>
                <a
                  href="#security"
                  onClick={(e) => handleRoute(e, 'security')}
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  {content.nav.security}
                </a>
              </li>
              <li>
                <a
                  href="#neri"
                  onClick={(e) => handleRoute(e, 'neri')}
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  {content.nav.neri}
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4 md:col-span-3">
            <h3 className="font-mono-tech text-xs text-[#94A3B8]">
              {content.footer.inquiryHeading}
            </h3>
            <p className="text-xs leading-relaxed text-[#94A3B8]">
              {content.footer.inquiryNote}
            </p>
            <div className="space-y-2 text-xs text-[#CBD5E1]" dir="ltr">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="flex items-center gap-2 transition-colors hover:text-[#FFFFFF]"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#3B82F6]" aria-hidden="true" />
                <span>{CONTACT_EMAIL}</span>
              </a>
              <a
                href={`tel:${CONTACT_PHONE.replace(/\s+/g, '')}`}
                className="flex items-center gap-2 transition-colors hover:text-[#FFFFFF]"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#F97316]" aria-hidden="true" />
                <span>{CONTACT_PHONE}</span>
              </a>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="nv-btn-primary inline-flex min-h-[40px] items-center rounded-full px-5 py-2 text-xs font-semibold"
              >
                {content.nav.startProject}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('home', 'scope-wizard')}
                className="inline-flex min-h-[40px] items-center rounded-full border border-white/25 px-4 py-2 text-xs font-medium text-[#FFFFFF] transition-colors hover:border-[#3B82F6] hover:text-[#60A5FA]"
              >
                {content.home.secondaryCta}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Language Tier */}
      <div className="border-t border-[var(--nv-border-subtle)] bg-[#090E1A]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-5 text-xs text-[#94A3B8] sm:flex-row sm:px-6 lg:px-8">
          <p data-lang-morph="footer-copy">{content.footer.copyright}</p>
          <div
            dir="ltr"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#050810]/90 p-1"
            role="group"
            aria-label={content.nav.switchLanguageAria}
          >
            <Globe
              className={`ms-1.5 h-3.5 w-3.5 text-[var(--accent)] transition-transform duration-500 ease-out ${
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
              />
              <button
                type="button"
                disabled={isSwitchingLanguage}
                onClick={() => onSetLanguage('en')}
                aria-pressed={visualLanguage === 'en'}
                className={`relative z-10 min-w-[34px] rounded-full px-2 py-1 text-center transition-colors ${
                  visualLanguage === 'en' ? 'font-bold text-[#FFFFFF]' : 'hover:text-[#FFFFFF]'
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
                className={`relative z-10 min-w-[34px] rounded-full px-2 py-1 text-center transition-colors ${
                  visualLanguage === 'ar' ? 'font-bold text-[#FFFFFF]' : 'hover:text-[#FFFFFF]'
                }`}
              >
                AR
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
