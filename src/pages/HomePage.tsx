import { useEffect, useMemo, useState } from 'react';
import {
  AppWindow,
  ArrowDown,
  ArrowRight,
  Bot,
  Briefcase,
  Check,
  ChevronDown,
  Code2,
  Compass,
  Cpu,
  Gauge,
  Globe,
  GraduationCap,
  Landmark,
  Layers,
  Lock,
  PenTool,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Wrench,
  Zap,
} from 'lucide-react';
import { DedicatedIconDetail, Language, PageId } from '../types';
import {
  CapabilityIconKey,
  IndustryItem,
  ProjectContent,
  SiteContent,
  TechExpertiseItem,
} from '../i18n/content';
import { BRAND_IMAGES } from '../data/assets';
import { CapabilitySchematic } from '../components/ui/CapabilitySchematic';
import { EditorialImage } from '../components/ui/EditorialImage';
import { HeroOrbitalVisual } from '../components/ui/HeroOrbitalVisual';
import { ProjectDetailModal } from '../components/ui/ProjectDetailModal';
import { ProjectScopeWizard } from '../components/ui/ProjectScopeWizard';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import { TechnologyGrid } from '../components/ui/TechnologyGrid';

interface HomePageProps {
  content: SiteContent;
  language: Language;
  visualLanguage?: Language;
  onNavigate: (page: PageId, sectionId?: string) => void;
  onInspectIcon: (detail: DedicatedIconDetail) => void;
  onStartFocusedProject: (projectType?: string, domainFocus?: string, summary?: string) => void;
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

const WORK_IMAGES: Record<string, string> = {
  'client-portal': BRAND_IMAGES.workEnterprise,
  'operations-console': BRAND_IMAGES.workOperations,
  'bilingual-commerce': BRAND_IMAGES.workCommerce,
  'booking-saas': BRAND_IMAGES.workPortal,
};

const DOMAIN_BACKGROUNDS: Record<string, string> = {
  '01': BRAND_IMAGES.industryB2bOperations,
  '02': BRAND_IMAGES.industryFinanceAdvisory,
  '03': BRAND_IMAGES.domainCommerce,
  '04': BRAND_IMAGES.domainEducation,
  '05': BRAND_IMAGES.industrySaasPlatforms,
};

const TRACK_BACKGROUNDS: Record<string, string> = {
  '01': BRAND_IMAGES.trackBrandWebsite,
  '02': BRAND_IMAGES.trackClientPortal,
  '03': BRAND_IMAGES.trackDigitalStorefront,
};

const TRACK_ICONS: Record<string, typeof Globe> = {
  '01': Globe,
  '02': AppWindow,
  '03': ShoppingBag,
};

const PILLAR_STYLES: Record<PageId, { icon: typeof Globe; accent: string }> = {
  software: { icon: Code2, accent: '#3B82F6' },
  work: { icon: Layers, accent: '#F97316' },
  security: { icon: ShieldCheck, accent: '#10B981' },
  neri: { icon: Bot, accent: '#8B5CF6' },
  home: { icon: Compass, accent: '#3B82F6' },
  about: { icon: Compass, accent: '#3B82F6' },
  contact: { icon: Compass, accent: '#3B82F6' },
};

const STANDARD_ICONS = [Sparkles, Zap, Cpu, ShieldCheck, Lock];
const STANDARD_COLORS = ['#3B82F6', '#F97316', '#8B5CF6', '#10B981', '#06B6D4'];
const STAGE_COLORS = ['#3B82F6', '#F97316', '#8B5CF6', '#10B981', '#06B6D4', '#EC4899'];
const WORK_COLORS = ['#3B82F6', '#F97316', '#10B981', '#8B5CF6'];

interface HeroPhrase {
  text: string;
  accent: string;
}

function HeroTypedLine({
  phrases,
  onAccentChange,
}: {
  phrases: HeroPhrase[];
  onAccentChange: (accent: string) => void;
}) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [typedCount, setTypedCount] = useState(phrases[0]?.text.length ?? 0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    setPhraseIndex(0);
    setTypedCount(phrases[0]?.text.length ?? 0);
    setIsDeleting(false);
  }, [phrases]);

  const activePhrase = phrases[phraseIndex] ?? phrases[0];

  useEffect(() => {
    if (activePhrase?.accent) {
      onAccentChange(activePhrase.accent);
    }
  }, [activePhrase?.accent, onAccentChange]);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) {
      setPhraseIndex(0);
      setTypedCount(phrases[0]?.text.length ?? 0);
      setIsDeleting(false);
      return;
    }

    const fullText = activePhrase?.text ?? '';
    let timer = 0;

    if (!isDeleting && typedCount < fullText.length) {
      timer = window.setTimeout(() => setTypedCount((c) => c + 1), 36);
    } else if (!isDeleting && typedCount >= fullText.length) {
      timer = window.setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && typedCount > 0) {
      timer = window.setTimeout(() => setTypedCount((c) => c - 1), 20);
    } else {
      timer = window.setTimeout(() => {
        setIsDeleting(false);
        setPhraseIndex((idx) => (idx + 1) % phrases.length);
      }, 150);
    }

    return () => window.clearTimeout(timer);
  }, [activePhrase?.text, phrases, isDeleting, typedCount]);

  const displayedPhrase = (activePhrase?.text ?? '').slice(0, typedCount);

  return (
    <span className="mt-1.5 block min-h-[1.12em]">
      <span className="nv-headline-gradient">{displayedPhrase}</span>
      <span
        className="nv-cursor-blink ms-1 inline-block h-[0.78em] w-[3px] align-baseline rounded-full bg-[var(--accent)]"
        aria-hidden="true"
      />
    </span>
  );
}

