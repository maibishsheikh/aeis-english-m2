import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import Introduction from '@/components/sections/Introduction';
import WhatIsAEIS from '@/components/sections/WhatIsAEIS';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import Curriculum from '@/components/sections/Curriculum';
import LearningJourney from '@/components/sections/LearningJourney';
import TargetStudents from '@/components/sections/TargetStudents';
import ParentBenefits from '@/components/sections/ParentBenefits';
import FAQ from '@/components/sections/FAQ';
import FinalCTA from '@/components/sections/FinalCTA';

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main" className="overflow-x-clip">
        <Hero />
        <Introduction />
        <WhatIsAEIS />
        <WhyChooseUs />
        <Curriculum />
        <LearningJourney />
        <TargetStudents />
        <ParentBenefits />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
