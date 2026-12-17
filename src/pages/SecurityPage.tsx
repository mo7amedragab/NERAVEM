import { ArrowRight, ShieldCheck } from 'lucide-react';
import { PageId } from '../types';
import { SiteContent } from '../i18n/content';
import { BRAND_IMAGES } from '../data/assets';
import { EditorialImage } from '../components/ui/EditorialImage';
import { Reveal } from '../components/ui/Reveal';

interface SecurityPageProps {
  content: SiteContent;
  onNavigate: (page: PageId, sectionId?: string) => void;
}

export function SecurityPage({ content, onNavigate }: SecurityPageProps) {
  const { security } = content;

  const scopeColors = ['#10B981', '#3B82F6', '#06B6D4'];

  return (
    <div>
      {/* Header Section */}
      <section className="border-b border-[var(--nv-border-subtle)] bg-[#050810]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2 font-mono-tech text-xs">
                <span className="text-[#94A3B8]">{security.kicker}</span>
                <span className="text-[#94A3B8]" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#10B981]">{security.status}</span>
              </div>
              <h1 className="headline-balance text-[clamp(2.25rem,3.8vw,3.5rem)] font-semibold leading-[1.08] tracking-tight text-[#FFFFFF]">
                {security.title}
              </h1>
              <p className="text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
                {security.lead}
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[20px] border border-[var(--nv-border-subtle)]">
                <EditorialImage
                  src={BRAND_IMAGES.securityVault}
                  alt={security.vaultImageAlt}
                  aspectClass="aspect-[4/3]"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Role of Security & Honest Scope */}
      <section className="border-b border-[var(--nv-border-subtle)] bg-[#090E1A]">
        <div className="mx-auto max-w-6xl px-4 py-18 sm:px-6 sm:py-24 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <h2 className="text-2xl font-semibold tracking-tight text-[#FFFFFF]">
                  {security.overviewTitle}
                </h2>
              </div>
              <div className="space-y-5 lg:col-span-7">
                {security.overviewParagraphs.map((paragraph, index) => (
                  <p key={index} className="text-base leading-relaxed text-[#CBD5E1]">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="mt-14">
            <h2 className="text-xl font-semibold text-[#FFFFFF] sm:text-2xl">
              {security.scopeTitle}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {security.scopeBoundaries.map((item, idx) => {
                const color = scopeColors[idx % scopeColors.length];
                return (
                  <Reveal key={item.index} delayMs={idx * 60}>
                    <div
                      style={{ '--card-accent': color } as React.CSSProperties}
                      className="nv-rim-card h-full"
                    >
                      <article className="nv-rim-card-inner h-full p-6">
                        <span className="font-mono-tech text-xs" style={{ color }}>
                          {item.index}
                        </span>
                        <h3 className="mt-3 text-lg font-semibold text-[#FFFFFF]">{item.title}</h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                          {item.explanation}
                        </p>
                      </article>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap & Software Redirect */}
      <section className="bg-[#050810]">
        <div className="mx-auto max-w-6xl px-4 py-18 sm:px-6 sm:py-24 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-5 rounded-[20px] border border-[var(--nv-border-subtle)] bg-[#0F1626] p-8 sm:p-10">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-[#10B981]" aria-hidden="true" />
                <h2 className="text-xl font-semibold text-[#FFFFFF]">{security.roadmapTitle}</h2>
              </div>
              <p className="max-w-3xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                {security.roadmapDescription}
              </p>
            </div>
          </Reveal>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-[var(--nv-border-subtle)] pt-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-2">
              <h2 className="text-xl font-semibold text-[#FFFFFF] sm:text-2xl">
                {security.ctaTitle}
              </h2>
              <p className="text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                {security.ctaDescription}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('software')}
              className="nv-btn-primary inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold whitespace-nowrap shrink-0"
            >
              <span>{security.ctaButton}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
