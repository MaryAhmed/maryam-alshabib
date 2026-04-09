'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const item = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6 } }
};

type Project = {
  title: string;
  image?: string;
  empty?: boolean;
};

export function Projects() {
  const t = useTranslations('Projects');

  const actualProjects = [
    { title: t('mirsallX'), image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80" },
    { title: t('nonOil'), image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80" },
    { title: t('movieBooking'), image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80" }
  ];

  // 3 actual + 3 empty placeholders = 6 cards total as requested
  const allProjects: Project[] = [
    ...actualProjects,
    { title: t('underEngineering'), empty: true },
    { title: t('underEngineering'), empty: true },
    { title: t('underEngineering'), empty: true }
  ];

  return (
    <section id="projects" className="w-full max-w-6xl mx-auto py-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-gradient">{t('title')}</h2>
          <p className="text-muted-foreground max-w-2xl">{t('subtitle')}</p>
        </div>
      </div>

      <motion.div 
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {allProjects.map((project, idx) => (
          <motion.div key={idx} variants={item} className="group relative">
             <div className={`glass-panel-hover rounded-3xl overflow-hidden h-80 flex flex-col ${project.empty ? 'border-primary/40 dark:border-primary/30 relative' : ''}`}>
                
                {project.empty && (
                   <div className="absolute inset-0 bg-primary/5 animate-pulse-slow"></div>
                )}

                <div className="h-48 overflow-hidden bg-muted relative">
                  {!project.empty ? (
                     <img 
                       src={project.image} 
                       alt={project.title} 
                       className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100" 
                     />
                  ) : (
                     <div className="w-full h-full flex items-center justify-center text-muted-foreground/50 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-muted via-background to-background">
                       <span className="font-mono text-sm opacity-50 block animate-pulse">Waiting for deploy...</span>
                     </div>
                  )}
                </div>

                <div className="flex-1 p-6 flex flex-col justify-between z-10 bg-card/50 backdrop-blur-md">
                   <h3 className="font-semibold text-lg line-clamp-2 leading-tight">{project.title}</h3>
                   <div className="flex items-center text-sm font-medium text-primary mt-2 group-hover:translate-x-1 transition-transform cursor-pointer">
                      {!project.empty ? t('viewProject') : t('stayTuned')}
                      <ArrowUpRight className="w-4 h-4 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                   </div>
                </div>
             </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
