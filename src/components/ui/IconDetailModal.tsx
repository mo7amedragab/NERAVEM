import { useEffect } from 'react';
import { ArrowRight, Check, Sparkles, X } from 'lucide-react';
import { DedicatedIconDetail, Language } from '../../types';

interface IconDetailModalProps {
  detail: DedicatedIconDetail | null;
  language: Language;
  onClose: () => void;
  onStartProject: (suggestedType?: string, suggestedDomain?: string) => void;
}

export function IconDetailModal({
  detail,
  language,
  onClose,
  onStartProject,
}: IconDetailModalProps) {
  useEffect(() => {
    if (!detail) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [detail, onClose]);

  if (!detail) return null;

  const ctaLabel =
    language === 'ar' ? 'ابدأ مشروعاً بهذا التخصص' : 'Start a Project with This Focus';
  const closeLabel = language === 'ar' ? 'إغلاق التفاصيل' : 'Close detail view';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="icon-detail-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="nv-page-enter relative max-h-[90vh] w-full max-w-2xl overflow-hidden overflow-y-auto rounded-[24px] border bg-[#050810] shadow-[0_28px_90px_rgba(0,0,0,0.94)]"
        style={{ borderColor: `${detail.accentHex}55` }}
      >
        {detail.backgroundImage ? (
          <div className="relative h-48 w-full overflow-hidden sm:h-56">
            <img
              src={detail.backgroundImage}
              alt={detail.title}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#050810] via-[#050810]/65 to-transparent"
              aria-hidden="true"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label={closeLabel}
              className="absolute end-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-[#FFFFFF] backdrop-blur-md transition-colors hover:border-[#FFFFFF]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <div
            className="relative flex items-center justify-between border-b border-white/10 px-6 py-5 sm:px-8"
            style={{
              background: `radial-gradient(circle at 12% 30%, ${detail.accentHex}2a 0%, transparent 65%)`,
            }}
          >
            <div className="flex items-center gap-2 font-mono-tech text-xs" style={{ color: detail.accentHex }}>
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>{detail.kicker}</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={closeLabel}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#CBD5E1] transition-colors hover:border-[#FFFFFF] hover:text-[#FFFFFF]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        <div className="space-y-6 p-6 sm:p-8">
          <div className="space-y-2">
            {detail.backgroundImage && (
              <p
                className="font-mono-tech text-xs tracking-wide"
                style={{ color: detail.accentHex }}
              >
                {detail.kicker}
              </p>
            )}
            <h2 id="icon-detail-title" className="text-2xl font-semibold text-[#FFFFFF] sm:text-3xl">
              {detail.title}
            </h2>
            <p className="text-sm font-medium" style={{ color: detail.accentHex }}>
              {detail.subtitle}
            </p>
          </div>

          <p className="text-sm leading-relaxed text-[#E2E8F0] sm:text-base">
            {detail.description}
          </p>

          <div className="grid grid-cols-1 gap-6 rounded-[18px] border border-white/10 bg-[#090E1A] p-5 sm:grid-cols-2">
            <div className="space-y-3">
              <p className="font-mono-tech text-xs text-[#94A3B8]">{detail.highlightsLabel}</p>
              <ul className="space-y-2">
                {detail.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-[#FFFFFF]">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: detail.accentHex }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2 border-t border-white/10 pt-4 sm:border-t-0 sm:border-s sm:ps-5 sm:pt-0">
              <p className="font-mono-tech text-xs text-[#94A3B8]">{detail.outcomeLabel}</p>
              <p className="text-sm leading-relaxed text-[#CBD5E1]">{detail.outcomeText}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onStartProject(detail.suggestedProjectType, detail.suggestedDomain);
              }}
              className="nv-btn-primary inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-7 py-2.5 text-sm font-semibold"
            >
              <span>{ctaLabel}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
