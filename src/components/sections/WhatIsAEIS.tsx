import { Info } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import { aeisLevels } from '@/data/programme';

export default function WhatIsAEIS() {
  return (
    <section id="aeis" aria-labelledby="aeis-title" className="section relative overflow-hidden bg-mist">
      <div aria-hidden className="pointer-events-none absolute -right-40 top-10 size-96 rounded-full bg-lavender/40 blur-3xl" />
      <div className="container-page relative">
        <SectionHeading
          id="aeis-title"
          align="center"
          eyebrow="What is AEIS?"
          title="Understanding the AEIS Examination"
          description="The Admissions Exercise for International Students (AEIS) is a Singapore Ministry of Education admissions exercise for international students seeking entry into government primary and secondary schools."
        />

        <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2">
          {aeisLevels.map(({ icon: Icon, title, description, levels }, i) => (
            <Reveal key={title} delay={i * 0.12}>
              <article className="group relative h-full overflow-hidden rounded-[2rem] border border-line bg-white p-8 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift motion-reduce:hover:translate-y-0 sm:p-10">
                <div aria-hidden className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-royal via-[#8b6bff] to-[#4863ff]" />
                <div className="flex items-center gap-4">
                  <span className="grid size-14 place-items-center rounded-2xl bg-lavender-soft text-royal transition-colors group-hover:bg-royal group-hover:text-white">
                    <Icon aria-hidden size={26} strokeWidth={1.8} />
                  </span>
                  <div>
                    <h3 className="text-xl font-extrabold tracking-tight text-ink sm:text-2xl">{title}</h3>
                    <p className="text-sm font-medium text-muted">{levels.length} admission levels</p>
                  </div>
                </div>
                <p className="mt-5 text-[15px] leading-relaxed text-muted">{description}</p>
                <ul className="mt-6 flex flex-wrap gap-2.5" aria-label={`${title} levels`}>
                  {levels.map((level) => (
                    <li
                      key={level}
                      className="rounded-full border border-lavender bg-lavender-soft/60 px-4 py-2 text-sm font-semibold text-deep"
                    >
                      {level}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div
            role="note"
            className="mx-auto mt-8 flex max-w-5xl items-start gap-3 rounded-2xl border border-[#d9d0f7] bg-white/70 px-5 py-4 text-sm leading-relaxed text-muted backdrop-blur"
          >
            <Info aria-hidden size={18} className="mt-0.5 shrink-0 text-royal" />
            <p>
              <strong className="font-semibold text-ink">Important: </strong>
              Eligibility, assessment requirements and placement depend on the official Singapore MOE process and
              applicable criteria.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
