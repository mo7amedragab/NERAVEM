interface NeriArchitectureDiagramProps {
  caption: string;
  labels: string[];
}

const STAGE_COLORS = ['#8B5CF6', '#3B82F6', '#06B6D4', '#10B981'];

export function NeriArchitectureDiagram({
  caption,
  labels,
}: NeriArchitectureDiagramProps) {
  return (
    <figure className="relative overflow-hidden rounded-[20px] border border-[var(--nv-border-subtle)] bg-[#090E1A] p-6 sm:p-8">
      <figcaption className="mb-6 font-mono-tech text-xs tracking-wide text-[#8B5CF6]">
        {caption}
      </figcaption>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {labels.map((label, index) => {
          const color = STAGE_COLORS[index % STAGE_COLORS.length];
          return (
            <div
              key={label}
              style={{ '--card-accent': color } as React.CSSProperties}
              className="nv-reveal-box-card flex flex-col justify-between p-5"
            >
              <span className="relative z-10 font-mono-tech text-xs" style={{ color }}>
                0{index + 1}
              </span>
              <p className="relative z-10 mt-4 text-sm font-semibold text-[#FFFFFF]">{label}</p>
              <div className="relative z-10 mt-5 h-px w-full bg-[var(--nv-border-subtle)]" aria-hidden="true">
                <div
                  className="h-px"
                  style={{ width: `${(index + 1) * 25}%`, backgroundColor: color }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </figure>
  );
}
