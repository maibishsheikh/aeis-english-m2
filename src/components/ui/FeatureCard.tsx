import type { LucideIcon } from 'lucide-react';

type Props = {
  icon: LucideIcon;
  title: string;
  description: string;
  index?: number;
  compact?: boolean;
};

export default function FeatureCard({ icon: Icon, title, description, index, compact = false }: Props) {
  return (
    <article
      className={`group relative h-full overflow-hidden rounded-3xl border border-line bg-white shadow-card transition duration-300 hover:-translate-y-1.5 hover:border-lavender hover:shadow-lift motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
        compact ? 'p-6' : 'p-7 sm:p-8'
      }`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full bg-lavender-soft opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
      />
      <div className="relative flex items-start justify-between">
        <span className="grid size-12 place-items-center rounded-2xl bg-linear-to-br from-royal to-deep text-white shadow-[0_10px_24px_-10px_rgb(106_60_240/0.8)]">
          <Icon aria-hidden size={22} strokeWidth={1.9} />
        </span>
        {index !== undefined && (
          <span aria-hidden className="text-sm font-bold tabular-nums text-[#b9b2d6]">
            {String(index + 1).padStart(2, '0')}
          </span>
        )}
      </div>
      <h3 className={`relative font-bold tracking-tight text-ink ${compact ? 'mt-5 text-base' : 'mt-6 text-lg'}`}>
        {title}
      </h3>
      <p className="relative mt-2 text-[15px] leading-relaxed text-muted">{description}</p>
    </article>
  );
}
