import Image from 'next/image';
import { ArrowRight, Check, Lightbulb } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import { introPillars } from '@/data/programme';
import studyImage from '../../../public/images/student-studying.jpg';

export default function Introduction() {
  return (
    <section id="programme" aria-labelledby="programme-title" className="section relative overflow-hidden bg-white">
      <div className="container-page grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative order-2 lg:order-1">
          <div aria-hidden className="absolute -left-4 -top-4 h-3/4 w-3/4 rounded-[2.5rem] bg-lavender-soft sm:-left-6 sm:-top-6" />
          <div aria-hidden className="absolute -bottom-5 -right-3 size-28 rounded-[2rem] bg-[radial-gradient(circle,var(--color-lavender)_1.5px,transparent_1.5px)] bg-[length:14px_14px] opacity-80" />
          <div className="relative aspect-[4/3.4] overflow-hidden rounded-[2rem] shadow-lift">
            <Image
              src={studyImage}
              alt="Primary school student writing in a notebook at a desk with books"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover object-[55%_center]"
            />
          </div>
          <div className="absolute -bottom-6 left-5 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-lift sm:left-8">
            <span className="grid size-10 place-items-center rounded-xl bg-linear-to-br from-royal to-deep text-white">
              <Lightbulb aria-hidden size={19} />
            </span>
            <span className="text-sm font-bold text-ink">
              Concept-based learning
              <span className="block text-xs font-medium text-muted">Understanding before memorising</span>
            </span>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <SectionHeading
            id="programme-title"
            eyebrow="The Programme"
            title="Prepare Smarter. Build Stronger Foundations."
            description={
              <>
                <p>
                  Preparing for AEIS is more than practising examination questions. It is about understanding concepts,
                  developing language proficiency, applying mathematical reasoning and learning to solve problems
                  independently.
                </p>
                <p className="mt-4">
                  At Intellia360, we combine concept-based learning, structured practice and personalised academic
                  support to help students prepare with clarity and confidence.
                </p>
              </>
            }
          />
          <Reveal delay={0.15}>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {introPillars.map((pillar) => (
                <li key={pillar} className="flex items-center gap-3 rounded-2xl border border-line bg-mist px-4 py-3.5">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-royal text-white">
                    <Check aria-hidden size={14} strokeWidth={3} />
                  </span>
                  <span className="text-[15px] font-semibold text-ink">{pillar}</span>
                </li>
              ))}
            </ul>
            <a
              href="#curriculum"
              className="group mt-8 inline-flex items-center gap-2 font-semibold text-royal hover:text-royal-dark"
            >
              See the curriculum
              <ArrowRight aria-hidden size={17} className="transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
