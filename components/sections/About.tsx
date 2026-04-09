'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen } from 'lucide-react';

export function About() {
  const t = useTranslations('About');

  return (
    <section id="about" className="w-full max-w-5xl mx-auto py-24">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col md:flex-row gap-12 items-center"
      >
        <div className="flex-1 space-y-6">
          <h2 className="text-3xl font-bold tracking-tight text-gradient">{t('title')}</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {t('content')}
          </p>
          
          <div className="mt-8 space-y-4">
            <h3 className="text-xl font-semibold flex items-center gap-2">
              <GraduationCap className="text-primary w-6 h-6" />
              {t('education')}
            </h3>
            <div className="glass-panel p-6 rounded-2xl flex flex-col gap-2">
               <span className="font-medium text-lg">{t('kfu')}</span>
               <div className="flex items-start gap-2 text-muted-foreground text-sm">
                  <Award className="w-4 h-4 mt-0.5 shrink-0 text-secondary" />
                  <span>{t('highlights')}</span>
               </div>
            </div>
          </div>
        </div>
        
        {/* Decorative Element */}
        <div className="hidden lg:flex w-72 h-72 relative justify-center items-center">
            <div className="absolute inset-0 rounded-full border border-primary/20 animate-spin-slow"></div>
            <div className="absolute inset-4 rounded-full border border-secondary/30 animate-reverse-spin"></div>
            <BookOpen className="w-24 h-24 text-primary opacity-80" />
        </div>
      </motion.div>
    </section>
  );
}
