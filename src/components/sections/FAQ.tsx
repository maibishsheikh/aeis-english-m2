'use client';

import { useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircleQuestion, Minus, Plus } from 'lucide-react';
import Button from '@/components/ui/Button';
import SectionHeading from '@/components/ui/SectionHeading';
import { faqs } from '@/data/programme';

export default function FAQ() {
  const [active, setActive] = useState<number | null>(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();

  // WAI-ARIA accordion keyboard support: arrows, Home and End move between headers.
  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    const last = faqs.length - 1;
    const target =
      event.key === 'ArrowDown' ? (index === last ? 0 : index + 1)
      : event.key === 'ArrowUp' ? (index === 0 ? last : index - 1)
      : event.key === 'Home' ? 0
      : event.key === 'End' ? last
      : null;
    if (target === null) return;
    event.preventDefault();
    buttons.current[target]?.focus();
  };

  return (
    <section id="faqs" aria-labelledby="faq-title" className="section bg-white">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              id="faq-title"
              eyebrow="FAQs"
              title="Frequently Asked Questions"
              description="Clear answers for families exploring AEIS preparation. Always refer to official MOE and SEAB sources for the latest requirements."
            />
            <div className="mt-8 rounded-3xl bg-mist p-6 sm:p-7">
              <span className="grid size-11 place-items-center rounded-2xl bg-white text-royal shadow-sm">
                <MessageCircleQuestion aria-hidden size={21} />
              </span>
              <p className="mt-4 text-lg font-bold text-ink">Still have questions?</p>
              <p className="mt-1 text-[15px] leading-relaxed text-muted">
                Our academic team can talk you through levels, preparation timelines and next steps.
              </p>
              <Button href="#contact" intent="counsellor" size="md" className="mt-5">
                Talk to an AEIS Counsellor
              </Button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ul className="space-y-3">
            {faqs.map((faq, i) => {
              const open = active === i;
              const buttonId = `${baseId}-q${i}`;
              const panelId = `${baseId}-a${i}`;
              return (
                <li
                  key={faq.q}
                  className={`rounded-3xl border transition-colors duration-300 ${
                    open ? 'border-lavender bg-mist' : 'border-line bg-white hover:border-[#d6ccf5]'
                  }`}
                >
                  <h3>
                    <button
                      ref={(el) => {
                        buttons.current[i] = el;
                      }}
                      id={buttonId}
                      type="button"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setActive(open ? null : i)}
                      onKeyDown={(event) => onKeyDown(event, i)}
                      className="flex w-full items-center justify-between gap-5 rounded-3xl px-5 py-5 text-left text-base font-bold text-ink sm:px-7 sm:text-[17px]"
                    >
                      <span className="flex items-baseline gap-4">
                        <span aria-hidden className="text-sm font-bold tabular-nums text-royal">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        {faq.q}
                      </span>
                      <span
                        aria-hidden
                        className={`grid size-9 shrink-0 place-items-center rounded-full transition-colors ${
                          open ? 'bg-royal text-white' : 'bg-lavender-soft text-royal'
                        }`}
                      >
                        {open ? <Minus size={17} /> : <Plus size={17} />}
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-6 text-[15px] leading-relaxed text-muted sm:pl-[4.25rem] sm:pr-16">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
