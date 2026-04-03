import HeroSection from './home/HeroSection';
import StartHereSection from './home/StartHereSection';
import WhatIsNASection from './home/WhatIsNASection';
import WhatHappensSection from './home/WhatHappensSection';
import MeetingSection from './home/MeetingSection';
import LiteraturePreview from './home/LiteraturePreview';
import StoriesSection from './home/StoriesSection';
import CTASection from './home/CTASection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StartHereSection />
      <WhatIsNASection />
      <WhatHappensSection />
      <MeetingSection />
      <LiteraturePreview />
      <StoriesSection />
      <CTASection />
    </>
  );
}
