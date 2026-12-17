import { ArrowRight } from 'lucide-react';
import { PageId } from '../types';
import { SiteContent } from '../i18n/content';
import { BRAND_IMAGES } from '../data/assets';
import { EditorialImage } from '../components/ui/EditorialImage';
import { SectionHeader } from '../components/ui/SectionHeader';
import { NeriArchitectureDiagram } from '../components/ui/NeriArchitectureDiagram';
import { Reveal } from '../components/ui/Reveal';

interface NeriAiPageProps {
  content: SiteContent;
  onNavigate: (page: PageId, sectionId?: string) => void;
}

export function NeriAiPage({ content, onNavigate }: NeriAiPageProps) {
  const { neri } = content;

  const pillarColors = ['#8B5CF6', '#3B82F6', '#06B6D4', '#EC4899'];

  return (
    <div>
      {/* Header Section */}
      <section className="border-b border-[var(--nv-border-subtle)] bg-[#050810]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2 font-mono-tech text-xs">
                <span className="text-[#94A3B8]">{neri.kicker}</span>
                <span className="text-[#94A3B8]" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#8B5CF6]">{neri.status}</span>
              </div>
              <h1 className="headline-balance text-[clamp(2.25rem,3.8vw,3.5rem)] font-semibold leading-[1.08] tracking-tight text-[#FFFFFF]">
                {neri.title}
              </h1>
              <p className="text-xl font-medium text-[#8B5CF6] sm:text-2xl">
                {neri.positioning}
              </p>
              <p className="text-base leading-relaxed text-[#CBD5E1] sm:text-lg">{neri.lead}</p>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[20px] border border-[var(--nv-border-subtle)]">
                <EditorialImage
                  src={BRAND_IMAGES.neriCore}
                  alt={neri.coreImageAlt}
                  aspectClass="aspect-[4/3]"
                  priority
                />
              </div>
            </div>
          </div>

          <div className="mt-10 rounded-[18px] border border-[#8B5CF6]/45 bg-[#0F1626] p-5">
            <p className="text-sm leading-relaxed text-[#FFFFFF]">{neri.clarityNotice}</p>
          </div>
        </div>
      </section>

      {/* Intended Direction */}
      <section className="border-b border-[var(--nv-border-subtle)] bg-[#090E1A]">
        <div className="mx-auto max-w-6xl px-4 py-18 sm:px-6 sm:py-24 lg:px-8">
          <Reveal>
            <SectionHeader
              kicker={neri.status}
              title={neri.directionTitle}
              lead={neri.directionLead}
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
            {neri.pillars.map((pillar, idx) => {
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
                        {pillar.description}
                      </p>
                    </article>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-12">
            <Reveal>
              <NeriArchitectureDiagram
                caption={neri.architectureCaption}
                labels={neri.workflowLabels}
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-[#050810]">
        <div className="mx-auto max-w-6xl px-4 py-18 sm:px-6 sm:py-24 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 rounded-[20px] border border-[var(--nv-border-subtle)] bg-[#0F1626] p-8 sm:p-10 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-2">
                <h2 className="text-xl font-semibold text-[#FFFFFF] sm:text-2xl">
                  {neri.ctaTitle}
                </h2>
                <p className="text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                  {neri.ctaDescription}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="nv-btn-primary inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold whitespace-nowrap shrink-0"
              >
                <span>{neri.ctaButton}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
