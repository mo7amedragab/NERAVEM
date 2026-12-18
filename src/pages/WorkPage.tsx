import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Language, PageId, ProjectCategory } from '../types';
import { ProjectContent, SiteContent } from '../i18n/content';
import { BRAND_IMAGES } from '../data/assets';
import { EditorialImage } from '../components/ui/EditorialImage';
import { ProjectDetailModal } from '../components/ui/ProjectDetailModal';
import { Reveal } from '../components/ui/Reveal';

interface WorkPageProps {
  content: SiteContent;
  language: Language;
  onNavigate: (page: PageId, sectionId?: string) => void;
}

const WORK_IMAGES: Record<string, string> = {
  'client-portal': BRAND_IMAGES.workEnterprise,
  'operations-console': BRAND_IMAGES.workOperations,
  'bilingual-commerce': BRAND_IMAGES.workCommerce,
  'booking-saas': BRAND_IMAGES.workPortal,
};

export function WorkPage({ content, language, onNavigate }: WorkPageProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [inspectedProject, setInspectedProject] = useState<ProjectContent | null>(null);
  const { work } = content;

  const filterKeys: ProjectCategory[] = ['all', 'web', 'operations', 'commerce'];
  const visibleProjects =
    activeFilter === 'all'
      ? work.projects
      : work.projects.filter((project) => project.category === activeFilter);

  const workColors = ['#3B82F6', '#F97316', '#10B981', '#8B5CF6'];

  return (
    <div>
      {/* Header Section */}
      <section className="border-b border-[var(--nv-border-subtle)] bg-[#050810]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="font-mono-tech text-xs tracking-wide text-[var(--accent)]">{work.kicker}</p>
            <h1 className="headline-balance text-[clamp(2.25rem,3.8vw,3.5rem)] font-semibold leading-[1.08] tracking-tight text-[#FFFFFF]">
              {work.title}
            </h1>
            <p className="text-base leading-relaxed text-[#CBD5E1] sm:text-lg">{work.lead}</p>
          </div>

          <div className="mt-8 rounded-[18px] border border-[var(--nv-border-subtle)] bg-[#0F1626] p-5">
            <p className="text-sm leading-relaxed text-[#CBD5E1]">{work.honestyNote}</p>
          </div>

          {/* Category Filter */}
          <div
            className="mt-10 flex flex-wrap items-center gap-2"
            role="group"
            aria-label={work.filterAria}
          >
            {filterKeys.map((key) => {
              const isSelected = activeFilter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveFilter(key)}
                  aria-pressed={isSelected}
                  className={`min-h-[40px] rounded-full border px-5 py-2 text-xs transition-all duration-200 whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'border-[var(--accent)] bg-[var(--accent)] font-semibold text-[#FFFFFF] shadow-[0_8px_24px_-6px_color-mix(in_srgb,var(--accent)_50%,transparent)]'
                      : 'border-[var(--nv-border-subtle)] font-medium text-[#CBD5E1] hover:border-[var(--accent)]/60 hover:text-[#FFFFFF]'
                  }`}
                >
                  {work.filters[key]}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects List */}
      <section className="border-b border-[var(--nv-border-subtle)] bg-[#090E1A]">
        <div className="mx-auto max-w-6xl px-4 py-18 sm:px-6 sm:py-24 lg:px-8">
          <div className="space-y-8">
            {visibleProjects.map((project, idx) => {
              const workAccent = workColors[idx % workColors.length];
              return (
                <Reveal key={project.id} delayMs={idx * 60}>
                  <div
                    style={{ '--card-accent': workAccent } as React.CSSProperties}
                    className="nv-rim-card"
                  >
                    <article className="nv-rim-card-inner group grid grid-cols-1 items-stretch overflow-hidden lg:grid-cols-12">
                      <div className="lg:col-span-5">
                        <EditorialImage
                          src={WORK_IMAGES[project.id]}
                          alt={project.imageAlt}
                          aspectClass="aspect-[4/3] lg:h-full"
                          imgClassName="nv-case-img"
                        />
                      </div>
                      <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                        <div className="space-y-5">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
                            <span className="font-semibold" style={{ color: workAccent }}>
                              {project.statusLabel}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{project.type}</span>
                          </div>

                          <h2 className="text-2xl font-semibold tracking-tight text-[#FFFFFF]">
                            {project.title}
                          </h2>
                          <p className="text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                            {project.summary}
                          </p>

                          <div className="grid grid-cols-1 gap-5 border-t border-[#FFFFFF]/10 pt-5 sm:grid-cols-2">
                            <div className="space-y-1.5">
                              <h3 className="font-mono-tech text-xs" style={{ color: workAccent }}>
                                {work.labels.problem}
                              </h3>
                              <p className="text-sm leading-relaxed text-[#CBD5E1]">
                                {project.problemExplored}
                              </p>
                            </div>
                            <div className="space-y-1.5">
                              <h3 className="font-mono-tech text-xs" style={{ color: workAccent }}>
                                {work.labels.outcomeFocus}
                              </h3>
                              <p className="text-sm leading-relaxed text-[#CBD5E1]">
                                {project.outcomeFocus}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#FFFFFF]/10 pt-4">
                          <p className="font-mono-tech text-xs text-[#94A3B8]">
                            {work.labels.architecture}: {project.technologies.join(' · ')}
                          </p>
                          <button
                            type="button"
                            onClick={() => setInspectedProject(project)}
                            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:text-[var(--card-accent,var(--accent))] whitespace-nowrap shrink-0"
                          >
                            <span>{work.labels.inspect}</span>
                            <ArrowRight
                              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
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

      {/* Closing CTA */}
      <section className="bg-[#050810]">
        <div className="mx-auto max-w-6xl px-4 py-18 sm:px-6 sm:py-24 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 rounded-[20px] border border-[var(--nv-border-subtle)] bg-[#0F1626] p-8 sm:p-10 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-2">
                <h2 className="text-xl font-semibold text-[#FFFFFF] sm:text-2xl">
                  {work.ctaTitle}
                </h2>
                <p className="text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                  {work.ctaDescription}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="nv-btn-primary inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold whitespace-nowrap shrink-0"
              >
                <span>{work.ctaButton}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      <ProjectDetailModal
        project={inspectedProject}
        imageUrl={inspectedProject ? WORK_IMAGES[inspectedProject.id] : ''}
        content={content}
        language={language}
        onClose={() => setInspectedProject(null)}
        onStartProject={() => onNavigate('contact')}
      />
    </div>
  );
}