export function HomePage({
  content,
  language,
  visualLanguage = language,
  onNavigate,
  onInspectIcon,
  onStartFocusedProject,
}: HomePageProps) {
  const { home, neri, work } = content;
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [activeStandardIdx, setActiveStandardIdx] = useState<number | null>(null);
  const [activeNeriIndex, setActiveNeriIndex] = useState(0);
  const [activeDivisionCard, setActiveDivisionCard] = useState<'security' | 'neri' | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(home.faq.items[0]?.id ?? null);
  const [inspectedProject, setInspectedProject] = useState<ProjectContent | null>(null);

  const activeService = home.whatWeDo.items[activeServiceIdx];
  const ActiveServiceIcon = CAPABILITY_ICONS[activeService.icon];
  const activeStage = home.approachJourney[activeStageIdx];
  const activeStageColor = STAGE_COLORS[activeStageIdx % STAGE_COLORS.length];

  const heroPhrases = useMemo<HeroPhrase[]>(
    () =>
      language === 'ar'
        ? [
            { text: home.heroHeadlineLine2, accent: '#3B82F6' },
            { text: 'نصمم بدقة.', accent: '#F97316' },
            { text: 'أنظمة تصمد.', accent: '#8B5CF6' },
          ]
        : [
            { text: home.heroHeadlineLine2, accent: '#3B82F6' },
            { text: 'Crafted for Speed.', accent: '#F97316' },
            { text: 'Built to Endure.', accent: '#8B5CF6' },
          ],
    [home.heroHeadlineLine2, language]
  );

  const [activeAccent, setActiveAccent] = useState('#3B82F6');

  useEffect(() => {
    document.documentElement.style.setProperty('--accent', activeAccent);
  }, [activeAccent]);

  useEffect(() => {
    return () => {
      document.documentElement.style.setProperty('--accent', '#3B82F6');
    };
  }, []);

  const handleScrollTo = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleScrollDown = () => {
    handleScrollTo('engagement-tracks');
  };

  const openIndustryView = (industry: IndustryItem) => {
    onInspectIcon({
      id: `domain-${industry.index}`,
      kicker: `${home.industries.kicker} · ${industry.index}`,
      title: industry.title,
      subtitle: industry.ctaLabel,
      description: industry.description,
      accentHex: industry.accentHex,
      highlightsLabel: language === 'ar' ? 'العناصر المعمارية المقترحة' : 'Recommended Architecture Focus',
      highlights: [
        industry.focusOutcome,
        language === 'ar' ? 'تكافؤ أصيل بين العربية RTL والإنجليزية LTR' : 'Native Arabic RTL & English LTR parity',
        language === 'ar' ? 'أمان مدمج وتحقق منظم من المدخلات' : 'Validated inputs & security-minded data boundaries',
      ],
      outcomeLabel: language === 'ar' ? 'النتيجة التشغيلية' : 'Operational Impact',
      outcomeText: industry.focusOutcome,
      backgroundImage: DOMAIN_BACKGROUNDS[industry.index],
      suggestedProjectType: 'webapp',
      suggestedDomain: industry.title,
    });
  };

  const openTechView = (tech: TechExpertiseItem) => {
    onInspectIcon({
      id: `tech-${tech.id}`,
      kicker: `${home.techExpertise.kicker} · ${tech.categoryLabel}`,
      title: tech.name,
      subtitle: tech.scopeNote,
      description: tech.role,
      accentHex: tech.accentHex,
      highlightsLabel: language === 'ar' ? 'تطبيقات نيرافيم التقنية' : 'How NERAVEM Applies This Stack',
      highlights: [
        tech.role,
        tech.scopeNote,
        language === 'ar' ? 'بنية معيارية قابلة للاختبار والتوسع' : 'Modular, tested & scalable engineering discipline',
      ],
      outcomeLabel: language === 'ar' ? 'الجاهزية الهندسية' : 'Engineering Standard',
      outcomeText:
        language === 'ar'
          ? 'تُستخدم هذه التقنية ضمن بيئة تطوير منضبطة لتحقيق أقصى سرعة واستقرار.'
          : 'Applied inside disciplined TypeScript and clean-architecture builds for lasting speed.',
      suggestedProjectType: 'custom',
      suggestedDomain: tech.name,
    });
  };

  const openServiceView = () => {
    onInspectIcon({
      id: `service-${activeService.index}`,
      kicker: `${home.whatWeDo.kicker} · ${activeService.index}`,
      title: activeService.title,
      subtitle: home.whatWeDo.exploreServiceLabel,
      description: activeService.summary,
      accentHex: activeService.accentHex,
      highlightsLabel: home.whatWeDo.deliverablesLabel,
      highlights: activeService.deliverables,
      outcomeLabel: home.whatWeDo.clientValueLabel,
      outcomeText: activeService.clientValue,
      suggestedProjectType:
        activeService.index === '01' ? 'website' : activeService.index === '02' ? 'webapp' : 'custom',
    });
  };

  const openStandardView = (principleIdx: number) => {
    const principle = home.principles[principleIdx];
    const accentHex = STANDARD_COLORS[principleIdx % STANDARD_COLORS.length];
    onInspectIcon({
      id: `standard-${principle.index}`,
      kicker: `${home.principlesTitle} · ${principle.index}`,
      title: principle.title,
      subtitle: principle.businessImpact,
      description: principle.summary,
      accentHex,
      highlightsLabel: language === 'ar' ? 'ممارسات التنفيذ الفعلية' : 'Concrete Execution Habits',
      highlights: [
        principle.summary,
        principle.businessImpact,
        language === 'ar' ? 'فحص مستمر للأداء وسهولة الوصول' : 'Continuous accessibility & performance checks',
      ],
      outcomeLabel: language === 'ar' ? 'الأثر على أعمالك' : 'Business Value',
      outcomeText: principle.businessImpact,
      suggestedProjectType: 'custom',
    });
  };

  return (
    <div>
      {/* 1. HERO — Obsidian Canvas + Borderless Animated 3D Wireframe Sculpture + Kinetic Headline + Multi-Color Pillar Cards */}
      <section className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden border-b border-[var(--nv-border-subtle)] bg-[#050810]">
        <HeroOrbitalVisual
          accentColor={activeAccent}
          isRtl={visualLanguage === 'ar'}
          alt={home.heroImageAlt}
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-24 pb-4 sm:px-6 sm:pt-28 sm:pb-6 lg:px-8 lg:pt-32 lg:pb-6">
          <div className="max-w-2xl space-y-5 sm:space-y-6">
            <p
              data-lang-morph="hero-kicker"
              data-lang-stagger="1"
              className="font-mono-tech text-xs tracking-widest text-[var(--accent)] transition-colors duration-700"
            >
              {home.heroKicker}
            </p>

            <h1
              data-lang-morph="hero-title"
              data-lang-stagger="2"
              className="headline-balance text-[clamp(2.25rem,4.3vw,3.85rem)] font-semibold leading-[1.06] tracking-tight text-[#FFFFFF]"
            >
              <span className="block">{home.heroHeadlineLine1}</span>
              <HeroTypedLine phrases={heroPhrases} onAccentChange={setActiveAccent} />
            </h1>

            <p
              data-lang-morph="hero-desc"
              data-lang-stagger="3"
              className="max-w-xl text-sm leading-[1.6] text-[#CBD5E1] sm:text-base lg:text-[17px]"
            >
              {home.heroDescription}
            </p>

            <div
              data-lang-morph="hero-ctas"
              data-lang-stagger="4"
              className="flex flex-wrap items-center gap-3 pt-1 sm:gap-3.5"
            >
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="nv-btn-primary inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold sm:min-h-[46px] sm:px-7 whitespace-nowrap shrink-0"
              >
                <span>{home.primaryCta}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleScrollTo('scope-wizard')}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#FFFFFF]/25 bg-[#090E1A]/75 px-6 py-2.5 text-sm font-medium text-[#FFFFFF] transition-all duration-150 hover:border-[var(--accent)] hover:bg-[var(--accent)]/15 sm:min-h-[46px] sm:px-7 whitespace-nowrap shrink-0"
              >
                <Compass className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>{home.secondaryCta}</span>
              </button>
            </div>
          </div>

          <div
            data-lang-morph="hero-scroll"
            data-lang-stagger="4"
            className="mt-8 hidden items-center gap-3 lg:flex"
          >
            <button
              type="button"
              onClick={handleScrollDown}
              aria-label={home.selectedWorkHeading}
              className="group inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.22em] text-[#94A3B8] transition-colors hover:text-[#FFFFFF]"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#FFFFFF]/15 bg-[#FFFFFF]/[0.03] transition-colors group-hover:border-[var(--accent)]">
                <ArrowDown className="nv-scroll-line h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              </span>
              <span>SCROLL</span>
            </button>
          </div>
        </div>

        {/* 4 Pillar Cards — Boxless at rest, Distinct Multi-Color Glass Box + Icon Pops Out on Hover */}
        <div
          data-lang-morph="hero-pillars"
          data-lang-stagger="5"
          className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-4 sm:px-6 sm:pb-5 lg:px-8 lg:pb-6"
        >
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {home.heroPillars.map((pillar) => {
              const styleMeta = PILLAR_STYLES[pillar.id] ?? {
                icon: Code2,
                accent: '#3B82F6',
              };
              const PillarIcon = styleMeta.icon;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => onNavigate(pillar.id)}
                  style={{ '--card-accent': styleMeta.accent } as React.CSSProperties}
                  className="nv-reveal-box-card group flex items-center justify-between gap-3 px-4 py-3 text-start sm:px-4 sm:py-3.5"
                >
                  <div className="relative z-10 flex items-center gap-3.5">
                    <div className="nv-reveal-icon-box !h-10 !w-10 shrink-0">
                      <PillarIcon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span
                          className="font-mono-tech text-[11px] font-medium"
                          style={{ color: styleMeta.accent }}
                        >
                          {pillar.index}
                        </span>
                        {pillar.status && (
                          <span className="font-mono-tech text-[10px] text-[#94A3B8]">
                            · {pillar.status}
                          </span>
                        )}
                      </div>
                      <span className="block text-xs font-semibold text-[#FFFFFF] sm:text-sm">
                        {pillar.label}
                      </span>
                    </div>
                  </div>

                  <ArrowRight
                    className="relative z-10 h-4 w-4 shrink-0 opacity-45 transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                    style={{ color: styleMeta.accent }}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. BRAND INTRODUCTION */}
      <div data-lang-morph="sections">
        <section className="border-b border-[var(--nv-border-subtle)] bg-[#090E1A]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-16">
            <Reveal variant="left" className="space-y-4 lg:col-span-7">
              <p className="font-mono-tech text-xs tracking-wide text-[var(--accent)]">
                {home.introHeading}
              </p>
              <h2 className="headline-balance text-2xl font-semibold leading-[1.15] tracking-tight text-[#FFFFFF] sm:text-4xl lg:text-[2.75rem]">
                {home.introTitle}
              </h2>
            </Reveal>
            <Reveal
              variant="right"
              delayMs={90}
              className="flex flex-col justify-between space-y-6 border-t border-[var(--nv-border-subtle)] pt-6 lg:col-span-5 lg:border-t-0 lg:border-s lg:ps-10 lg:pt-0"
            >
              <div className="space-y-4">
                <p className="text-base font-medium leading-relaxed text-[#FFFFFF] sm:text-lg">
                  {home.introLead}
                </p>
                <p className="text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                  {home.introBody}
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[var(--accent)] transition-colors hover:text-[#FFFFFF]"
                >
                  <span>{home.introLinkLabel}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2B. WAYS TO WORK TOGETHER — Boxless-at-rest Tracks + Pop-out Box & Domain Artwork on Hover */}
      <section
        id="engagement-tracks"
        className="scroll-mt-24 border-b border-[var(--nv-border-subtle)] bg-[#050810]"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <Reveal>
            <SectionHeader
              kicker={home.engagementModels.kicker}
              title={home.engagementModels.title}
              lead={home.engagementModels.lead}
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 lg:grid-cols-3">
            {home.engagementModels.items.map((model, idx) => {
              const trackBg = TRACK_BACKGROUNDS[model.index];
              const TrackIcon = TRACK_ICONS[model.index] ?? Globe;
              const trackColor = model.accentHex;
              return (
                <Reveal key={model.index} delayMs={idx * 60}>
                  <div
                    style={{ '--card-accent': trackColor } as React.CSSProperties}
                    className="nv-reveal-box-card group relative flex h-full flex-col justify-between p-6 sm:p-8"
                  >
                    {trackBg && (
                      <>
                        <img
                          src={trackBg}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 z-[1] h-full w-full object-cover opacity-0 grayscale-[25%] transition-all duration-300 group-hover:scale-105 group-hover:opacity-65 group-hover:grayscale-0"
                        />
                        <div
                          className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-[#050810]/95 via-[#090E1A]/75 to-[#090E1A]/45 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                          aria-hidden="true"
                        />
                      </>
                    )}

                    <div className="relative z-10 space-y-5">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="nv-reveal-icon-box !h-10 !w-10 shrink-0" aria-hidden="true">
                            <TrackIcon className="h-5 w-5" />
                          </div>
                          <span
                            className="font-mono-tech text-xs font-medium"
                            style={{ color: trackColor }}
                          >
                            {model.index}
                          </span>
                        </div>
                        <span className="font-mono-tech text-xs tabular-nums text-[#CBD5E1]">
                          {home.engagementModels.paceLabel}: {model.pace}
                        </span>
                      </div>

                      <div className="space-y-2">
                        <h3 className="text-xl font-semibold text-[#FFFFFF] sm:text-2xl">
                          {model.title}
                        </h3>
                        <p className="text-xs font-medium" style={{ color: trackColor }}>
                          {model.audience}
                        </p>
                      </div>

                      <p className="text-sm leading-relaxed text-[#CBD5E1]">{model.summary}</p>

                      <div className="space-y-2 border-t border-[#FFFFFF]/12 pt-4">
                        <p className="font-mono-tech text-[11px] text-[#94A3B8]">
                          {home.engagementModels.includesLabel}
                        </p>
                        <ul className="space-y-2">
                          {model.includes.map((inc) => (
                            <li
                              key={inc}
                              className="flex items-start gap-2 text-xs text-[#FFFFFF] sm:text-sm"
                            >
                              <Check
                                className="mt-0.5 h-4 w-4 shrink-0"
                                style={{ color: trackColor }}
                                aria-hidden="true"
                              />
                              <span>{inc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="relative z-10 mt-8 pt-2">
                      <button
                        type="button"
                        onClick={() => onStartFocusedProject(model.projectType, model.title)}
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#FFFFFF]/25 bg-[#050810]/85 px-5 py-2.5 text-xs font-semibold text-[#FFFFFF] transition-all duration-150 group-hover:border-white/40 hover:!border-transparent hover:bg-[var(--card-accent)] hover:text-[#FFFFFF]"
                      >
                        <span>{model.ctaLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. SELECTED WORK */}
      <section
        id="selected-work"
        className="scroll-mt-24 border-b border-[var(--nv-border-subtle)] bg-[#0F1626]"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <Reveal>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <SectionHeader
                kicker={home.selectedWorkHeading}
                title={home.selectedWorkTitle}
                lead={home.selectedWorkLead}
              />
              <button
                type="button"
                onClick={() => onNavigate('work')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#FFFFFF]/25 px-5 py-2 text-xs font-semibold text-[#FFFFFF] transition-all hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#FFFFFF] whitespace-nowrap shrink-0 self-start md:self-auto"
              >
                <span>{home.selectedWorkCta}</span>
                <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 lg:grid-cols-12">
            {work.projects.map((project, idx) => {
              const isWide = idx === 0 || idx === 3;
              const workAccent = WORK_COLORS[idx % WORK_COLORS.length];
              return (
                <Reveal
                  key={project.id}
                  delayMs={idx * 70}
                  variant={idx % 2 === 0 ? 'up' : 'scale'}
                  className={isWide ? 'lg:col-span-7' : 'lg:col-span-5'}
                >
                  <div
                    style={{ '--card-accent': workAccent } as React.CSSProperties}
                    className="nv-rim-card h-full"
                  >
                    <article className="nv-rim-card-inner group flex h-full flex-col justify-between overflow-hidden">
                      <div>
                        <EditorialImage
                          src={WORK_IMAGES[project.id]}
                          alt={project.imageAlt}
                          aspectClass="aspect-[16/10]"
                          imgClassName="nv-case-img"
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between p-5 sm:p-8">
                        <div className="space-y-3 sm:space-y-4">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
                            <span className="font-semibold" style={{ color: workAccent }}>
                              {project.statusLabel}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{project.type}</span>
                          </div>
                          <h3 className="text-xl font-semibold tracking-tight text-[#FFFFFF] sm:text-2xl">
                            {project.title}
                          </h3>
                          <p className="text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                            {project.summary}
                          </p>
                        </div>

                        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#FFFFFF]/10 pt-5 sm:mt-8">
                          <span className="font-mono-tech text-xs text-[#94A3B8]">
                            {project.technologies.slice(0, 3).join(' · ')}
                          </span>
                          <button
                            type="button"
                            onClick={() => setInspectedProject(project)}
                            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:text-[var(--card-accent,var(--accent))] whitespace-nowrap shrink-0"
                          >
                            <span>{home.inspectProjectLabel}</span>
                            <ArrowRight
                              className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </div>
                    </article>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. WHAT WE DO — Top-Edge Per-Service Glow Tabs + Dedicated Detail Trigger */}
      <section
        id="what-we-do"
        className="scroll-mt-24 border-b border-[var(--nv-border-subtle)] bg-[#090E1A]"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <Reveal>
            <SectionHeader
              kicker={home.whatWeDo.kicker}
              title={home.whatWeDo.title}
              lead={home.whatWeDo.lead}
            />
          </Reveal>

          <Reveal delayMs={60}>
            <div
              className="mt-8 flex gap-2 overflow-x-auto pb-2 lg:hidden"
              role="tablist"
              aria-label={home.whatWeDo.kicker}
            >
              {home.whatWeDo.items.map((item, idx) => {
                const isActive = idx === activeServiceIdx;
                return (
                  <button
                    key={item.index}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveServiceIdx(idx)}
                    style={
                      isActive
                        ? { backgroundColor: item.accentHex, borderColor: item.accentHex }
                        : undefined
                    }
                    className={`inline-flex min-h-[42px] items-center gap-2 rounded-full border px-4 py-2 text-xs transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'font-semibold text-[#FFFFFF]'
                        : 'border-[#FFFFFF]/15 font-medium text-[#CBD5E1]'
                    }`}
                  >
                    <span className="font-mono-tech">{item.index}</span>
                    <span>{item.title}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-8 lg:mt-14 lg:grid-cols-12 lg:gap-12">
            <div className="hidden lg:col-span-5 lg:flex lg:flex-col">
              {home.whatWeDo.items.map((item, idx) => {
                const isActive = idx === activeServiceIdx;
                return (
                  <button
                    key={item.index}
                    type="button"
                    data-active={isActive}
                    onClick={() => setActiveServiceIdx(idx)}
                    style={{ '--card-accent': item.accentHex } as React.CSSProperties}
                    className={`nv-service-tab group flex w-full items-baseline gap-4 py-5 text-start ${
                      isActive ? 'opacity-100' : 'opacity-45 hover:opacity-95'
                    }`}
                  >
                    <span
                      className="font-mono-tech text-xs transition-colors"
                      style={{ color: isActive ? item.accentHex : '#94A3B8' }}
                    >
                      {item.index}
                    </span>
                    <span className="text-lg font-medium tracking-tight text-[#FFFFFF]">
                      {item.title}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <div
                style={{ '--card-accent': activeService.accentHex } as React.CSSProperties}
                className="nv-rim-card h-full"
              >
                <div className="nv-rim-card-inner nv-icon-pop-card group flex h-full flex-col justify-between p-5 sm:p-8">
                  <div className="nv-icon-pop-bg" aria-hidden="true" />

                  <div className="relative z-10 space-y-6">
                    <div className="flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={openServiceView}
                        className="flex items-center gap-3.5 text-start transition-opacity hover:opacity-90"
                      >
                        <div
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] border transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3"
                          style={{
                            color: activeService.accentHex,
                            borderColor: `color-mix(in srgb, ${activeService.accentHex} 60%, transparent)`,
                            backgroundColor: `color-mix(in srgb, ${activeService.accentHex} 16%, #050810)`,
                            boxShadow: `0 8px 24px -8px color-mix(in srgb, ${activeService.accentHex} 58%, transparent)`,
                          }}
                        >
                          <ActiveServiceIcon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <span
                            className="font-mono-tech text-xs"
                            style={{ color: activeService.accentHex }}
                          >
                            {activeService.index}
                          </span>
                          <h3 className="text-lg font-semibold text-[#FFFFFF] sm:text-2xl">
                            {activeService.title}
                          </h3>
                        </div>
                      </button>
                    </div>

                    <CapabilitySchematic
                      variant={activeService.visualVariant}
                      accentHex={activeService.accentHex}
                    />

                    <p className="text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                      {activeService.summary}
                    </p>

                    <div className="grid grid-cols-1 gap-5 border-t border-[#FFFFFF]/10 pt-5 sm:grid-cols-2">
                      <div className="space-y-2.5">
                        <p className="font-mono-tech text-xs text-[#94A3B8]">
                          {home.whatWeDo.deliverablesLabel}
                        </p>
                        <ul className="space-y-2">
                          {activeService.deliverables.map((deliverable) => (
                            <li
                              key={deliverable}
                              className="flex items-start gap-2 text-sm text-[#FFFFFF]"
                            >
                              <Check
                                className="mt-0.5 h-4 w-4 shrink-0"
                                style={{ color: activeService.accentHex }}
                                aria-hidden="true"
                              />
                              <span>{deliverable}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-2">
                        <p className="font-mono-tech text-xs text-[#94A3B8]">
                          {home.whatWeDo.clientValueLabel}
                        </p>
                        <p className="text-sm leading-relaxed text-[#CBD5E1]">
                          {activeService.clientValue}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10 mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#FFFFFF]/10 pt-5">
                    <button
                      type="button"
                      onClick={() => onNavigate('software')}
                      className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#FFFFFF] transition-colors hover:text-[var(--card-accent,var(--accent))]"
                    >
                      <span>{home.whatWeDo.exploreServiceLabel}</span>
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={openServiceView}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#FFFFFF]/30 px-5 py-2 text-xs font-semibold text-[#FFFFFF] transition-all hover:border-[var(--card-accent,var(--accent))] hover:bg-[var(--card-accent,var(--accent))] hover:text-[#FFFFFF]"
                    >
                      {language === 'ar' ? 'عرض تفاصيل التخصص' : 'Open Blueprint'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </Reveal>
        </div>
      </section>

      {/* 5. TECH EXPERTISE — Dedicated View for Every Technology Icon */}
      <section
        id="tech-expertise"
        className="scroll-mt-24 border-b border-[var(--nv-border-subtle)] bg-[#050810]"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <Reveal>
            <div className="mx-auto mb-10 max-w-3xl space-y-4 text-center sm:mb-12">
              <p className="font-mono-tech text-xs tracking-wide text-[var(--accent)]">
                {home.techExpertise.kicker}
              </p>
              <h2 className="headline-balance text-2xl font-semibold tracking-tight text-[#FFFFFF] sm:text-3xl lg:text-[2.35rem] lg:leading-[1.15]">
                {home.techExpertise.title}
              </h2>
              <p className="text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                {home.techExpertise.lead}
              </p>
            </div>
          </Reveal>

          <Reveal variant="scale" delayMs={80}>
            <TechnologyGrid content={content} onInspectTech={openTechView} />
          </Reveal>
        </div>
      </section>

      {/* 6. INDUSTRIES / DOMAIN FOCUS — Bespoke Sector Background Artwork + Distinct Color Icon Pop-Out */}
      <section
        id="industries"
        className="scroll-mt-24 border-b border-[var(--nv-border-subtle)] bg-[#090E1A]"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <Reveal>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeader
                kicker={home.industries.kicker}
                title={home.industries.title}
                lead={home.industries.lead}
              />
              <p className="max-w-md border-s border-[var(--nv-border-accent)] ps-4 text-xs leading-relaxed text-[#94A3B8]">
                {home.industries.disclaimer}
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:gap-5 md:grid-cols-6">
            {home.industries.items.map((industry, idx) => {
              const Icon = CAPABILITY_ICONS[industry.icon];
              const colSpan = idx < 3 ? 'md:col-span-2' : 'md:col-span-3';
              const bgImg = DOMAIN_BACKGROUNDS[industry.index];
              const sectorAccent = industry.accentHex;
              return (
                <Reveal key={industry.index} delayMs={idx * 30} className={colSpan}>
                  <button
                    type="button"
                    onClick={() => openIndustryView(industry)}
                    style={{ '--card-accent': sectorAccent } as React.CSSProperties}
                    className="nv-expertise-card group block h-full w-full text-start"
                  >
                    <div className="nv-expertise-card-wrap flex h-full flex-col justify-between p-6 sm:p-8">
                      {/* Domain-Matched Bespoke Background Artwork */}
                      {bgImg && (
                        <>
                          <img
                            src={bgImg}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-32 grayscale-[28%] transition-all duration-300 group-hover:scale-105 group-hover:opacity-78 group-hover:grayscale-0"
                          />
                          <div
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050810]/95 via-[#090E1A]/72 to-[#090E1A]/32 transition-all duration-300 group-hover:via-[#090E1A]/58 group-hover:to-[#090E1A]/18"
                            aria-hidden="true"
                          />
                        </>
                      )}

                      <div className="nv-expertise-glow" aria-hidden="true" />

                      <svg
                        viewBox="0 0 120 120"
                        fill="none"
                        className="nv-expertise-corner pointer-events-none absolute -bottom-4 -end-4 h-28 w-28"
                        aria-hidden="true"
                      >
                        <circle
                          cx="90"
                          cy="90"
                          r="68"
                          stroke={sectorAccent}
                          strokeOpacity="0.32"
                          strokeWidth="1"
                        />
                        <circle
                          cx="90"
                          cy="90"
                          r="42"
                          stroke={sectorAccent}
                          strokeOpacity="0.55"
                          strokeWidth="1"
                          strokeDasharray="4 4"
                        />
                      </svg>

                      <div className="relative z-10 space-y-5">
                        <div className="flex items-center justify-between gap-4">
                          <span
                            className="font-mono-tech text-xs"
                            style={{ color: sectorAccent }}
                          >
                            {industry.index}
                          </span>
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: sectorAccent }}
                            aria-hidden="true"
                          />
                        </div>

                        <div className="relative min-h-[44px]">
                          <div className="nv-expertise-icon-box" aria-hidden="true">
                            <Icon className="h-5 w-5" />
                          </div>
                          <h3 className="nv-expertise-title text-lg font-semibold leading-snug text-[#FFFFFF] sm:text-xl">
                            {industry.title}
                          </h3>
                        </div>

                        <p className="text-sm leading-relaxed text-[#CBD5E1] transition-colors group-hover:text-[#FFFFFF]">
                          {industry.description}
                        </p>
                      </div>

                      <div className="relative z-10 mt-6 space-y-3 border-t border-[#FFFFFF]/12 pt-5 sm:mt-8">
                        <p className="text-xs leading-relaxed text-[#CBD5E1]">
                          {industry.focusOutcome}
                        </p>
                        <span
                          className="inline-flex items-center gap-2 text-xs font-semibold transition-colors"
                          style={{ color: sectorAccent }}
                        >
                          <span>{industry.ctaLabel}</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6B. 1-MINUTE INTERACTIVE SCOPE WIZARD FOR NON-TECHNICAL CLIENTS */}
      <section
        id="scope-wizard"
        className="scroll-mt-24 border-b border-[var(--nv-border-subtle)] bg-[#050810]"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <Reveal>
            <SectionHeader
              kicker={home.scopePlanner.kicker}
              title={home.scopePlanner.title}
              lead={home.scopePlanner.lead}
            />
          </Reveal>

          <Reveal variant="scale" delayMs={80} className="mt-10 sm:mt-12">
            <ProjectScopeWizard
              planner={home.scopePlanner}
              language={language}
              onApplyPlan={onStartFocusedProject}
            />
          </Reveal>
        </div>
      </section>

      {/* 7. HOW WE DELIVER — Interactive 6 Stages + Zero-Box-At-Rest Multi-Color Engineering Standards */}
      <section
        id="our-approach"
        className="scroll-mt-24 border-b border-[var(--nv-border-subtle)] bg-[#0F1626]"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <Reveal>
            <SectionHeader
              kicker={home.approachHeading}
              title={home.approachTitle}
              lead={home.approachLead}
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-2.5 sm:mt-12 sm:grid-cols-3 sm:gap-3 lg:grid-cols-6">
            {home.approachJourney.map((stage, idx) => {
              const isSelected = idx === activeStageIdx;
              const stageAccent = STAGE_COLORS[idx % STAGE_COLORS.length];
              return (
                <Reveal key={stage.index} delayMs={idx * 60}>
                  <button
                    type="button"
                    data-active={isSelected}
                    onClick={() => setActiveStageIdx(idx)}
                    aria-pressed={isSelected}
                    style={{ '--card-accent': stageAccent } as React.CSSProperties}
                    className="nv-reveal-box-card flex min-h-[78px] w-full flex-col items-start justify-center gap-1.5 p-4 text-start"
                  >
                    <span
                      className="relative z-10 font-mono-tech text-xs transition-colors"
                      style={{ color: isSelected ? stageAccent : '#94A3B8' }}
                    >
                      {stage.index}
                    </span>
                    <span className="relative z-10 text-sm font-semibold text-[#FFFFFF]">
                      {stage.title}
                    </span>
                  </button>
                </Reveal>
              );
            })}
          </div>

          <Reveal delayMs={60}>
            <div
              className="mt-4 flex flex-col justify-between gap-6 rounded-[20px] border bg-[#090E1A] p-5 sm:p-8 lg:flex-row lg:items-center"
              style={{ borderColor: `color-mix(in srgb, ${activeStageColor} 45%, transparent)` }}
            >
              <div className="max-w-2xl space-y-2">
                <span className="font-mono-tech text-xs" style={{ color: activeStageColor }}>
                  {activeStage.index} · {activeStage.title}
                </span>
                <p className="text-sm leading-relaxed text-[#FFFFFF] sm:text-base">
                  {activeStage.summary}
                </p>
              </div>
              <div className="border-t border-[#FFFFFF]/10 pt-4 lg:border-t-0 lg:border-s lg:ps-8 lg:pt-0">
                <p className="font-mono-tech text-xs text-[#94A3B8]">
                  {home.clientReceivesLabel}
                </p>
                <p className="mt-1.5 text-sm font-semibold" style={{ color: activeStageColor }}>
                  {activeStage.clientReceives}
                </p>
              </div>
            </div>
          </Reveal>

          {/* 5 Engineering Standards — COMPLETELY BOXLESS AT REST; Distinct Multi-Color Box & Icon Pop-Out on Hover */}
          <div className="mt-16 sm:mt-20">
            <Reveal>
              <h3 className="mb-8 font-mono-tech text-xs tracking-wide text-[var(--accent)]">
                {home.principlesTitle}
              </h3>
            </Reveal>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {home.principles.map((principle, idx) => {
                const StandardIcon = STANDARD_ICONS[idx % STANDARD_ICONS.length];
                const standardColor = STANDARD_COLORS[idx % STANDARD_COLORS.length];
                const isActive = activeStandardIdx === idx;
                return (
                  <Reveal key={principle.index} delayMs={idx * 60}>
                    <button
                      type="button"
                      data-active={isActive}
                      onClick={() => openStandardView(idx)}
                      onMouseEnter={() => setActiveStandardIdx(idx)}
                      onMouseLeave={() => setActiveStandardIdx(null)}
                      style={{ '--card-accent': standardColor } as React.CSSProperties}
                      className="nv-reveal-box-card group flex h-full w-full flex-col justify-between p-5 text-start sm:p-6"
                    >
                      <div className="relative z-10 space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="nv-reveal-icon-box">
                            <StandardIcon className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <span
                            className="font-mono-tech text-xs transition-transform duration-200 group-hover:scale-110"
                            style={{ color: standardColor }}
                          >
                            {principle.index}
                          </span>
                        </div>

                        <h4 className="text-base font-semibold text-[#FFFFFF] transition-colors">
                          {principle.title}
                        </h4>
                        <p className="text-xs leading-relaxed text-[#94A3B8] transition-colors group-hover:text-[#CBD5E1]">
                          {principle.summary}
                        </p>
                      </div>

                      <div className="relative z-10 mt-6 flex items-center justify-between gap-2 border-t border-[#FFFFFF]/10 pt-3 transition-colors group-hover:border-[#FFFFFF]/20">
                        <p className="text-xs font-medium text-[#CBD5E1] transition-colors group-hover:text-[#FFFFFF]">
                          {principle.businessImpact}
                        </p>
                        <ArrowRight
                          className="h-3.5 w-3.5 shrink-0 opacity-50 transition-all group-hover:translate-x-0.5 group-hover:opacity-100 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                          style={{ color: standardColor }}
                          aria-hidden="true"
                        />
                      </div>
                    </button>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 8. NERAVEM SECURITY & NERI AI — Hidden-Until-Hover Architectural Boxes with Domain Backgrounds */}
      <section className="border-b border-[var(--nv-border-subtle)] bg-[#090E1A]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
            <Reveal variant="left" delayMs={0}>
              {/* NERAVEM Security Card (Coming Soon) */}
              <div
                data-active={activeDivisionCard === 'security'}
                onMouseEnter={() => setActiveDivisionCard('security')}
                onMouseLeave={() => setActiveDivisionCard(null)}
                style={{ '--card-accent': '#10B981' } as React.CSSProperties}
                className="nv-reveal-box-card group flex min-h-[420px] flex-col justify-between p-6 sm:p-8"
              >
                <img
                  src={BRAND_IMAGES.securityVault}
                  alt={home.securityDivision.imageAlt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-14 grayscale transition-all duration-300 group-hover:scale-105 group-hover:opacity-60 group-hover:grayscale-0"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050810] via-[#090E1A]/82 to-[#090E1A]/55"
                  aria-hidden="true"
                />

                <div className="relative z-10 space-y-5">
                  <div className="flex items-center justify-between gap-4">
                    <div className="nv-reveal-icon-box">
                      <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="flex items-center gap-2 font-mono-tech text-xs">
                      <span className="text-[#94A3B8]">{home.securityDivision.kicker}</span>
                      <span className="text-[#94A3B8]" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-[#10B981]">{home.securityDivision.status}</span>
                    </div>
                  </div>

                  <h2 className="headline-balance text-2xl font-semibold tracking-tight text-[#FFFFFF] sm:text-3xl">
                    {home.securityDivision.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                    {home.securityDivision.description}
                  </p>
                </div>

                <div className="relative z-10 mt-8 border-t border-[#FFFFFF]/12 pt-5">
                  <button
                    type="button"
                    onClick={() => onNavigate('security')}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#FFFFFF]/30 px-6 py-2 text-sm font-medium text-[#FFFFFF] transition-all hover:border-[#10B981] hover:bg-[#10B981] hover:text-[#FFFFFF]"
                  >
                    <span>{home.securityDivision.cta}</span>
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                  </button>
                </div>
              </div>

            </Reveal>
            <Reveal variant="right" delayMs={85}>
              {/* NERI AI Card (Under Development) */}
              <div
                data-active={activeDivisionCard === 'neri'}
                onMouseEnter={() => setActiveDivisionCard('neri')}
                onMouseLeave={() => setActiveDivisionCard(null)}
                style={{ '--card-accent': '#8B5CF6' } as React.CSSProperties}
                className="nv-reveal-box-card group flex min-h-[420px] flex-col justify-between p-6 sm:p-8"
              >
                <img
                  src={BRAND_IMAGES.neriCore}
                  alt={home.neriDivision.imageAlt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-14 grayscale transition-all duration-300 group-hover:scale-105 group-hover:opacity-60 group-hover:grayscale-0"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050810] via-[#090E1A]/82 to-[#090E1A]/55"
                  aria-hidden="true"
                />

                <div className="relative z-10 space-y-5">
                  <div className="flex items-center justify-between gap-4">
                    <div className="nv-reveal-icon-box">
                      <Sparkles className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="flex items-center gap-2 font-mono-tech text-xs">
                      <span className="text-[#94A3B8]">{home.neriDivision.kicker}</span>
                      <span className="text-[#94A3B8]" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-[#8B5CF6]">{home.neriDivision.status}</span>
                    </div>
                  </div>

                  <div>
                    <h2 className="text-2xl font-semibold tracking-tight text-[#FFFFFF] sm:text-3xl">
                      {home.neriDivision.title}
                    </h2>
                    <p className="mt-1 text-base font-medium text-[#8B5CF6]">
                      {home.neriDivision.positioning}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                    {home.neriDivision.description}
                  </p>

                  <div className="space-y-3 pt-1">
                    <div className="flex flex-wrap gap-1.5">
                      {neri.pillars.map((pillar, idx) => {
                        const active = idx === activeNeriIndex;
                        return (
                          <button
                            key={pillar.index}
                            type="button"
                            onClick={() => setActiveNeriIndex(idx)}
                            aria-pressed={active}
                            className={`min-h-[34px] rounded-full border px-3 py-1 text-[11px] transition-colors whitespace-nowrap shrink-0 ${
                              active
                                ? 'border-[#8B5CF6] bg-[#8B5CF6] font-semibold text-[#FFFFFF]'
                                : 'border-[#FFFFFF]/15 bg-[#050810]/60 font-medium text-[#CBD5E1] hover:text-[#FFFFFF]'
                            }`}
                          >
                            {pillar.title}
                          </button>
                        );
                      })}
                    </div>
                    <p className="text-xs leading-relaxed text-[#CBD5E1]">
                      {neri.pillars[activeNeriIndex].description}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 mt-6 border-t border-[#FFFFFF]/12 pt-5">
                  <button
                    type="button"
                    onClick={() => onNavigate('neri')}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#FFFFFF]/30 px-6 py-2 text-sm font-medium text-[#FFFFFF] transition-all hover:border-[#8B5CF6] hover:bg-[#8B5CF6] hover:text-[#FFFFFF]"
                  >
                    <span>{home.neriDivision.cta}</span>
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 8B. FREQUENTLY ASKED QUESTIONS FOR NON-TECHNICAL CLIENTS */}
      <section
        id="faq"
        className="scroll-mt-24 border-b border-[var(--nv-border-subtle)] bg-[#0F1626]"
      >
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <Reveal>
            <SectionHeader
              kicker={home.faq.kicker}
              title={home.faq.title}
              lead={home.faq.lead}
              align="center"
            />
          </Reveal>

          <div className="mt-10 divide-y divide-[var(--nv-border-subtle)] border-y border-[var(--nv-border-subtle)] sm:mt-12">
            {home.faq.items.map((item, idx) => {
              const isOpen = openFaqId === item.id;
              return (
                <Reveal key={item.id} delayMs={idx * 60}>
                  <div className="py-2">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 py-3 text-start transition-colors hover:text-[var(--accent)]"
                    >
                      <span className="text-base font-semibold text-[#FFFFFF] sm:text-lg">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[var(--accent)] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-5 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                        {item.answer}
                      </p>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. CLOSING PROJECT INQUIRY CTA */}
      <section className="relative overflow-hidden bg-[#050810]">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-8 border-t border-[var(--nv-border-accent)] pt-12 lg:flex-row lg:items-end">
              <div className="max-w-2xl space-y-4">
                <p className="font-mono-tech text-xs text-[var(--accent)]">
                  {home.closingCtaKicker}
                </p>
                <h2 className="headline-balance text-2xl font-semibold tracking-tight text-[#FFFFFF] sm:text-4xl lg:text-5xl">
                  {home.closingCtaTitle}
                </h2>
                <p className="text-sm leading-relaxed text-[#CBD5E1] sm:text-lg">
                  {home.closingCtaBody}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="nv-btn-primary inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full px-8 py-3.5 text-sm font-semibold whitespace-nowrap shrink-0"
              >
                <span>{home.closingCtaButton}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>
      </div>

      <ProjectDetailModal
        project={inspectedProject}
        imageUrl={inspectedProject ? WORK_IMAGES[inspectedProject.id] : ''}
        content={content}
        language={language}
        onClose={() => setInspectedProject(null)}
        onStartProject={() =>
          onStartFocusedProject(
            inspectedProject?.category === 'commerce' ? 'website' : 'webapp',
            inspectedProject?.title
          )
        }
      />
    </div>
  );
}
