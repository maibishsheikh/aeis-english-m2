import Image from 'next/image';
import { CheckCircle2, Sparkles } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import { parentHighlights } from '@/data/programme';
import graduatePortrait from '../../../public/images/graduate-portrait.jpg';

export default function ParentBenefits() {
  return (
    <section id="parents" aria-labelledby="parents-title" className="section overflow-hidden bg-mist">
      <div className="container-page grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative">
          <div aria-hidden className="absolute -inset-4 -z-0 rounded-[2.75rem] bg-linear-to-br from-lavender/60 to-transparent sm:-inset-6" />
          <div className="relative aspect-[4/4.4] overflow-hidden rounded-[2.25rem] shadow-lift sm:aspect-[4/3.8]">
            <Image
              src={graduatePortrait}
              alt="Confident student smiling in a graduation cap"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover object-[62%_center]"
            />
            <div aria-hidden className="absolute inset-0 bg-linear-to-t from-[#1a0947]/70 via-transparent to-transparent" />
            <div className="absolute inset-x-5 bottom-5 flex flex-wrap gap-2 sm:inset-x-7 sm:bottom-7">
              {['Understanding', 'Confidence', 'Progress'].map((word) => (
                <span
                  key={word}
                  className="rounded-full border border-white/30 bg-white/15 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md"
                >
                  {word}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <div>
          <SectionHeading
            id="parents-title"
            eyebrow="Why parents choose Intellia360"
            title="A Learning Experience Built Around Understanding, Confidence and Progress."
            description={
              <>
                <p>
                  At Intellia360, we believe that every child can develop stronger academic skills with the right
                  learning approach.
                </p>
                <p className="mt-4">
                  Our concept-based methodology combines mathematics, technology and interactive learning to make
                  preparation more meaningful and engaging.
                </p>
              </>
            }
          />
          <Reveal delay={0.15}>
            <p className="mt-8 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-ink">
              <Sparkles aria-hidden size={16} className="text-royal" /> We help students
            </p>
            <ul className="mt-4 divide-y divide-line overflow-hidden rounded-3xl border border-line bg-white shadow-card">
              {parentHighlights.map((item) => (
                <li key={item} className="flex items-center gap-4 px-5 py-4 text-[15px] font-semibold text-ink sm:px-6">
                  <CheckCircle2 aria-hidden size={22} className="shrink-0 text-royal" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
