import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, LayoutGrid, Monitor, Smartphone, X } from 'lucide-react';
import { Language } from '../../types';
import { ProjectContent, SiteContent } from '../../i18n/content';
import { EditorialImage } from './EditorialImage';
import { ShowcaseTemplatePreview } from './ShowcaseTemplates';

interface ProjectDetailModalProps {
  project: ProjectContent | null;
  imageUrl: string;
  content: SiteContent;
  language?: Language;
  onClose: () => void;
  onStartProject: () => void;
}

type PreviewTab = 'live' | 'visual';

export function ProjectDetailModal({
  project,
  imageUrl,
  content,
  language,
  onClose,
  onStartProject,
}: ProjectDetailModalProps) {
  const [activeTab, setActiveTab] = useState<PreviewTab>('live');
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');

  useEffect(() => {
    setActiveTab('live');
    setViewport('desktop');
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  const { work } = content;
  const isArabic =
    language === 'ar' ||
    (typeof document !== 'undefined' && document.documentElement.dir === 'rtl');

  return createPortal(
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#050810]/85 p-3 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="nv-page-enter relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-[24px] border border-[var(--nv-border-default)] bg-[#090E1A] shadow-[0_28px_90px_rgba(0,0,0,0.92)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--nv-border-subtle)] bg-[#090E1A]/95 px-5 py-3.5 backdrop-blur-md sm:px-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
            <span className="font-semibold text-[#F97316]">{project.statusLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{project.type}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Mode Switcher: Live Interactive Template vs Static Art */}
            <div className="flex items-center gap-1 rounded-lg border border-[#FFFFFF]/12 bg-[#0F1626] p-1">
              <button
                type="button"
                onClick={() => setActiveTab('live')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-[11px] transition-colors whitespace-nowrap ${
                  activeTab === 'live'
                    ? 'bg-[var(--accent)] font-semibold text-[#FFFFFF]'
                    : 'font-medium text-[#CBD5E1] hover:text-[#FFFFFF]'
                }`}
              >
                <LayoutGrid className="h-3 w-3" aria-hidden="true" />
                <span>{isArabic ? 'النموذج التفاعلي الحي' : 'Live Interactive Template'}</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('visual')}
                className={`rounded-md px-3 py-1 text-[11px] transition-colors whitespace-nowrap ${
                  activeTab === 'visual'
                    ? 'bg-[var(--accent)] font-semibold text-[#FFFFFF]'
                    : 'font-medium text-[#CBD5E1] hover:text-[#FFFFFF]'
                }`}
              >
                {isArabic ? 'صورة التصميم' : 'Visual Overview'}
              </button>
            </div>

            {activeTab === 'live' && (
              <div className="hidden items-center gap-1 rounded-lg border border-[#FFFFFF]/12 bg-[#0F1626] p-1 sm:flex">
                <button
                  type="button"
                  onClick={() => setViewport('desktop')}
                  aria-label="Desktop preview"
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] transition-colors ${
                    viewport === 'desktop'
                      ? 'bg-[#162036] font-semibold text-[#FFFFFF]'
                      : 'text-[#94A3B8] hover:text-[#FFFFFF]'
                  }`}
                >
                  <Monitor className="h-3 w-3" aria-hidden="true" />
                  <span>{isArabic ? 'كمبيوتر' : 'Desktop'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewport('mobile')}
                  aria-label="Mobile preview"
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] transition-colors ${
                    viewport === 'mobile'
                      ? 'bg-[#162036] font-semibold text-[#FFFFFF]'
                      : 'text-[#94A3B8] hover:text-[#FFFFFF]'
                  }`}
                >
                  <Smartphone className="h-3 w-3" aria-hidden="true" />
                  <span>{isArabic ? 'جوال' : 'Mobile'}</span>
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label={content.nav.closeMenuAria}
              className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-full border border-[#FFFFFF]/15 text-[#CBD5E1] transition-colors hover:border-[var(--accent)] hover:text-[#FFFFFF]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {activeTab === 'live' ? (
          <ShowcaseTemplatePreview
            projectId={project.id}
            viewport={viewport}
            isArabic={isArabic}
          />
        ) : (
          <EditorialImage
            src={imageUrl}
            alt={project.imageAlt}
            aspectClass="aspect-[16/9]"
            priority
          />
        )}

        <div className="space-y-6 p-6 sm:p-8">
          <div className="space-y-3">
            <h2
              id="project-modal-title"
              className="text-2xl font-semibold tracking-tight text-[#FFFFFF] sm:text-3xl"
            >
              {project.title}
            </h2>
            <p className="text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
              {project.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 border-y border-[var(--nv-border-subtle)] py-6 sm:grid-cols-2">
            <div className="space-y-2">
              <h3 className="font-mono-tech text-xs text-[#60A5FA]">
                {work.labels.problem}
              </h3>
              <p className="text-sm leading-relaxed text-[#CBD5E1]">
                {project.problemExplored}
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-mono-tech text-xs text-[#F97316]">
                {work.labels.outcomeFocus}
              </h3>
              <p className="text-sm leading-relaxed text-[#FFFFFF]">
                {project.outcomeFocus}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono-tech text-xs text-[#94A3B8]">
              {work.labels.architecture}: {project.technologies.join(' · ')}
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onStartProject();
              }}
              className="nv-btn-primary inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-7 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0"
            >
              <span>{isArabic ? 'اطلب نموذجاً مشابهاً لمشروعك' : 'Build a Version Like This'}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
