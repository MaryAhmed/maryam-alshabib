'use client';

import { useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ShieldCheck, X, GraduationCap } from 'lucide-react';
import { useState } from 'react';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 15 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, scale: 0.95, y: 15, transition: { duration: 0.3 } }
};

export function Certificates() {
  const t = useTranslations('Certificates');
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedCert, setSelectedCert] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  
  const certKeys = Array.from({ length: 21 }, (_, i) => String(i + 1));
  const filters = ['all', 'ai', 'programming', 'design', 'other'];

  const filteredCerts = certKeys.filter(key => {
    if (activeFilter === 'all') return true;
    return t(`items.${key}.filter`) === activeFilter;
  });

  const displayedCerts = showAll ? filteredCerts : filteredCerts.slice(0, 6);

  return (
    <section id="certificates" className="w-full max-w-6xl mx-auto py-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-gradient flex items-center gap-3">
            <Award className="w-8 h-8 text-primary" />
            {t('title')}
          </h2>
          <p className="text-muted-foreground max-w-2xl">{t('subtitle')}</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-12">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => {
              setActiveFilter(filter);
              setShowAll(false);
            }}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              activeFilter === filter 
                ? 'bg-primary text-primary-foreground shadow-[0_0_15px_rgba(var(--primary),0.3)]' 
                : 'bg-card/50 text-muted-foreground hover:bg-card hover:text-foreground border border-white/5'
            }`}
          >
            {t(`filters.${filter}`)}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div 
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {displayedCerts.map((key) => (
            <motion.div 
              key={key} 
              layout
              variants={itemVariants} 
              initial="hidden"
              animate="show"
              exit="exit"
              className="group relative h-full"
            >
               <div 
                 onClick={() => setSelectedCert(key)}
                 className="glass-panel-hover rounded-2xl h-full p-6 flex flex-col justify-between cursor-pointer border border-primary/10 hover:border-primary/30 transition-colors"
               >
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <span className="px-2.5 py-1 bg-secondary/10 text-secondary-foreground text-xs font-medium rounded-full">
                        {t(`items.${key}.category`)}
                      </span>
                    </div>
                    <h3 className="font-semibold text-lg line-clamp-2 leading-tight mb-2 group-hover:text-primary transition-colors">
                      {t(`items.${key}.title`)}
                    </h3>
                  </div>

                  <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground font-medium">
                     <GraduationCap className="w-4 h-4 opacity-70" />
                     {t(`items.${key}.provider`)}
                  </div>
               </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Show More / Show Less Button */}
      {filteredCerts.length > 6 && (
        <div className="mt-12 flex justify-center">
          <button 
            onClick={() => setShowAll(!showAll)}
            className="px-8 py-3 rounded-full border border-primary/30 bg-primary/5 hover:bg-primary/20 text-primary font-medium transition-all hover:scale-105 active:scale-95"
          >
            {showAll ? t('showLess') : t('showMore')}
          </button>
        </div>
      )}

      {/* Expansion Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
            onClick={() => setSelectedCert(null)}
          >
             <motion.div 
               initial={{ scale: 0.95, opacity: 0, y: 20 }}
               animate={{ scale: 1, opacity: 1, y: 0 }}
               exit={{ scale: 0.95, opacity: 0, y: 20 }}
               transition={{ type: "spring", stiffness: 300, damping: 30 }}
               onClick={(e) => e.stopPropagation()}
               className="relative w-full max-w-lg glass-panel rounded-3xl p-8 border border-primary/20 shadow-2xl"
             >
                <button 
                   onClick={() => setSelectedCert(null)}
                   className="absolute top-6 right-6 p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors bg-background/50 backdrop-blur-md"
                >
                   <X className="w-5 h-5" />
                </button>
                
                {/* Decorative Header */}
                <div className="w-16 h-16 rounded-2xl bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/40 via-primary/10 to-transparent flex items-center justify-center mb-6 border border-primary/20">
                   <Award className="w-8 h-8 text-primary" />
                </div>
      
                <h3 className="text-2xl font-bold mb-4 text-gradient leading-tight">{t(`items.${selectedCert}.title`)}</h3>
                
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3 bg-secondary/5 border border-secondary/10 p-3 rounded-xl">
                    <GraduationCap className="w-5 h-5 text-secondary" />
                    <div>
                      <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-0.5">Provider</p>
                      <p className="font-semibold">{t(`items.${selectedCert}.provider`)}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 bg-primary/5 border border-primary/10 p-3 rounded-xl">
                    <ShieldCheck className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-0.5">Category</p>
                      <p className="font-semibold">{t(`items.${selectedCert}.category`)}</p>
                    </div>
                  </div>
                </div>
             </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
