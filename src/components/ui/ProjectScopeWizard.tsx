import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Compass,
  Copy,
  Layers,
  RotateCcw,
  Users,
} from 'lucide-react';
import { Language } from '../../types';
import { ScopePlannerContent } from '../../i18n/content';

interface ProjectScopeWizardProps {
  planner: ScopePlannerContent;
  language: Language;
  onApplyPlan: (projectType: string, domainFocus: string, summary: string) => void;
}

export function ProjectScopeWizard({
  planner,
  language,
  onApplyPlan,
}: ProjectScopeWizardProps) {
  const [step, setStep] = useState<number>(0);
  const [goalId, setGoalId] = useState<string | null>(null);
  const [audienceId, setAudienceId] = useState<string | null>(null);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [langChoiceId, setLangChoiceId] = useState<string>('bilingual');
  const [readinessId, setReadinessId] = useState<string>('brand-ready');
  const [timelineId, setTimelineId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedGoal =
    planner.goals.find((g) => g.id === goalId) ?? planner.goals[0];
  const selectedAudience =
    planner.audienceOptions.find((a) => a.id === audienceId) ??
    planner.audienceOptions[0];
  const selectedReadiness =
    planner.readinessOptions.find((r) => r.id === readinessId) ??
    planner.readinessOptions[0];
  const selectedLang =
    planner.languageOptions.find((l) => l.id === langChoiceId) ??
    planner.languageOptions[0];
  const selectedTimeline =
    planner.timelineOptions.find((t) => t.id === timelineId) ??
    planner.timelineOptions[0];

  const chosenFeatureTitles = planner.featureOptions
    .filter((f) => selectedFeatures.includes(f.id))
    .map((f) => f.title);

  const toggleFeature = (id: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleRestart = () => {
    setStep(0);
    setGoalId(null);
    setAudienceId(null);
    setSelectedFeatures([]);
    setLangChoiceId('bilingual');
    setReadinessId('brand-ready');
    setTimelineId(null);
    setCopied(false);
  };

  const buildSummaryText = () => {
    const featuresLine =
      chosenFeatureTitles.length > 0
        ? chosenFeatureTitles.join(' · ')
        : language === 'ar'
          ? 'الهيكل القياسي المتكامل'
          : 'Core recommended essentials';

    return language === 'ar'
      ? `ملخص خطة المشروع (مساعد التخطيط السريع):\n• نوع المشروع: ${selectedGoal.title} — (${selectedGoal.recommendedTitle})\n• الفئة المستهدفة: ${selectedAudience.title}\n• المزايا المختارة: ${featuresLine}\n• اللغات المطلوبة: ${selectedLang.title}\n• نقطة البداية: ${selectedReadiness.title}\n• الإطار الزمني: ${selectedTimeline.title} (${selectedGoal.paceBase})\n\nأتطلع لمناقشة الخطوات القادمة وتنفيذ الخطة المناسبة.`
      : `Generated from NERAVEM 1-Minute Project Planner:\n• Project Type: ${selectedGoal.title} — (${selectedGoal.recommendedTitle})\n• Audience & Scale: ${selectedAudience.title}\n• Selected Capabilities: ${featuresLine}\n• Languages: ${selectedLang.title}\n• Starting Stage: ${selectedReadiness.title}\n• Target Timeline: ${selectedTimeline.title} (${selectedGoal.paceBase})\n\nLooking forward to discussing next steps and scoping this build.`;
  };

  const handleContinueToContact = () => {
    onApplyPlan(selectedGoal.projectType, selectedGoal.title, buildSummaryText());
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in restricted browser contexts; ignore cleanly
    }
  };

  const totalSteps = 4;
  const progressPercent = step >= totalSteps ? 100 : ((step + 1) / totalSteps) * 100;
  const currentStepTitle =
    step < totalSteps
      ? planner.stepTitles[step] ?? ''
      : planner.recommendationKicker;

  const optionColors = ['#3B82F6', '#F97316', '#8B5CF6', '#10B981', '#06B6D4', '#EC4899'];

  return (
    <div className="rounded-[24px] border border-[var(--nv-border-accent)] bg-[#090E1A] p-6 shadow-[0_24px_80px_-28px_rgba(59,130,246,0.22)] sm:p-10">
      {/* Progress & Controls Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#FFFFFF]/10 pb-5">
        <div className="flex items-center gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] border border-[var(--nv-border-accent)] bg-[#0F1626] text-[var(--accent)]">
            <Compass className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-mono-tech text-xs text-[var(--accent)]">
                {step < totalSteps
                  ? `${planner.stepLabel} ${step + 1} ${planner.ofLabel} ${totalSteps}`
                  : planner.recommendationKicker}
              </p>
              {step < totalSteps && (
                <>
                  <span className="text-xs text-[#94A3B8]" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-sm font-semibold text-[#FFFFFF]">{currentStepTitle}</span>
                </>
              )}
            </div>
            <div className="mt-2 h-1.5 w-44 overflow-hidden rounded-full bg-[#FFFFFF]/10 sm:w-64">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#F97316] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {step > 0 && step < totalSteps && (
            <button
              type="button"
              onClick={() => setStep((prev) => Math.max(0, prev - 1))}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#FFFFFF]/15 px-4 py-1.5 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#FFFFFF]/40 hover:text-[#FFFFFF]"
            >
              <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
              <span>{planner.backLabel}</span>
            </button>
          )}
          {(step > 0 || goalId) && (
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#FFFFFF]/15 px-4 py-1.5 text-xs font-medium text-[#94A3B8] transition-colors hover:border-[var(--accent)] hover:text-[#FFFFFF]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{planner.restartLabel}</span>
            </button>
          )}
        </div>
      </div>

      {/* Step 1: Comprehensive Project Goal (6 Tracks covering all NERAVEM work) */}
      {step === 0 && (
        <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {planner.goals.map((option, idx) => {
            const color = optionColors[idx % optionColors.length];
            const isSelected = goalId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                data-active={isSelected}
                onClick={() => {
                  setGoalId(option.id);
                  setStep(1);
                }}
                style={{ '--card-accent': color } as React.CSSProperties}
                className="nv-reveal-box-card group flex flex-col justify-between gap-4 p-5 text-start sm:p-6"
              >
                <div className="relative z-10 flex w-full items-center justify-between">
                  <span className="font-mono-tech text-xs" style={{ color }}>
                    0{idx + 1}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 opacity-65 transition-transform group-hover:translate-x-1 group-hover:opacity-100 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                    style={{ color }}
                    aria-hidden="true"
                  />
                </div>
                <div className="relative z-10 space-y-1.5">
                  <h3 className="text-base font-semibold text-[#FFFFFF] sm:text-[1.0625rem]">
                    {option.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#CBD5E1] sm:text-sm">
                    {option.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Step 2: Who is this for? (Personal / SMB / Enterprise) */}
      {step === 1 && (
        <div className="mt-7 space-y-4">
          <p className="flex items-center gap-2 font-mono-tech text-xs text-[#94A3B8]">
            <Users className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>{planner.audienceLabel}</span>
          </p>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {planner.audienceOptions.map((option, idx) => {
              const color = optionColors[idx % optionColors.length];
              const isSelected = audienceId === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  data-active={isSelected}
                  onClick={() => {
                    setAudienceId(option.id);
                    setStep(2);
                  }}
                  style={{ '--card-accent': color } as React.CSSProperties}
                  className="nv-reveal-box-card group flex flex-col justify-between gap-4 p-5 text-start sm:p-6"
                >
                  <div className="relative z-10 flex w-full items-center justify-between">
                    <span className="font-mono-tech text-xs" style={{ color }}>
                      0{idx + 1}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 opacity-65 transition-transform group-hover:translate-x-1 group-hover:opacity-100 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                      style={{ color }}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="relative z-10 space-y-1.5">
                    <h3 className="text-base font-semibold text-[#FFFFFF]">{option.title}</h3>
                    <p className="text-xs leading-relaxed text-[#CBD5E1] sm:text-sm">
                      {option.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 3: Multi-Select Capabilities + Preferred Language */}
      {step === 2 && (
        <div className="mt-7 space-y-7">
          <div className="space-y-3">
            <p className="flex items-center gap-2 font-mono-tech text-xs text-[#94A3B8]">
              <Layers className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              <span>{planner.featuresLabel}</span>
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {planner.featureOptions.map((feat, idx) => {
                const color = optionColors[idx % optionColors.length];
                const isSelected = selectedFeatures.includes(feat.id);
                return (
                  <button
                    key={feat.id}
                    type="button"
                    data-active={isSelected}
                    aria-pressed={isSelected}
                    onClick={() => toggleFeature(feat.id)}
                    style={{ '--card-accent': color } as React.CSSProperties}
                    className="nv-reveal-box-card group flex items-start justify-between gap-3 p-4 text-start sm:p-5"
                  >
                    <div className="relative z-10 space-y-1">
                      <h3 className="text-sm font-semibold text-[#FFFFFF] sm:text-base">
                        {feat.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-[#CBD5E1]">
                        {feat.subtitle}
                      </p>
                    </div>
                    <span
                      className={`relative z-10 mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                        isSelected
                          ? 'border-transparent text-[#FFFFFF]'
                          : 'border-[#FFFFFF]/25 bg-transparent text-transparent'
                      }`}
                      style={isSelected ? { backgroundColor: color } : undefined}
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3 border-t border-[#FFFFFF]/10 pt-6">
            <p className="font-mono-tech text-xs text-[#94A3B8]">
              {planner.languageChoiceLabel}
            </p>
            <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3">
              {planner.languageOptions.map((opt) => {
                const active = langChoiceId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setLangChoiceId(opt.id)}
                    aria-pressed={active}
                    className={`rounded-xl border p-3.5 text-start transition-colors ${
                      active
                        ? 'border-[var(--accent)] bg-[var(--accent)]/15'
                        : 'border-[#FFFFFF]/12 bg-[#050810] hover:border-[#FFFFFF]/30'
                    }`}
                  >
                    <p className="text-sm font-semibold text-[#FFFFFF]">{opt.title}</p>
                    <p className="mt-1 text-xs text-[#94A3B8]">{opt.subtitle}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={() => setStep(3)}
              className="nv-btn-primary inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-8 py-2.5 text-sm font-semibold"
            >
              <span>{planner.nextStepLabel}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Starting Readiness & Target Timeline */}
      {step === 3 && (
        <div className="mt-7 space-y-7">
          <div className="space-y-3">
            <p className="font-mono-tech text-xs text-[#94A3B8]">{planner.readinessLabel}</p>
            <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3">
              {planner.readinessOptions.map((option) => {
                const active = readinessId === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setReadinessId(option.id)}
                    aria-pressed={active}
                    className={`rounded-xl border p-4 text-start transition-colors ${
                      active
                        ? 'border-[var(--accent)] bg-[var(--accent)]/15'
                        : 'border-[#FFFFFF]/12 bg-[#050810] hover:border-[#FFFFFF]/30'
                    }`}
                  >
                    <h3 className="text-sm font-semibold text-[#FFFFFF]">{option.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1]">
                      {option.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3 border-t border-[#FFFFFF]/10 pt-6">
            <p className="font-mono-tech text-xs text-[#94A3B8]">{planner.timelineLabel}</p>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {planner.timelineOptions.map((option, idx) => {
                const color = optionColors[idx % optionColors.length];
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => {
                      setTimelineId(option.id);
                      setStep(4);
                    }}
                    style={{ '--card-accent': color } as React.CSSProperties}
                    className="nv-reveal-box-card group flex flex-col justify-between gap-4 p-5 text-start sm:p-6"
                  >
                    <div className="relative z-10 flex w-full items-center justify-between">
                      <span className="font-mono-tech text-xs" style={{ color }}>
                        0{idx + 1}
                      </span>
                      <ArrowRight
                        className="h-4 w-4 opacity-65 transition-transform group-hover:translate-x-1 group-hover:opacity-100 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                        style={{ color }}
                        aria-hidden="true"
                      />
                    </div>
                    <div className="relative z-10 space-y-1.5">
                      <h3 className="text-base font-semibold text-[#FFFFFF]">{option.title}</h3>
                      <p className="text-xs leading-relaxed text-[#CBD5E1] sm:text-sm">
                        {option.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Step 5: Personalized Roadmap Output */}
      {step >= 4 && (
        <div className="mt-8 space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div className="space-y-1">
                <p className="font-mono-tech text-xs text-[#94A3B8]">
                  {planner.recommendedTrackLabel}
                </p>
                <h3 className="text-2xl font-semibold text-[#FFFFFF]">
                  {selectedGoal.recommendedTitle}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#CBD5E1]">
                <span className="font-medium text-[#FFFFFF]">{selectedAudience.title}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedReadiness.title}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedLang.title}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#10B981]">{selectedTimeline.paceNote}</span>
              </div>

              {chosenFeatureTitles.length > 0 && (
                <div className="space-y-1.5 border-t border-[#FFFFFF]/10 pt-4">
                  <p className="font-mono-tech text-xs text-[#94A3B8]">
                    {planner.selectedFeaturesLabel}
                  </p>
                  <p className="text-sm leading-relaxed text-[#60A5FA]">
                    {chosenFeatureTitles.join(' · ')}
                  </p>
                </div>
              )}

              <div className="space-y-2.5 pt-2">
                <p className="font-mono-tech text-xs text-[#94A3B8]">
                  {planner.includedOutcomesLabel}
                </p>
                <ul className="space-y-2">
                  {selectedGoal.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2.5 text-sm text-[#FFFFFF]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]"
                        aria-hidden="true"
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 rounded-[18px] border border-[#FFFFFF]/10 bg-[#0F1626] p-6 lg:col-span-5">
              <div className="space-y-2">
                <p className="font-mono-tech text-xs text-[#94A3B8]">
                  {planner.estimatedPaceLabel}
                </p>
                <p className="text-2xl font-semibold tabular-nums text-[#F97316]">
                  {selectedGoal.paceBase}
                </p>
                <p className="text-xs leading-relaxed text-[#94A3B8]">
                  {selectedTimeline.subtitle}
                </p>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={handleContinueToContact}
                  className="nv-btn-primary inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
                >
                  <span>{planner.sendPlanCta}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full border border-[#FFFFFF]/15 px-5 py-2 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[var(--accent)] hover:text-[#FFFFFF]"
                >
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copied ? planner.copiedPlanLabel : planner.copyPlanLabel}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
