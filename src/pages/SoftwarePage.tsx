import {
  AppWindow,
  ArrowRight,
  Briefcase,
  Code2,
  Compass,
  Gauge,
  Globe,
  GraduationCap,
  Landmark,
  Layers,
  PenTool,
  ShieldCheck,
  ShoppingBag,
  Wrench,
} from 'lucide-react';
import { PageId } from '../types';
import { CapabilityIconKey, SiteContent } from '../i18n/content';
import { MISSING_OWNER_ASSETS } from '../data/assets';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import { ServicesReferencePlaceholder } from '../components/ui/ServicesReferencePlaceholder';

interface SoftwarePageProps {
  content: SiteContent;
  language: 'en' | 'ar';
  onNavigate: (page: PageId, sectionId?: string) => void;
  onInspectIcon?: (detail: import('../types').DedicatedIconDetail) => void;
}

const CAPABILITY_ICONS: Record<CapabilityIconKey, typeof Globe> = {
  compass: Compass,
  globe: Globe,
  appWindow: AppWindow,
  code2: Code2,
  penTool: PenTool,
  gauge: Gauge,
  wrench: Wrench,
  shieldCheck: ShieldCheck,
  briefcase: Briefcase,
  landmark: Landmark,
  shoppingBag: ShoppingBag,
  graduationCap: GraduationCap,
  layers: Layers,
};

export function SoftwarePage({ content, language, onNavigate, onInspectIcon }: SoftwarePageProps) {
  const { software } = content;

  return (
    <div>
      {/* Header Section */}
      <section className="border-b border-[var(--nv-border-subtle)] bg-[#050810]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="space-y-5 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 font-mono-tech text-xs">
                <span className="text-[#60A5FA]">{software.kicker}</span>
                <span className="text-[#94A3B8]" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#FFFFFF]">{software.status}</span>
              </div>
              <h1 className="headline-balance text-[clamp(2.25rem,3.8vw,3.5rem)] font-semibold leading-[1.08] tracking-tight text-[#FFFFFF]">
                {software.title}
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
                {software.lead}
              </p>
            </div>
            <div className="lg:col-span-5">
              <p className="rounded-[18px] border border-[var(--nv-border-subtle)] bg-[#090E1A] p-6 text-sm leading-relaxed text-[#CBD5E1]">
                {software.overviewParagraph}
              </p>
            </div>
          </div>

          <div className="mt-12">
            <ServicesReferencePlaceholder
              title={software.assetSlotTitle}
              description={software.assetSlotDescription}
              slotName={MISSING_OWNER_ASSETS.servicesReferenceThree.id}
            />
          </div>
        </div>
      </section>

      {/* Capabilities & Client Value */}
      <section className="border-b border-[var(--nv-border-subtle)] bg-[#090E1A]">
        <div className="mx-auto max-w-6xl px-4 py-18 sm:px-6 sm:py-24 lg:px-8">
          <Reveal>
            <SectionHeader
              kicker={software.kicker}
              title={software.capabilitiesTitle}
              lead={software.capabilitiesLead}
            />
          </Reveal>

          <div className="mt-12 space-y-3">
            {software.capabilities.map((cap, idx) => {
              const Icon = CAPABILITY_ICONS[cap.icon];
              return (
                <Reveal key={cap.index} delayMs={idx * 25}>
                  <button
                    type="button"
                    onClick={() =>
                      onInspectIcon?.({
                        id: `cap-${cap.index}`,
                        kicker: `${software.title} · ${cap.index}`,
                        title: cap.title,
                        subtitle: software.clientValueLabel,
                        description: cap.description,
                        accentHex: cap.accentHex,
                        highlightsLabel:
                          language === 'ar' ? 'نقاط التركيز الهندسية' : 'Engineering Focus',
                        highlights: [
                          cap.description,
                          cap.clientValue,
                          language === 'ar'
                            ? 'بنية TypeScript معيارية متوافقة مع الأجهزة'
                            : 'Modular TypeScript & cross-device parity',
                        ],
                        outcomeLabel: software.clientValueLabel,
                        outcomeText: cap.clientValue,
                        suggestedProjectType:
                          cap.index === '01' ? 'website' : cap.index === '02' ? 'webapp' : 'custom',
                      })
                    }
                    style={{ ['--card-accent' as string]: cap.accentHex }}
                    className="nv-reveal-box-card group grid w-full grid-cols-1 gap-6 p-5 text-start sm:p-8 lg:grid-cols-12 lg:items-start lg:gap-8"
                  >
                    <div className="relative z-10 flex items-start gap-4 lg:col-span-4">
                      <div className="nv-reveal-icon-box shrink-0">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="space-y-1">
                        <span
                          className="font-mono-tech text-xs"
                          style={{ color: cap.accentHex }}
                        >
                          {cap.index}
                        </span>
                        <h3 className="text-lg font-semibold text-[#FFFFFF] sm:text-xl">
                          {cap.title}
                        </h3>
                      </div>
                    </div>

                    <p className="relative z-10 text-sm leading-relaxed text-[#CBD5E1] sm:text-base lg:col-span-4">
                      {cap.description}
                    </p>

                    <div className="relative z-10 space-y-1.5 border-t border-white/10 pt-4 lg:col-span-4 lg:border-t-0 lg:border-s lg:ps-6 lg:pt-0">
                      <p
                        className="font-mono-tech text-xs"
                        style={{ color: cap.accentHex }}
                      >
                        {software.clientValueLabel}
                      </p>
                      <p className="text-sm leading-relaxed text-[#FFFFFF]">
                        {cap.clientValue}
                      </p>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Delivery Process & CTA */}
      <section className="bg-[#050810]">
        <div className="mx-auto max-w-6xl px-4 py-18 sm:px-6 sm:py-24 lg:px-8">
          <Reveal>
            <h2 className="text-2xl font-semibold tracking-tight text-[#FFFFFF] sm:text-3xl">
              {software.processTitle}
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {software.processSteps.map((step, idx) => (
              <Reveal key={step.index} delayMs={idx * 50}>
                <div className="nv-rim-card h-full">
                  <div className="nv-rim-card-inner h-full p-6">
                    <span className="font-mono-tech text-xs text-[#60A5FA]">{step.index}</span>
                    <h3 className="mt-3 text-lg font-semibold text-[#FFFFFF]">{step.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-[20px] border border-[var(--nv-border-accent)] bg-[#090E1A] p-8 sm:p-10 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-2">
                <h2 className="text-2xl font-semibold text-[#FFFFFF]">{software.ctaTitle}</h2>
                <p className="text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                  {software.ctaDescription}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="nv-btn-primary inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold whitespace-nowrap shrink-0"
              >
                <span>{software.ctaButton}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
