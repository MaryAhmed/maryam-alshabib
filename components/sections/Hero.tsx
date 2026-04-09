'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import Image from 'next/image';

interface HeroProps {
  translations: {
    title: string;
    role: string;
    subtitle: string;
    cta: string;
    viewProjects: string;
    available: string;
  };
}

export function Hero({ translations }: HeroProps) {
  return (
    <section className="w-full max-w-5xl mx-auto flex flex-col-reverse lg:flex-row items-center justify-between gap-12 mt-12">
      
      {/* Text Content */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-start"
      >
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-sm font-medium text-primary mb-6"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
          </span>
          {translations.available}
        </motion.div>

        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
          <span className="block opacity-90">{translations.title}</span>
          <span className="text-gradient leading-tight">{translations.role}</span>
        </h1>
        
        <p className="text-lg text-muted-foreground max-w-xl mb-8 leading-relaxed">
          {translations.subtitle}
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <a href="#contact" className="group flex items-center justify-center gap-2 bg-foreground text-background px-8 py-4 rounded-full font-medium transition-all hover:scale-105 hover:bg-primary hover:text-primary-foreground">
            {translations.cta}
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </a>
          <a href="#projects" className="group flex items-center justify-center gap-2 glass-panel px-8 py-4 rounded-full font-medium transition-all hover:bg-card/80">
            {translations.viewProjects}
          </a>
        </div>
      </motion.div>

      {/* Image Content */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        className="relative w-72 h-72 lg:w-96 lg:h-96"
      >
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-primary to-secondary blur-2xl opacity-40 mix-blend-screen animate-pulse-slow"></div>
        <div className="relative w-full h-full rounded-3xl glass-panel p-2 shadow-2xl overflow-hidden border border-white/20 dark:border-white/10">
          <div className="w-full h-full rounded-2xl overflow-hidden bg-muted flex items-center justify-center">
             {/* Note: Placeholder until the actual image is given */}
             <div className="text-muted-foreground text-sm font-medium absolute z-10 drop-shadow-md">[Profile Image]</div>
             <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop" alt="Profile" className="object-cover w-full h-full opacity-60 dark:opacity-80" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
