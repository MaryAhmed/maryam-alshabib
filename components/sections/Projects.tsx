'use client';

import { useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';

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

const images = [
  "https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=800&q=80", // 1. Courier delivery van/package handling
  "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80", // 2. Financial chart
  "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80", // 3. Cinema seats
  "/php-4.png?v=1", // 4. Florist online store
  "/train-1.png?v=1", // 5. Train System (Local UI screenshot)
  "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?w=800&q=80", // 6. Hospital reception dashboard / tech
  "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=800&q=80", // 7. Film / clapperboard
  "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80", // 8. Emergency Mobile UI
  "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80"  // 9. Classroom management system
];

const projectGallery: Record<string, string[]> = {
  '4': [
    "/php-1.png?v=1",
    "/php-2.png?v=1",
    "/php-3.png?v=1",
    "/php-4.png?v=1",
    "/php-5.png?v=1"
  ],
  '5': [
    "/train-1.png?v=1",
    "/train-2.png?v=1",
    "/train-3.png?v=1",
    "/train-4.png?v=1",
    "/train-5.png?v=1"
  ]
};

export function Projects() {
  const t = useTranslations('Projects');
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const projectKeys = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      setCurrentImageIndex(0);
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedProject]);

  const activeGallery = selectedProject ? (projectGallery[selectedProject] || [images[parseInt(selectedProject) - 1]]) : [];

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
        {projectKeys.map((key) => {
          const image = images[parseInt(key) - 1];
          return (
            <motion.div key={key} variants={item} className="group relative">
               <div 
                 onClick={() => setSelectedProject(key)}
                 className="glass-panel-hover rounded-3xl overflow-hidden h-80 flex flex-col cursor-pointer"
               >
                  <div className="h-48 overflow-hidden bg-muted relative">
                    <img 
                      src={image} 
                      alt={t(`items.${key}.title`)} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100" 
                    />
                  </div>
  
                  <div className="flex-1 p-6 flex flex-col justify-between z-10 bg-card/50 backdrop-blur-md">
                     <h3 className="font-semibold text-lg line-clamp-2 leading-tight">{t(`items.${key}.title`)}</h3>
                     <div className="flex items-center text-sm font-medium text-primary mt-2 group-hover:translate-x-1 transition-transform">
                        {t('viewProject')}
                        <ArrowUpRight className="w-4 h-4 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                     </div>
                  </div>
               </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
             <motion.div 
               initial={{ scale: 0.95, opacity: 0, y: 20 }}
               animate={{ scale: 1, opacity: 1, y: 0 }}
               exit={{ scale: 0.95, opacity: 0, y: 20 }}
               transition={{ type: "spring", stiffness: 300, damping: 30 }}
               onClick={(e) => e.stopPropagation()}
               className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-panel rounded-3xl p-6 md:p-8"
             >
                <button 
                   onClick={() => setSelectedProject(null)}
                   className="absolute top-4 right-4 md:top-6 md:right-6 p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors z-10 bg-background/50 backdrop-blur-md"
                   aria-label={t('close')}
                >
                   <X className="w-5 h-5" />
                </button>
                
                <div className="mb-6 h-48 sm:h-72 rounded-2xl overflow-hidden relative group">
                  <AnimatePresence mode="wait">
                    <motion.img 
                      key={currentImageIndex}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      src={activeGallery[currentImageIndex]} 
                      alt={t(`items.${selectedProject}.title`)} 
                      className="w-full h-full object-cover" 
                    />
                  </AnimatePresence>
                  
                  {activeGallery.length > 1 && (
                    <>
                      <button 
                        onClick={() => setCurrentImageIndex(prev => prev === 0 ? activeGallery.length - 1 : prev - 1)} 
                        className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 sm:p-2 bg-black/40 text-white rounded-full opacity-0 group-hover:opacity-100 transition-all backdrop-blur-md hover:bg-black/70 hover:scale-105"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button 
                        onClick={() => setCurrentImageIndex(prev => prev === activeGallery.length - 1 ? 0 : prev + 1)} 
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 sm:p-2 bg-black/40 text-white rounded-full opacity-0 group-hover:opacity-100 transition-all backdrop-blur-md hover:bg-black/70 hover:scale-105"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                         {activeGallery.map((_, idx) => (
                           <div key={idx} className={`w-1.5 h-1.5 transition-colors rounded-full ${idx === currentImageIndex ? 'bg-white' : 'bg-white/40'}`} />
                         ))}
                      </div>
                    </>
                  )}
                </div>
      
                <h3 className="text-2xl md:text-3xl font-bold mb-2 text-gradient leading-tight">{t(`items.${selectedProject}.title`)}</h3>
                <p className="text-primary font-medium mb-4">{t('rolePrefix')} {t(`items.${selectedProject}.role`)}</p>
                <p className="text-muted-foreground text-sm md:text-base mb-6 leading-relaxed bg-background/50 p-4 rounded-xl border border-white/5">{t(`items.${selectedProject}.description`)}</p>
      
                <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
                   <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                   {t('highlights')}
                </h4>
                <ul className="space-y-3 mb-8 text-sm md:text-base text-foreground/80 list-none ml-2">
                   <li className="relative pl-6 before:content-[''] before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:bg-primary/50 before:rounded-sm">
                     {t(`items.${selectedProject}.h1`)}
                   </li>
                   <li className="relative pl-6 before:content-[''] before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:bg-primary/50 before:rounded-sm">
                     {t(`items.${selectedProject}.h2`)}
                   </li>
                   <li className="relative pl-6 before:content-[''] before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:bg-primary/50 before:rounded-sm">
                     {t(`items.${selectedProject}.h3`)}
                   </li>
                </ul>
      
                <h4 className="font-semibold text-lg mb-4 flex items-center gap-2">
                   <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                   {t('techStack')}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {t(`items.${selectedProject}.tech`).split(', ').map(tech => (
                    <span key={tech} className="px-3 py-1 bg-secondary/10 border border-secondary/20 text-secondary-foreground text-xs md:text-sm font-medium rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
             </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
