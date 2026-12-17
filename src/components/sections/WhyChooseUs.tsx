import FeatureCard from '@/components/ui/FeatureCard';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import { features } from '@/data/programme';

export default function WhyChooseUs() {
  return (
    <section id="about" aria-labelledby="about-title" className="section bg-white">
      <div className="container-page">
        <SectionHeading
          id="about-title"
          align="center"
          eyebrow="Why Intellia360"
          title="What Makes Intellia360 Different?"
          description="A considered learning approach that puts understanding, structure and steady progress at the centre of AEIS preparation."
        />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {features.map((feature, i) => (
            <Reveal as="li" key={feature.title} delay={(i % 3) * 0.1}>
              <FeatureCard {...feature} index={i} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
