import { useRef, useState } from 'react';
import {
  ArrowRight,
  Bot,
  Cloud,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Server,
  Terminal,
} from 'lucide-react';
import { SiteContent, TechCategoryId, TechExpertiseItem } from '../../i18n/content';

interface TechnologyGridProps {
  content: SiteContent;
  onInspectTech?: (item: TechExpertiseItem) => void;
}

function TechBrandSvg({ id, className }: { id: string; className?: string }) {
  switch (id) {
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="currentColor" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4.2"
            transform="rotate(60 12 12)"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4.2"
            transform="rotate(120 12 12)"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M6.5 11H12.5M9.5 11V18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
          <path
            d="M17.8 12.2C17.2 11.4 16.3 11 15.3 11C13.9 11 13.1 11.8 13.1 12.9C13.1 14 14 14.5 15.4 14.8C16.8 15.1 17.7 15.6 17.7 16.8C17.7 18 16.6 18.7 15.2 18.7C14 18.7 13.1 18.2 12.6 17.4"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 6C9.3 6 7.7 7.3 7 10C8 8.7 9.2 8.2 10.5 8.5C11.3 8.7 11.8 9.3 12.4 9.9C13.4 10.9 14.6 12 17 12C19.7 12 21.3 10.7 22 8C21 9.3 19.8 9.8 18.5 9.5C17.7 9.3 17.2 8.7 16.6 8.1C15.6 7.1 14.4 6 12 6ZM7 12C4.3 12 2.7 13.3 2 16C3 14.7 4.2 14.2 5.5 14.5C6.3 14.7 6.8 15.3 7.4 15.9C8.4 16.9 9.6 18 12 18C14.7 18 16.3 16.7 17 14C16 15.3 14.8 15.8 13.5 15.5C12.7 15.3 12.2 14.7 11.6 14.1C10.6 13.1 9.4 12 7 12Z"
            fill="currentColor"
          />
        </svg>
      );
    case 'nodejs':
      return <Server className={className} aria-hidden="true" />;
    case 'python':
      return <Code2 className={className} aria-hidden="true" />;
    case 'postgresql':
      return <Database className={className} aria-hidden="true" />;
    case 'cloud':
      return <Cloud className={className} aria-hidden="true" />;
    case 'ai':
      return <Bot className={className} aria-hidden="true" />;
    case 'vite':
      return <Layers className={className} aria-hidden="true" />;
    case 'git':
      return <GitBranch className={className} aria-hidden="true" />;
    case 'cli':
      return <Terminal className={className} aria-hidden="true" />;
    default:
      return <Cpu className={className} aria-hidden="true" />;
  }
}

