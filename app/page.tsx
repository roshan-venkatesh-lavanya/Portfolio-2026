import { ProgressThread } from '@/src/components/ProgressThread';
import { PageShell } from '@/src/components/PageShell';
import { About } from '@/src/components/sections/About';
import { Achievements } from '@/src/components/sections/Achievements';
import { Contact } from '@/src/components/sections/Contact';
import { Education } from '@/src/components/sections/Education';
import { Experience } from '@/src/components/sections/Experience';
import { Flagship } from '@/src/components/sections/Flagship';
import { Gallery } from '@/src/components/sections/Gallery';
import { Hero } from '@/src/components/sections/Hero';
import { Lab } from '@/src/components/sections/Lab';
import { Prologue } from '@/src/components/sections/Prologue';
import { Skills } from '@/src/components/sections/Skills';
import { PersonJsonLd } from '@/src/components/PersonJsonLd';
import { Cinema } from '@/src/motion/Cinema';

/**
 * Home. The server always renders Quick View markup: the complete, static,
 * accessible site. <Cinema /> upgrades it on the client in cinema mode.
 */
export default function Home() {
  return (
    <PageShell skipToWork>
      <ProgressThread />
      <Cinema />
      <main id="main" tabIndex={-1}>
        <Prologue />
        <Hero />
        <About />
        <Skills />
        <Flagship />
        <Gallery />
        <Experience />
        <Achievements />
        <Education />
        <Lab />
        <Contact />
      </main>
      <PersonJsonLd />
    </PageShell>
  );
}
