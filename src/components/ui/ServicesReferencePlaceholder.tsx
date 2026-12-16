import { Image as ImageIcon } from 'lucide-react';

interface ServicesReferencePlaceholderProps {
  title: string;
  description: string;
  slotName: string;
}

export function ServicesReferencePlaceholder({
  title,
  description,
  slotName,
}: ServicesReferencePlaceholderProps) {
  return (
    <figure
      className="relative flex aspect-[16/9] max-h-[340px] w-full flex-col justify-between overflow-hidden rounded-[20px] border border-dashed border-[var(--nv-border-accent)] bg-[#090E1A] p-6 sm:p-10"
      aria-label={title}
    >
      <div className="flex items-center justify-between gap-4">
        <span className="font-mono-tech text-xs tracking-wide text-[#60A5FA]">
          {slotName}
        </span>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--nv-border-accent)] bg-[#0F1626]">
          <ImageIcon className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
        </div>
      </div>

      <div className="max-w-xl space-y-2 py-4">
        <h3 className="text-base font-semibold text-[#FFFFFF] sm:text-lg">{title}</h3>
        <p className="text-sm leading-relaxed text-[#CBD5E1]">{description}</p>
      </div>

      <div className="h-px w-full bg-[var(--nv-border-subtle)]" aria-hidden="true" />
    </figure>
  );
}
