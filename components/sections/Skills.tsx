'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Code2, MonitorPlay, BrainCircuit, Database, LineChart } from 'lucide-react';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export function Skills() {
  const t = useTranslations('Skills');

  const skillCategories = [
    {
      title: t('webDev'),
      icon: <Code2 className="w-6 h-6 text-primary" />,
      skills: ['HTML', 'CSS', 'JavaScript', 'React', 'FastAPI', 'ASP.NET', 'PHP', 'Bootstrap', 'Git', 'C#']
    },
    {
      title: t('uiux'),
      icon: <MonitorPlay className="w-6 h-6 text-primary" />,
      skills: ['UI/UX Design', 'Wireframing', 'Prototyping', 'Figma', 'Framer']
    },
    {
      title: t('aiData'),
      icon: <BrainCircuit className="w-6 h-6 text-secondary" />,
      skills: ['Machine Learning', 'Deep Learning', 'Data Analysis', 'Artificial Intelligence']
    },
    {
      title: t('core'),
      icon: <Database className="w-6 h-6 text-secondary" />,
      skills: ['Python', 'Java', 'C++', 'Oracle SQL', 'Firebase']
    },
    {
      title: t('soft'),
      icon: <LineChart className="w-6 h-6 text-primary" />,
      skills: ['Leadership', 'Critical Thinking', 'Mentoring', 'Teamwork']
    }
  ];

  return (
    <section id="skills" className="w-full max-w-5xl mx-auto py-24">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-gradient">{t('title')}</h2>
        <p className="text-muted-foreground">{t('subtitle')}</p>
      </div>

      <motion.div 
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {skillCategories.map((category, idx) => (
          <motion.div key={idx} variants={item} className="glass-panel-hover p-6 rounded-3xl flex flex-col h-full">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-muted rounded-2xl">
                {category.icon}
              </div>
              <h3 className="font-semibold text-lg">{category.title}</h3>
            </div>
            
            <div className="flex flex-wrap gap-2 mt-auto">
              {category.skills.map(skill => (
                <span key={skill} className="px-3 py-1 text-xs font-medium bg-background border border-border rounded-full text-foreground/80 hover:border-primary/50 transition-colors">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
