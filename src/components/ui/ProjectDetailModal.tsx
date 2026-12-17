import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, LayoutGrid, Smartphone, X } from 'lucide-react';
import { Language } from '../../types';
import { ProjectContent, SiteContent } from '../../i18n/content';
import { EditorialImage } from './EditorialImage';

interface ProjectDetailModalProps {
  project: ProjectContent | null;
  imageUrl: string;
  content: SiteContent;
  language?: Language;
  onClose: () => void;
  onStartProject: () => void;
}

type PreviewTab = 'visual' | 'interface' | 'mobile';

function InteractiveScreenMockup({
  projectId,
  mode,
  isArabic,
}: {
  projectId: string;
  mode: 'interface' | 'mobile';
  isArabic: boolean;
}) {
  const isPortal = projectId === 'client-portal';
  const isOperations = projectId === 'operations-console';

  const title = isPortal
    ? isArabic
      ? 'بوابة العميل · متابعة المشروع'
      : 'Client Portal · Active Engagement'
    : isOperations
      ? isArabic
        ? 'لوحة العمليات · مراجعة الطلبات'
        : 'Operations Console · Live Queue'
      : isArabic
        ? 'المتجر والكتالوج · نسخة العربية / EN'
        : 'Digital Storefront · Bilingual Switch';

  const rows = isPortal
    ? [
        {
          label: isArabic ? 'مرحلة التصميم والاعتماد' : 'Design & Prototype Approval',
          status: isArabic ? 'مكتمل' : 'Approved',
          strong: true,
        },
        {
          label: isArabic ? 'تطوير الواجهة وربط البيانات' : 'Interface & Database Integration',
          status: isArabic ? 'قيد التنفيذ' : 'In Progress',
          strong: true,
        },
        {
          label: isArabic ? 'اختبار السرعة عبر الجوال' : 'Cross-Device Verification',
          status: isArabic ? 'المرحلة التالية' : 'Up Next',
          strong: false,
        },
      ]
    : isOperations
      ? [
          {
            label: isArabic ? 'مراجعة شحنة رقم 418' : 'Dispatch Batch #418 Review',
            status: isArabic ? 'معتمد' : 'Cleared',
            strong: true,
          },
          {
            label: isArabic ? 'توريد المخزون الأسبوعي' : 'Weekly Inventory Allocation',
            status: isArabic ? 'بانتظار التأكيد' : 'Pending Sign-off',
            strong: true,
          },
          {
            label: isArabic ? 'تحديث سجل الموردين' : 'Supplier Registry Sync',
            status: isArabic ? 'مباشر' : 'Synced',
            strong: false,
          },
        ]
      : [
          {
            label: isArabic ? 'معرض المنتجات المتجاوب' : 'Responsive Catalog Showcase',
            status: isArabic ? 'جاهز للجوال' : 'Mobile Tuned',
            strong: true,
          },
          {
            label: isArabic ? 'مبدّل العربية (RTL) / الإنجليزية' : 'Instant Arabic RTL / English Switch',
            status: isArabic ? 'متزامن' : 'Synchronized',
            strong: false,
          },
          {
            label: isArabic ? 'سلة الاستفسار والطلب المباشر' : 'One-Tap Inquiry & Order Flow',
            status: isArabic ? 'نشط' : 'Active Flow',
            strong: true,
          },
        ];

  return (
    <div className="flex aspect-[16/9] items-center justify-center bg-[#050810] p-4 sm:p-6">
      <div
        className={`flex h-full flex-col justify-between rounded-[16px] border border-[#FFFFFF]/12 bg-[#090E1A] p-4 shadow-2xl transition-all ${
          mode === 'mobile' ? 'w-full max-w-[300px]' : 'w-full'
        }`}
      >
        {/* Mock Browser / App Header */}
        <div className="flex items-center justify-between border-b border-[#FFFFFF]/10 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#10B981]" aria-hidden="true" />
            <span className="truncate text-xs font-semibold text-[#FFFFFF]">{title}</span>
          </div>
          <span className="font-mono-tech text-[10px] text-[#94A3B8]">
            {mode === 'mobile' ? '390px Mobile' : '1440px Desktop'}
          </span>
        </div>

        {/* Mock KPI Strip */}
        <div
          className={`my-3 grid gap-2.5 ${
            mode === 'mobile' ? 'grid-cols-2' : 'grid-cols-3'
          }`}
        >
          <div className="rounded-xl border border-[#FFFFFF]/10 bg-[#0F1626] p-2.5">
            <p className="font-mono-tech text-[10px] text-[#94A3B8]">
              {isArabic ? 'التوافق' : 'Layout'}
            </p>
            <p className="mt-1 text-xs font-semibold text-[#FFFFFF]">
              {isArabic ? 'عربي / EN' : 'RTL + LTR'}
            </p>
          </div>
          <div className="rounded-xl border border-[#FFFFFF]/10 bg-[#0F1626] p-2.5">
            <p className="font-mono-tech text-[10px] text-[#94A3B8]">
              {isArabic ? 'الحالة' : 'Status'}
            </p>
            <p className="mt-1 text-xs font-semibold text-[#10B981]">
              {isArabic ? 'منظم' : 'Structured'}
            </p>
          </div>
          {mode !== 'mobile' && (
            <div className="rounded-xl border border-[#FFFFFF]/10 bg-[#0F1626] p-2.5">
              <p className="font-mono-tech text-[10px] text-[#94A3B8]">
                {isArabic ? 'التجربة' : 'Experience'}
              </p>
              <p className="mt-1 text-xs font-semibold text-[#60A5FA]">
                {isArabic ? 'سريعة وواضحة' : 'Low Friction'}
              </p>
            </div>
          )}
        </div>

        {/* Mock Rows */}
        <div className="space-y-1.5">
          {rows.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between gap-2 rounded-lg border border-[#FFFFFF]/8 bg-[#050810]/90 px-3 py-2"
            >
              <div className="flex min-w-0 items-center gap-2">
                <CheckCircle2
                  className={`h-3.5 w-3.5 shrink-0 ${row.strong ? 'text-[#10B981]' : 'text-[#3B82F6]'}`}
                  aria-hidden="true"
                />
                <span className="truncate text-xs text-[#FFFFFF]">{row.label}</span>
              </div>
              <span
                className={`shrink-0 font-mono-tech text-[10px] font-medium ${
                  row.strong ? 'text-[#F97316]' : 'text-[#94A3B8]'
                }`}
              >
                {row.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProjectDetailModal({
  project,
  imageUrl,
  content,
  language,
  onClose,
  onStartProject,
}: ProjectDetailModalProps) {
  const [activeTab, setActiveTab] = useState<PreviewTab>('visual');

  useEffect(() => {
    setActiveTab('visual');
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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050810]/85 p-4 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="nv-page-enter relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[24px] border border-[var(--nv-border-default)] bg-[#090E1A] shadow-[0_28px_90px_rgba(0,0,0,0.92)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--nv-border-subtle)] bg-[#090E1A]/95 px-6 py-4 backdrop-blur-md">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
            <span className="font-semibold text-[#F97316]">{project.statusLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{project.type}</span>
          </div>

          <div className="flex items-center gap-2">
            {/* Live Preview Mode Switcher */}
            <div className="flex items-center gap-1 rounded-lg border border-[#FFFFFF]/12 bg-[#0F1626] p-1">
              <button
                type="button"
                onClick={() => setActiveTab('visual')}
                className={`rounded-md px-2.5 py-1 text-[11px] transition-colors ${
                  activeTab === 'visual'
                    ? 'bg-[var(--accent)] font-semibold text-[#FFFFFF]'
                    : 'font-medium text-[#CBD5E1] hover:text-[#FFFFFF]'
                }`}
              >
                {isArabic ? 'التصميم' : 'Overview'}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('interface')}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] transition-colors ${
                  activeTab === 'interface'
                    ? 'bg-[var(--accent)] font-semibold text-[#FFFFFF]'
                    : 'font-medium text-[#CBD5E1] hover:text-[#FFFFFF]'
                }`}
              >
                <LayoutGrid className="h-3 w-3" aria-hidden="true" />
                <span>{isArabic ? 'الشاشة' : 'UI Screen'}</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('mobile')}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] transition-colors ${
                  activeTab === 'mobile'
                    ? 'bg-[var(--accent)] font-semibold text-[#FFFFFF]'
                    : 'font-medium text-[#CBD5E1] hover:text-[#FFFFFF]'
                }`}
              >
                <Smartphone className="h-3 w-3" aria-hidden="true" />
                <span>{isArabic ? 'الجوال' : 'Mobile'}</span>
              </button>
            </div>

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

        {activeTab === 'visual' ? (
          <EditorialImage
            src={imageUrl}
            alt={project.imageAlt}
            aspectClass="aspect-[16/9]"
            priority
          />
        ) : (
          <InteractiveScreenMockup
            projectId={project.id}
            mode={activeTab}
            isArabic={isArabic}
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
              <span>{work.ctaButton}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
