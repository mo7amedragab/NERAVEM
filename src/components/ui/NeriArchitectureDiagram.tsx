interface NeriArchitectureDiagramProps {
  caption: string;
  labels: string[];
}

export function NeriArchitectureDiagram({
  caption,
  labels,
}: NeriArchitectureDiagramProps) {
  return (
    <figure className="relative overflow-hidden rounded-[20px] border border-[var(--nv-border-subtle)] bg-[#050810] p-6 sm:p-8">
      <figcaption className="mb-6 font-mono-tech text-xs tracking-wide text-[#8B5CF6]">
        {caption}
      </figcaption>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {labels.map((label, index) => (
          <div
            key={label}
            className="flex flex-col justify-between rounded-[14px] border border-[var(--nv-border-subtle)] bg-[#090E1A] p-5 transition-transform duration-200 hover:-translate-y-1 hover:border-[#8B5CF6]/50"
          >
            <span className="font-mono-tech text-xs text-[#60A5FA]">
              0{index + 1}
            </span>
            <p className="mt-4 text-sm font-semibold text-[#FFFFFF]">{label}</p>
            <div className="mt-5 h-px w-full bg-[var(--nv-border-subtle)]" aria-hidden="true">
              <div
                className="h-px bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6]"
                style={{ width: `${(index + 1) * 25}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </figure>
  );
}
