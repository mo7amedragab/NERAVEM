import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Compass, RotateCcw } from 'lucide-react';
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
  const [readinessId, setReadinessId] = useState<string | null>(null);
  const [langChoiceId, setLangChoiceId] = useState<string | null>(null);
  const [timelineId, setTimelineId] = useState<string | null>(null);

  const selectedGoal =
    planner.goals.find((g) => g.id === goalId) ?? planner.goals[0];
  const selectedReadiness =
    planner.readinessOptions.find((r) => r.id === readinessId) ??
    planner.readinessOptions[0];
  const selectedLang =
    planner.languageOptions.find((l) => l.id === langChoiceId) ??
    planner.languageOptions[0];
  const selectedTimeline =
    planner.timelineOptions.find((t) => t.id === timelineId) ??
    planner.timelineOptions[0];

  const handleRestart = () => {
    setStep(0);
    setGoalId(null);
    setReadinessId(null);
    setLangChoiceId(null);
    setTimelineId(null);
  };

  const handleContinueToContact = () => {
    const generatedSummary =
      language === 'ar'
        ? `ملخص خطة المشروع المقترحة من أداة التخطيط السريع:\n• الهدف الأساسي: ${selectedGoal.title} (${selectedGoal.recommendedTitle})\n• الحالة الحالية: ${selectedReadiness.title}\n• اللغات المطلوبة: ${selectedLang.title}\n• الإطار الزمني المفضل: ${selectedTimeline.title} (${selectedGoal.paceBase})\n\nأتطلع لمناقشة الخطوات التالية وتحديد العرض المناسب لشركتنا.`
        : `Generated from NERAVEM 1-Minute Scope Planner:\n• Primary Goal: ${selectedGoal.title} (${selectedGoal.recommendedTitle})\n• Current Readiness: ${selectedReadiness.title}\n• Language Scope: ${selectedLang.title}\n• Target Timeline: ${selectedTimeline.title} (${selectedGoal.paceBase})\n\nLooking forward to discussing next steps and scoping this build together.`;

    onApplyPlan(selectedGoal.projectType, selectedGoal.title, generatedSummary);
  };

  const totalSteps = 4;
  const progressPercent = step >= totalSteps ? 100 : ((step + 1) / totalSteps) * 100;

  const optionColors = ['#3B82F6', '#F97316', '#8B5CF6', '#10B981'];

  return (
    <div className="rounded-[24px] border border-[var(--nv-border-accent)] bg-[#090E1A] p-6 shadow-[0_24px_80px_-28px_rgba(59,130,246,0.22)] sm:p-10">
      {/* Progress & Controls Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#FFFFFF]/10 pb-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-[12px] border border-[var(--nv-border-accent)] bg-[#0F1626] text-[var(--accent)]">
            <Compass className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="font-mono-tech text-xs text-[var(--accent)]">
              {step < totalSteps
                ? `${planner.stepLabel} ${step + 1} ${planner.ofLabel} ${totalSteps}`
                : planner.recommendationKicker}
            </p>
            <div className="mt-1.5 h-1.5 w-40 overflow-hidden rounded-full bg-[#FFFFFF]/10 sm:w-56">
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

      {/* Step 1: Goal */}
      {step === 0 && (
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {planner.goals.map((option, idx) => {
            const color = optionColors[idx % optionColors.length];
            return (
              <button
                key={option.id}
                type="button"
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
                  <h3 className="text-base font-semibold text-[#FFFFFF] sm:text-lg">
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

      {/* Step 2: Readiness */}
      {step === 1 && (
        <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-3">
          {planner.readinessOptions.map((option, idx) => {
            const color = optionColors[idx % optionColors.length];
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => {
                  setReadinessId(option.id);
                  setStep(2);
                }}
                style={{ '--card-accent': color } as React.CSSProperties}
                className="nv-reveal-box-card group flex flex-col justify-between gap-4 p-5 text-start sm:p-6"
              >
                <div className="relative z-10 flex w-full items-center justify-between">
                  <span className="font-mono-tech text-xs" style={{ color }}>0{idx + 1}</span>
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
      )}

      {/* Step 3: Languages */}
      {step === 2 && (
        <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-3">
          {planner.languageOptions.map((option, idx) => {
            const color = optionColors[idx % optionColors.length];
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => {
                  setLangChoiceId(option.id);
                  setStep(3);
                }}
                style={{ '--card-accent': color } as React.CSSProperties}
                className="nv-reveal-box-card group flex flex-col justify-between gap-4 p-5 text-start sm:p-6"
              >
                <div className="relative z-10 flex w-full items-center justify-between">
                  <span className="font-mono-tech text-xs" style={{ color }}>0{idx + 1}</span>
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
      )}

      {/* Step 4: Timeline */}
      {step === 3 && (
        <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-3">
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
                  <span className="font-mono-tech text-xs" style={{ color }}>0{idx + 1}</span>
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
      )}

      {/* Step 5: Tailored Recommendation */}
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

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#CBD5E1]">
                <span>{selectedReadiness.title}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedLang.title}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#10B981]">{selectedTimeline.paceNote}</span>
              </div>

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

              <button
                type="button"
                onClick={handleContinueToContact}
                className="nv-btn-primary inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
              >
                <span>{planner.sendPlanCta}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
