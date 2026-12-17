import Image from 'next/image';
import { CalendarCheck2, MessagesSquare, ShieldCheck } from 'lucide-react';
import Button from '@/components/ui/Button';
import Reveal from '@/components/ui/Reveal';
import EnquiryForm from '@/components/forms/EnquiryForm';
import ctaImage from '../../../public/images/cta-diploma.jpg';

const reassurances = [
  { icon: CalendarCheck2, text: 'Free demo to experience our teaching approach' },
  { icon: MessagesSquare, text: "Discuss your child's target level and timeline" },
  { icon: ShieldCheck, text: 'Honest guidance – no admission promises' },
];

export default function FinalCTA() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="on-dark bg-hero relative isolate overflow-hidden py-20 text-white sm:py-24 lg:py-28">
      <div aria-hidden className="absolute inset-0 -z-10">
        <Image
          src={ctaImage}
          alt=""
          fill
          placeholder="blur"
          sizes="100vw"
          className="object-cover object-center opacity-25 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-linear-to-r from-[#1a0947] via-[#2b0f73]/90 to-[#2b1a9a]/70" />
        <div className="absolute -left-20 top-1/3 size-96 rounded-full bg-[#7b4dff]/30 blur-[100px]" />
      </div>

      <div className="container-page grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-6 lg:pt-6">
          <span className="eyebrow text-lavender">
            <span aria-hidden className="h-px w-6 bg-lavender" /> Get started
          </span>
          <h2 id="contact-title" className="mt-4 text-balance text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl">
            Give Your Child a Confident Start Towards Singapore School Admission
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-white/80">
            Every successful learning journey begins with the right preparation.
          </p>
          <p className="mt-3 text-base leading-relaxed text-white/70 sm:text-lg">
            Help your child strengthen their foundations, develop problem-solving skills and approach AEIS preparation
            with greater confidence.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#enquiry" intent="demo" variant="light">
              Book a Free Demo
            </Button>
            <Button href="#enquiry" intent="counsellor" variant="outline-light" showArrow={false}>
              Speak to Our Academic Team
            </Button>
          </div>
          <ul className="mt-10 space-y-3 border-t border-white/15 pt-8">
            {reassurances.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-[15px] text-white/80">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/10 text-lavender ring-1 ring-white/15">
                  <Icon aria-hidden size={18} />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.15} className="lg:col-span-6">
          <div id="enquiry" className="scroll-mt-28 rounded-[2rem] bg-white p-6 text-ink shadow-float sm:p-9">
            <EnquiryForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
