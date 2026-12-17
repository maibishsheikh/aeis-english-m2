type Props = { tone?: 'light' | 'dark'; className?: string };

/** Intellia360 wordmark with an orbit-style "360" mark. */
export default function Logo({ tone = 'light', className = '' }: Props) {
  const light = tone === 'light';
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg aria-hidden viewBox="0 0 64 64" className="size-9 shrink-0 sm:size-10">
        <defs>
          <linearGradient id={`logo-${tone}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={light ? '#ffffff' : '#7b4dff'} stopOpacity={light ? 0.22 : 1} />
            <stop offset="1" stopColor={light ? '#ffffff' : '#2a0f63'} stopOpacity={light ? 0.08 : 1} />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill={`url(#logo-${tone})`} stroke={light ? 'rgba(255,255,255,.35)' : 'none'} />
        <circle cx="32" cy="32" r="15" fill="none" stroke="#fff" strokeWidth="4" strokeDasharray="72 22" strokeLinecap="round" transform="rotate(-40 32 32)" />
        <circle cx="44.5" cy="20.5" r="4" fill="#c9b8ff" />
        <rect x="29.5" y="27" width="5" height="14" rx="2.5" fill="#fff" />
        <circle cx="32" cy="21.5" r="3" fill="#fff" />
      </svg>
      <span className="leading-none">
        <span className={`block text-xl font-extrabold tracking-tight ${light ? 'text-white' : 'text-ink'}`}>
          Intellia<span className={light ? 'text-lavender' : 'text-royal'}>360</span>
        </span>
        <span
          className={`mt-1 block whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.22em] ${
            light ? 'text-white/65' : 'text-muted'
          }`}
        >
          AEIS Preparation
        </span>
      </span>
    </span>
  );
}