export function TechnologyGrid({ content, onInspectTech }: TechnologyGridProps) {
  const { techExpertise } = content.home;
  const [selectedCategory, setSelectedCategory] = useState<TechCategoryId>('all');
  const [activeTechId, setActiveTechId] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const spotlightRafRef = useRef<number | null>(null);

  const filteredItems =
    selectedCategory === 'all'
      ? techExpertise.items
      : techExpertise.items.filter((item) => item.category === selectedCategory);

  const activeTech =
    (activeTechId ? techExpertise.items.find((item) => item.id === activeTechId) : null) ??
    filteredItems[0];

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const gridEl = gridRef.current;
    const spotEl = spotlightRef.current;
    if (!gridEl || !spotEl) return;
    const clientX = event.clientX;
    const clientY = event.clientY;
    if (spotlightRafRef.current !== null) return;
    spotlightRafRef.current = window.requestAnimationFrame(() => {
      spotlightRafRef.current = null;
      const rect = gridEl.getBoundingClientRect();
      const x = ((clientX - rect.left) / Math.max(rect.width, 1)) * 100;
      const y = ((clientY - rect.top) / Math.max(rect.height, 1)) * 100;
      spotEl.style.opacity = '0.72';
      spotEl.style.background = `radial-gradient(circle 420px at ${x}% ${y}%, color-mix(in srgb, ${activeTech?.accentHex || 'var(--accent)'} 26%, transparent) 0%, transparent 70%)`;
    });
  };

  return (
    <div>
      {/* Category Filter Tabs */}
      <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
        {techExpertise.categories.map((category) => {
          const isActive = selectedCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => {
                setSelectedCategory(category.id);
                setActiveTechId(null);
              }}
              aria-pressed={isActive}
              className={`min-h-[40px] rounded-full border px-4 py-2 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 ${
                isActive
                  ? 'border-[var(--accent)] bg-[var(--accent)] text-[#FFFFFF] font-semibold shadow-[0_6px_20px_-6px_color-mix(in_srgb,var(--accent)_65%,transparent)]'
                  : 'border-[#FFFFFF]/15 bg-transparent text-[#CBD5E1] hover:border-[var(--accent)] hover:text-[#FFFFFF]'
              }`}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      {/* Hidden-Box-Until-Hover Grid + Dedicated Modal View on Click */}
      <div
        ref={gridRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => {
          if (spotlightRef.current) {
            spotlightRef.current.style.opacity = '0.26';
          }
          setActiveTechId(null);
        }}
        className="relative"
      >
        <div
          ref={spotlightRef}
          className="pointer-events-none absolute -inset-10 rounded-[28px] transition-opacity duration-300"
          style={{
            opacity: 0.26,
            background: `radial-gradient(circle 420px at 50% 50%, color-mix(in srgb, ${activeTech?.accentHex || 'var(--accent)'} 24%, transparent) 0%, transparent 70%)`,
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const isSelected = activeTechId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                data-active={isSelected}
                onClick={() => {
                  setActiveTechId(item.id);
                  onInspectTech?.(item);
                }}
                onMouseEnter={() => setActiveTechId(item.id)}
                aria-pressed={isSelected}
                style={{ '--card-accent': item.accentHex } as React.CSSProperties}
                className="nv-reveal-box-card group flex min-h-[195px] flex-col items-start justify-between p-6 text-start sm:p-7"
              >
                <div className="relative z-10 flex w-full items-center justify-between gap-4">
                  <div className="nv-reveal-icon-box">
                    <TechBrandSvg id={item.iconId} className="h-6 w-6" />
                  </div>
                  <span className="font-mono-tech text-[11px] text-[#94A3B8] opacity-75 transition-all duration-200 group-hover:opacity-100 group-hover:text-[#FFFFFF]">
                    {item.categoryLabel}
                  </span>
                </div>

                <div className="relative z-10 mt-5 w-full space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold text-[#FFFFFF] transition-colors">
                      {item.name}
                    </h3>
                    <span
                      className="inline-flex items-center gap-1 font-mono-tech text-[11px] opacity-70 transition-all duration-200 group-hover:opacity-100"
                      style={{ color: item.accentHex }}
                    >
                      <span className="hidden sm:inline">{content.home.clickCueLabel}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#94A3B8] transition-colors duration-200 group-hover:text-[#CBD5E1]">
                    {item.role}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Technology Summary Strip */}
      {activeTech && (
        <div className="mt-6 flex flex-col gap-2 rounded-[16px] border border-[#FFFFFF]/10 bg-[#0F1626]/85 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <span
              className="h-2.5 w-2.5 rounded-full shrink-0 transition-colors"
              style={{
                backgroundColor: activeTech.accentHex,
                boxShadow: `0 0 12px ${activeTech.accentHex}`,
              }}
              aria-hidden="true"
            />
            <span className="text-sm font-semibold text-[#FFFFFF]">{activeTech.name}</span>
            <span className="text-xs text-[#94A3B8]" aria-hidden="true">
              ·
            </span>
            <span className="text-xs text-[#CBD5E1]">{activeTech.role}</span>
          </div>
          <span className="font-mono-tech text-xs text-[#94A3B8]">
            {activeTech.scopeNote}
          </span>
        </div>
      )}
    </div>
  );
}
