import { ArrowRight } from 'lucide-react';
import { PageId } from '../types';
import { SiteContent } from '../i18n/content';
import { BRAND_IMAGES } from '../data/assets';
import { EditorialImage } from '../components/ui/EditorialImage';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Reveal } from '../components/ui/Reveal';

interface AboutPageProps {
  content: SiteContent;
  onNavigate: (page: PageId, sectionId?: string) => void;
}

export function AboutPage({ content, onNavigate }: AboutPageProps) {
  const { about } = content;

  const pillarColors = ['#3B82F6', '#F97316', '#8B5CF6', '#10B981'];

  return (
    <div>
      {/* Page Hero */}
      <section className="border-b border-[var(--nv-border-subtle)] bg-[#050810]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="font-mono-tech text-xs tracking-wide text-[var(--accent)]">{about.kicker}</p>
            <h1 className="headline-balance text-[clamp(2.125rem,3.6vw,3.35rem)] font-semibold leading-[1.1] tracking-tight text-[#FFFFFF]">
              {about.title}
            </h1>
            <p className="text-base leading-relaxed text-[#CBD5E1] sm:text-lg">{about.lead}</p>
          </div>

          <div className="mt-10 overflow-hidden rounded-[20px] border border-[var(--nv-border-subtle)]">
            <EditorialImage
              src={BRAND_IMAGES.aboutArchitecture}
              alt={about.studioImageAlt}
              aspectClass="aspect-[16/9]"
              priority
            />
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="border-b border-[var(--nv-border-subtle)] bg-[#090E1A]">
        <div className="mx-auto max-w-6xl px-4 py-18 sm:px-6 sm:py-24 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <h2 className="text-2xl font-semibold tracking-tight text-[#FFFFFF]">
                  {about.whoWeAreTitle}
                </h2>
              </div>
              <div className="space-y-5 lg:col-span-8">
                {about.whoWeAreParagraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-base leading-relaxed text-[#CBD5E1] sm:text-[1.0625rem]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Engineering Philosophy */}
      <section className="border-b border-[var(--nv-border-subtle)] bg-[#050810]">
        <div className="mx-auto max-w-6xl px-4 py-18 sm:px-6 sm:py-24 lg:px-8">
          <Reveal>
            <SectionHeader
              kicker={about.kicker}
              title={about.philosophyTitle}
              lead={about.philosophyLead}
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
            {about.philosophyPillars.map((pillar, idx) => {
              const color = pillarColors[idx % pillarColors.length];
              return (
                <Reveal key={pillar.index} delayMs={idx * 60}>
                  <div
                    style={{ '--card-accent': color } as React.CSSProperties}
                    className="nv-rim-card h-full"
                  >
                    <article className="nv-rim-card-inner h-full p-7 sm:p-8">
                      <span className="font-mono-tech text-xs" style={{ color }}>
                        {pillar.index}
                      </span>
                      <h3 className="mt-3 text-xl font-semibold text-[#FFFFFF]">{pillar.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                        {pillar.detail}
                      </p>
                    </article>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quality & Long-Term Vision */}
      <section className="bg-[#090E1A]">
        <div className="mx-auto max-w-6xl px-4 py-18 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
            <Reveal>
              <div className="h-full space-y-4 rounded-[20px] border border-[var(--nv-border-subtle)] bg-[#0F1626] p-7 sm:p-8">
                <h2 className="text-xl font-semibold text-[#FFFFFF]">{about.qualityTitle}</h2>
                <p className="text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                  {about.qualityBody}
                </p>
              </div>
            </Reveal>
            <Reveal delayMs={60}>
              <div className="h-full space-y-4 rounded-[20px] border border-[var(--nv-border-subtle)] bg-[#0F1626] p-7 sm:p-8">
                <h2 className="text-xl font-semibold text-[#FFFFFF]">{about.visionTitle}</h2>
                <p className="text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                  {about.visionBody}
                </p>
              </div>
            </Reveal>
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-[var(--nv-border-subtle)] pt-10 sm:flex-row sm:items-center">
            <h2 className="text-xl font-semibold text-[#FFFFFF] sm:text-2xl">
              {about.ctaTitle}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="nv-btn-primary inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold whitespace-nowrap shrink-0"
            >
              <span>{about.ctaButton}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
