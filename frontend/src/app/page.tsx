import { AboutSection } from '@/components/sections/AboutSection';
import { Collection } from '@/components/sections/Collection';
import { Contact } from '@/components/sections/Contact';
import { HeroSection } from '@/components/sections/HeroSection';
import { Markets } from '@/components/sections/Markets';
import { Quality } from '@/components/sections/Quality';
import { Resources } from '@/components/sections/Resources';

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <Collection />
      <Markets />
      <Quality />
      <Resources />
      <Contact />
    </main>
  );
}
