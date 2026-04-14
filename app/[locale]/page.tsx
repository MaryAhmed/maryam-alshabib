import { useTranslations } from 'next-intl';
import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Certificates } from '@/components/sections/Certificates';
import { Skills } from '@/components/sections/Skills';
import { Projects } from '@/components/sections/Projects';
import { Contact } from '@/components/sections/Contact';

export default function HomePage() {
  const t = useTranslations('Hero');

  return (
    <>
      <Navbar />
      <main className="flex flex-col flex-1 items-center w-full pt-32 pb-16 px-6 overflow-x-hidden">
        <Hero translations={{
           title: t('title'),
           role: t('role'),
           subtitle: t('subtitle'),
           cta: t('cta'),
           viewProjects: t('viewProjects'),
           available: t('available')
        }} />
        
        <About />
        <Skills />
        <Projects />
        <Certificates />
        <Contact />
      </main>
      
      <footer className="w-full py-8 text-center text-sm text-muted-foreground border-t border-border/40">
        © {new Date().getFullYear()} Maryam Alshabib. All rights reserved.
      </footer>
    </>
  );
}
