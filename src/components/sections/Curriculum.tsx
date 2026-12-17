import Link from 'next/link';
import { ArrowRight, Check, Info } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import { subjects, type SubjectTone } from '@/data/programme';

const tones: Record<SubjectTone, { band: string; check: string; chip: string; hover: string; glow: string }> = {
  violet: {
    band: 'from-[#6a3cf0] to-[#2a0f63]',
    check: 'bg-[#efe9ff] text-[#5b2ee0]',
    chip: 'bg-white/15 text-white',
    hover: 'hover:shadow-[0_30px_60px_-24px_rgb(106_60_240/0.45)]',
    glow: 'bg-[#b294ff]',
  },
  blue: {
    band: 'from-[#3f5bff] to-[#16206b]',
    check: 'bg-[#e8edff] text-[#2f49e0]',
    chip: 'bg-white/15 text-white',
    hover: 'hover:shadow-[0_30px_60px_-24px_rgb(63_91_255/0.45)]',
    glow: 'bg-[#8ea2ff]',
  },
  amber: {
    band: 'from-[#e9a23b] to-[#8a4b12]',
    check: 'bg-[#fdf1df] text-[#a85c0c]',
    chip: 'bg-white/20 text-white',
    hover: 'hover:shadow-[0_30px_60px_-24px_rgb(233_162_59/0.45)]',
    glow: 'bg-[#ffd08a]',
  },
};

export default function Curriculum() {
  return (
    <section id="curriculum" aria-labelledby="curriculum-title" className="section bg-mist">
      <div className="container-page">
        <SectionHeading
          id="curriculum-title"
          align="center"
          eyebrow="Curriculum"
          title="Our AEIS Preparation Curriculum"
          description="English and Mathematics form the core of AEIS preparation, supported by reasoning and problem-solving skills that help students apply what they learn."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {subjects.map((subject, i) => {
            const tone = tones[subject.tone];
            const Icon = subject.icon;
            return (
              <Reveal key={subject.id} delay={i * 0.12} className="h-full">
                <article
                  aria-labelledby={`subject-${subject.id}`}
                  className={`group flex h-full flex-col overflow-hidden rounded-[2rem] border border-line bg-white shadow-card transition duration-300 hover:-translate-y-2 motion-reduce:hover:translate-y-0 ${tone.hover}`}
                >
                  <div className={`relative isolate overflow-hidden bg-linear-to-br ${tone.band} px-7 pb-8 pt-7 text-white sm:px-8`}>
                    <div aria-hidden className={`absolute -right-10 -top-10 -z-10 size-40 rounded-full ${tone.glow} opacity-40 blur-2xl`} />
                    <Icon
                      aria-hidden
                      strokeWidth={1}
                      className="absolute -bottom-6 -right-4 -z-10 size-36 text-white/15 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
                    />
                    <div className="flex items-center justify-between">
                      <span className="grid size-13 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/25 backdrop-blur">
                        <Icon aria-hidden size={26} strokeWidth={1.8} />
                      </span>
                      <span className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${tone.chip}`}>
                        {subject.label}
                      </span>
                    </div>
                    <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-white/70">Subject {subject.number}</p>
                    <h3 id={`subject-${subject.id}`} className="mt-1 text-2xl font-extrabold tracking-tight sm:text-[1.65rem]">
                      {subject.title}
                    </h3>
                  </div>

                  <div className="flex flex-1 flex-col px-7 pb-8 pt-7 sm:px-8">
                    <p className="text-[15px] leading-relaxed text-muted">{subject.description}</p>
                    <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-ink">What students develop</p>
                    <ul className="mt-4 space-y-3">
                      {subject.topics.map((topic) => (
                        <li key={topic} className="flex items-start gap-3 text-[15px] text-ink">
                          <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${tone.check}`}>
                            <Check aria-hidden size={12} strokeWidth={3} />
                          </span>
                          {topic}
                        </li>
                      ))}
                    </ul>
                    {(subject.id === 'mathematics' || subject.id === 'english') && (
                      <div className="mt-auto pt-7">
                        <Link
                          href={subject.id === 'english' ? '/learn?subject=english' : '/learn'}
                          className="group/cta flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-royal px-5 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgb(106_60_240/0.7)] transition-colors hover:bg-royal-dark"
                        >
                          Try the interactive practice
                          <ArrowRight aria-hidden size={16} className="transition-transform duration-300 group-hover/cta:translate-x-0.5" />
                        </Link>
                        <p className="mt-2 text-center text-[13px] leading-relaxed text-muted">
                          Free Primary 2 {subject.id === 'english' ? 'English' : 'maths'} simulations &amp; quizzes, right in your browser.
                        </p>
                      </div>
                    )}

                    {subject.note && (
                      <div className="mt-auto pt-7">
                        <p className="flex items-start gap-2 rounded-2xl bg-[#fdf6ea] p-4 text-[13px] leading-relaxed text-[#6b4a1e]">
                          <Info aria-hidden size={16} className="mt-0.5 shrink-0" />
                          {subject.note}
                        </p>
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
