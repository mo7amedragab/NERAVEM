interface SectionHeaderProps {
  kicker: string;
  title: string;
  lead?: string;
  align?: 'start' | 'center';
  className?: string;
}

export function SectionHeader({
  kicker,
  title,
  lead,
  align = 'start',
  className = '',
}: SectionHeaderProps) {
  const alignClasses = align === 'center' ? 'mx-auto text-center' : '';
  return (
    <div className={`max-w-3xl space-y-4 ${alignClasses} ${className}`}>
      <p className="font-mono-tech text-xs tracking-wide text-[var(--accent)]">
        {kicker}
      </p>
      <h2 className="headline-balance text-2xl font-semibold tracking-tight text-[#FFFFFF] sm:text-3xl lg:text-[2.25rem] lg:leading-[1.15]">
        {title}
      </h2>
      {lead && (
        <p className="text-base leading-relaxed text-[#CBD5E1] sm:text-[1.0625rem]">
          {lead}
        </p>
      )}
    </div>
  );
}
