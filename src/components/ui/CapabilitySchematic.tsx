import { WhatWeDoItem } from '../../i18n/content';

interface CapabilitySchematicProps {
  variant: WhatWeDoItem['visualVariant'];
  accentHex: string;
}

export function CapabilitySchematic({ variant, accentHex }: CapabilitySchematicProps) {
  const accent = accentHex || 'var(--accent)';
  const tintFill = `color-mix(in srgb, ${accent} 14%, transparent)`;

  return (
    <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-[14px] border border-[var(--nv-border-subtle)] bg-[#090E1A] p-4 sm:h-52">
      {/* Subtle radial multi-color accent glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-32"
        style={{
          background: `radial-gradient(circle at 72% 40%, color-mix(in srgb, ${accent} 34%, transparent) 0%, transparent 65%)`,
        }}
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 420 170"
        fill="none"
        className="relative z-10 h-full w-full max-w-[400px]"
        aria-hidden="true"
      >
        {/* Subtle structural grid lines */}
        <path
          d="M20 35H400M20 85H400M20 135H400M110 15V155M210 15V155M310 15V155"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="1"
        />

        {variant === 'discovery' && (
          <g>
            <rect x="34" y="40" width="90" height="36" rx="4" stroke="rgba(255,255,255,0.28)" />
            <rect x="165" y="25" width="90" height="36" rx="4" stroke={accent} strokeWidth="1.5" />
            <rect x="165" y="102" width="90" height="36" rx="4" stroke="rgba(255,255,255,0.28)" />
            <rect x="296" y="64" width="90" height="36" rx="4" stroke={accent} strokeWidth="1.5" fill={tintFill} />
            <path d="M124 58H145V43H165M145 58V120H165M255 43H275V82H296M255 120H275V82" stroke={accent} strokeWidth="1.4" />
            <circle cx="341" cy="82" r="4" fill={accent} />
          </g>
        )}

        {variant === 'websites' && (
          <g>
            <rect x="36" y="22" width="248" height="126" rx="4" stroke="rgba(255,255,255,0.26)" fill="#0F1626" />
            <path d="M36 44H284" stroke="rgba(255,255,255,0.14)" />
            <circle cx="50" cy="33" r="3" fill={accent} />
            <circle cx="62" cy="33" r="3" fill="rgba(255,255,255,0.25)" />
            <rect x="54" y="60" width="110" height="14" rx="2" fill="rgba(255,255,255,0.85)" />
            <rect x="54" y="84" width="84" height="8" rx="2" fill="rgba(255,255,255,0.28)" />
            <rect x="54" y="108" width="66" height="20" rx="10" stroke={accent} fill={tintFill} />
            <rect x="190" y="60" width="76" height="68" rx="3" stroke={accent} strokeOpacity="0.55" fill="#162036" />
            {/* Companion Mobile */}
            <rect x="306" y="42" width="74" height="106" rx="6" stroke={accent} strokeWidth="1.5" fill="#0F1626" />
            <rect x="318" y="62" width="50" height="10" rx="2" fill="rgba(255,255,255,0.78)" />
            <rect x="318" y="80" width="38" height="6" rx="2" fill="rgba(255,255,255,0.24)" />
            <rect x="318" y="98" width="50" height="32" rx="3" fill={tintFill} stroke={accent} strokeOpacity="0.45" />
          </g>
        )}

        {variant === 'webapps' && (
          <g>
            <rect x="32" y="20" width="356" height="130" rx="4" stroke="rgba(255,255,255,0.25)" fill="#0F1626" />
            <rect x="32" y="20" width="76" height="130" fill="#162036" />
            <path d="M108 20V150M108 50H388" stroke="rgba(255,255,255,0.14)" />
            <rect x="46" y="38" width="48" height="8" rx="2" fill={accent} />
            <rect x="46" y="62" width="42" height="6" rx="2" fill="rgba(255,255,255,0.25)" />
            <rect x="46" y="78" width="48" height="6" rx="2" fill="rgba(255,255,255,0.25)" />
            <rect x="46" y="94" width="36" height="6" rx="2" fill="rgba(255,255,255,0.25)" />
            <rect x="124" y="64" width="76" height="70" rx="3" stroke={accent} fill={tintFill} />
            <rect x="212" y="64" width="76" height="70" rx="3" stroke="rgba(255,255,255,0.18)" />
            <rect x="300" y="64" width="72" height="70" rx="3" stroke="rgba(255,255,255,0.18)" />
            <path d="M134 112L152 94L168 102L188 80" stroke={accent} strokeWidth="2" />
          </g>
        )}

        {variant === 'custom' && (
          <g>
            <rect x="40" y="34" width="94" height="102" rx="4" stroke="rgba(255,255,255,0.22)" fill="#0F1626" />
            <rect x="163" y="22" width="94" height="126" rx="4" stroke={accent} strokeWidth="1.5" fill={tintFill} />
            <rect x="286" y="34" width="94" height="102" rx="4" stroke="rgba(255,255,255,0.22)" fill="#0F1626" />
            <path d="M134 85H163M257 85H286" stroke={accent} strokeWidth="1.6" strokeDasharray="4 3" />
            <circle cx="210" cy="68" r="14" stroke={accent} strokeWidth="1.5" />
            <path d="M184 114H236M194 126H226" stroke="rgba(255,255,255,0.6)" strokeWidth="2" />
          </g>
        )}

        {variant === 'uiux' && (
          <g>
            <rect x="46" y="26" width="150" height="118" rx="4" stroke="rgba(255,255,255,0.25)" fill="#0F1626" />
            <rect x="220" y="26" width="154" height="54" rx="4" stroke={accent} strokeWidth="1.5" fill={tintFill} />
            <rect x="220" y="90" width="72" height="54" rx="4" stroke="rgba(255,255,255,0.25)" />
            <rect x="302" y="90" width="72" height="54" rx="4" stroke="rgba(255,255,255,0.25)" />
            <path d="M68 56H140M68 74H172M68 92H154" stroke="rgba(255,255,255,0.72)" strokeWidth="2.5" />
            <circle cx="244" cy="53" r="11" fill={accent} fillOpacity="0.85" />
            <rect x="266" y="46" width="84" height="6" rx="2" fill="rgba(255,255,255,0.8)" />
            <rect x="266" y="58" width="60" height="5" rx="2" fill="rgba(255,255,255,0.3)" />
          </g>
        )}

        {variant === 'performance' && (
          <g>
            <path
              d="M126 128A84 84 0 1 1 294 128"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <path
              d="M126 128A84 84 0 0 1 278 66"
              stroke={accent}
              strokeWidth="10"
              strokeLinecap="round"
            />
            <path d="M210 112L262 72" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="210" cy="112" r="7" fill={accent} />
            <rect x="318" y="42" width="68" height="10" rx="2" fill={accent} fillOpacity="0.85" />
            <rect x="318" y="64" width="52" height="8" rx="2" fill="rgba(255,255,255,0.35)" />
            <rect x="318" y="84" width="62" height="8" rx="2" fill="rgba(255,255,255,0.25)" />
          </g>
        )}

        {variant === 'maintenance' && (
          <g>
            <rect x="44" y="30" width="332" height="28" rx="3" stroke="rgba(255,255,255,0.24)" fill="#0F1626" />
            <rect x="44" y="71" width="332" height="28" rx="3" stroke={accent} strokeWidth="1.5" fill={tintFill} />
            <rect x="44" y="112" width="332" height="28" rx="3" stroke="rgba(255,255,255,0.24)" fill="#0F1626" />
            <circle cx="66" cy="44" r="4" fill="rgba(255,255,255,0.4)" />
            <circle cx="66" cy="85" r="4" fill={accent} />
            <circle cx="66" cy="126" r="4" fill="rgba(255,255,255,0.4)" />
            <path d="M84 44H240M84 85H310M84 126H210" stroke="rgba(255,255,255,0.55)" strokeWidth="2" />
          </g>
        )}
      </svg>
    </div>
  );
}
