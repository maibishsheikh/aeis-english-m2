'use client';

import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import { journeySteps } from '@/data/programme';

const ease = [0.22, 1, 0.36, 1] as const;

export default function LearningJourney() {
  return (
    <section id="journey" aria-labelledby="journey-title" className="on-dark section bg-deep relative overflow-hidden text-white">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-linear-to-r from-transparent via-white/30 to-transparent" />
      <div className="container-page relative">
        <SectionHeading
          id="journey-title"
          align="center"
          tone="dark"
          eyebrow="How it works"
          title="A Structured Learning Journey"
          description="A clear, step-by-step pathway so students and parents always know what to focus on next."
        />

        <ol className="relative mt-16 grid gap-10 lg:grid-cols-5 lg:gap-6">
          {/* Connecting line: vertical on mobile, horizontal on desktop */}
          <motion.span
            aria-hidden
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.4, ease }}
            className="absolute bottom-10 left-7 top-7 w-px origin-top bg-linear-to-b from-lavender via-white/30 to-transparent lg:hidden"
          />
          <motion.span
            aria-hidden
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.4, ease }}
            className="absolute left-[10%] right-[10%] top-7 hidden h-px origin-left bg-linear-to-r from-lavender via-white/40 to-lavender/30 lg:block"
          />

          {journeySteps.map(({ icon: Icon, title, description }, i) => (
            <motion.li
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: 0.15 + i * 0.12, ease }}
              className="relative flex gap-5 lg:flex-col lg:items-center lg:gap-0 lg:text-center"
            >
              <div className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full bg-linear-to-br from-[#8b6bff] to-royal shadow-[0_0_0_6px_rgb(28_11_77),0_0_0_7px_rgb(255_255_255/0.18),0_14px_30px_-8px_rgb(106_60_240/0.9)]">
                <Icon aria-hidden size={22} strokeWidth={1.9} />
              </div>
              <div className="lg:mt-7">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-lavender">
                  Step {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-2 text-lg font-bold leading-snug">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/70">{description}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
