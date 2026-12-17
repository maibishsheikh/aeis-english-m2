import Reveal from './Reveal';

type Props = {
  eyebrow: string;
  title: string;
  description?: React.ReactNode;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  id?: string;
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'light',
  id,
  className = '',
}: Props) {
  const centered = align === 'center';
  const dark = tone === 'dark';
  return (
    <Reveal className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'} ${className}`}>
      <span className={`eyebrow ${dark ? 'text-lavender' : ''}`}>
        <span aria-hidden className={`h-px w-6 ${dark ? 'bg-lavender' : 'bg-royal'}`} />
        {eyebrow}
      </span>
      <h2
        id={id}
        className={`mt-4 text-balance text-3xl font-extrabold leading-[1.12] tracking-tight sm:text-4xl lg:text-[2.75rem] ${
          dark ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {description && (
        <div className={`mt-5 text-base leading-relaxed sm:text-lg ${dark ? 'text-white/75' : 'text-muted'}`}>
          {description}
        </div>
      )}
    </Reveal>
  );
}
