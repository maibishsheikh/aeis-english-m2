'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, GraduationCap, School, Sparkles } from 'lucide-react';
import Button from '@/components/ui/Button';
import heroImage from '../../../public/images/hero-graduate.jpg';

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
});

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="on-dark bg-hero relative isolate overflow-hidden text-white">
      {/* Ambient glow */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[38%] size-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#b294ff]/30 blur-[110px] motion-safe:animate-glow" />
        <div className="absolute -left-40 top-24 size-[26rem] rounded-full bg-[#7b4dff]/25 blur-[100px]" />
        <div className="absolute -right-32 bottom-0 size-[28rem] rounded-full bg-[#4863ff]/30 blur-[110px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-[#22105c]/60 to-transparent" />
        {/* Orbit rings echoing the 360 mark */}
        <div className="absolute left-1/2 top-[58%] size-[44rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.07] max-sm:hidden" />
        <div className="absolute left-1/2 top-[58%] size-[62rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.05] max-md:hidden" />
      </div>

      <div className="container-page relative pt-28 sm:pt-32 xl:pt-36">
        <motion.p
          {...fadeUp(0.05)}
          className="mx-auto flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/90 backdrop-blur-md sm:text-[13px]"
        >
          <Sparkles aria-hidden size={14} className="text-lavender" />
          AEIS Exam Preparation Programme
        </motion.p>

        <h1
          id="hero-title"
          className="relative z-0 mt-6 select-none text-center text-[clamp(2.75rem,11.6vw,9.5rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.035em]"
        >
          <motion.span {...fadeUp(0.15)} className="text-gradient-light block">
             Future Focus
          </motion.span>
          <motion.span {...fadeUp(0.28)} className="text-gradient-light block">
            
          </motion.span>
        </h1>

        <div className="grid items-end gap-10 pb-12 xl:grid-cols-[1fr_auto_1fr] xl:gap-8 xl:pb-0">
          {/* Student photograph – sits in front of the headline */}
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.35, ease }}
            className="relative z-10 order-first mx-auto -mt-3 w-[min(80vw,340px)] sm:-mt-5 sm:w-[360px] xl:order-2 xl:-mt-12 xl:w-[400px]"
          >
            <div aria-hidden className="absolute -inset-6 -z-10 rounded-t-full bg-[#c9b8ff]/25 blur-3xl" />
            <div className="relative aspect-square w-full overflow-visible">
              <Image
                src={heroImage}
                alt="Smiling student in a graduation cap and gown holding up a rolled diploma"
                fill
                priority
                placeholder="blur"
                sizes="(min-width: 1280px) 400px, (min-width: 640px) 360px, 80vw"
                className="object-contain object-center"
              />
              {/* Subtle brand tint; the mask above fades the photo into the background */}
              <div aria-hidden className="absolute inset-0 bg-linear-to-b from-[#7b4dff]/15 via-transparent to-transparent mix-blend-multiply" />
            </div>
          </motion.div>

          {/* Left: supporting copy, CTAs, divider note */}
          <motion.div {...fadeUp(0.55)} className="relative z-20 text-center xl:order-1 xl:max-w-sm xl:self-end xl:pb-14 xl:text-left">
            <p className="text-balance text-xl font-bold leading-snug sm:text-2xl xl:text-[1.35rem]">
              Your Child&apos;s Journey to Singapore Schools Starts Here.
            </p>
            <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-white/75 xl:mx-0">
              Build stronger academic foundations, sharpen problem-solving skills and prepare with confidence for
              Singapore&apos;s AEIS admissions exercise.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row xl:flex-col xl:items-start">
              <Button href="#contact" intent="demo" variant="light">
                Book a Free Demo
              </Button>
              <Button href="#contact" intent="counsellor" variant="outline-light" showArrow={false}>
                Talk to an AEIS Counsellor
              </Button>
            </div>

            <div className="mx-auto mt-9 max-w-xl xl:mx-0">
              <div aria-hidden className="h-px w-full bg-linear-to-r from-white/40 via-white/20 to-transparent max-xl:via-white/40 max-xl:from-transparent max-xl:to-transparent" />
              <p className="mt-5 text-sm leading-relaxed text-white/70">
                Structured AEIS preparation designed to help international students develop academic confidence and
                achieve their learning goals.
              </p>
              <a
                href="#programme"
                className="group mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white"
              >
                Explore Programme
                <span className="grid size-7 place-items-center rounded-full bg-white/15 transition group-hover:translate-x-1 group-hover:bg-white/25">
                  <ArrowRight aria-hidden size={14} />
                </span>
              </a>
            </div>
          </motion.div>

          {/* Right: floating information card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.75, ease }}
            className="relative z-20 xl:order-3 xl:justify-self-end xl:self-end xl:pb-14"
          >
            <motion.aside
              aria-label="Programme levels"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1.6 }}
              className="mx-auto max-w-md rounded-[1.75rem] bg-white p-6 text-ink shadow-float sm:p-7 xl:w-[330px]"
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-royal">Programme levels</p>
              <h2 className="mt-2 text-lg font-extrabold uppercase leading-tight tracking-tight">
                Primary &amp; Secondary
                <br />
                AEIS Preparation
              </h2>
              <ul className="mt-5 space-y-3">
                <li className="flex items-center gap-3 rounded-2xl bg-mist px-4 py-3">
                  <span className="grid size-9 place-items-center rounded-xl bg-white text-royal shadow-sm">
                    <School aria-hidden size={18} />
                  </span>
                  <span className="text-sm font-semibold">Primary 2 – Primary 5</span>
                </li>
                <li className="flex items-center gap-3 rounded-2xl bg-mist px-4 py-3">
                  <span className="grid size-9 place-items-center rounded-xl bg-white text-royal shadow-sm">
                    <GraduationCap aria-hidden size={18} />
                  </span>
                  <span className="text-sm font-semibold">Secondary 1 – Secondary 3</span>
                </li>
              </ul>
              <p className="mt-5 border-t border-line pt-4 text-[13px] leading-relaxed text-muted">
                Personalised academic preparation for your child&apos;s next learning journey.
              </p>
            </motion.aside>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
