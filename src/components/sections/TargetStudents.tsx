import Image from 'next/image';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import { audiences } from '@/data/programme';
import youngGraduate from '../../../public/images/young-graduate.jpg';

export default function TargetStudents() {
  return (
    <section id="who" aria-labelledby="who-title" className="section bg-white">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            id="who-title"
            eyebrow="Who is this programme for?"
            title="Designed for Every Step of the AEIS Journey"
            description="Our programme is designed for:"
          />
          <Reveal delay={0.1} className="relative mt-8">
            <div className="relative aspect-[4/3.6] overflow-hidden rounded-[2rem] shadow-lift">
              <Image
                src={youngGraduate}
                alt="Young primary school student smiling in a graduation cap and gown"
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 460px, 100vw"
                className="object-cover object-[50%_25%]"
              />
              <div aria-hidden className="absolute inset-0 bg-linear-to-t from-deep/50 via-transparent to-transparent" />
              <p className="absolute bottom-5 left-5 right-5 text-sm font-semibold text-white">
                Every learner starts from a different place. We start from theirs.
              </p>
            </div>
          </Reveal>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {audiences.map(({ icon: Icon, title, description }, i) => (
            <Reveal
              as="li"
              key={title}
              delay={(i % 2) * 0.1}
              className={i === audiences.length - 1 ? 'sm:col-span-2' : ''}
            >
              <article className="group flex h-full items-start gap-4 rounded-3xl border border-line bg-mist p-6 transition duration-300 hover:border-lavender hover:bg-white hover:shadow-lift">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white text-royal shadow-sm transition-colors group-hover:bg-royal group-hover:text-white">
                  <Icon aria-hidden size={22} strokeWidth={1.9} />
                </span>
                <div>
                  <h3 className="text-base font-bold text-ink">{title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-muted">{description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
