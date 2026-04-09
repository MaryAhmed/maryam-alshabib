'use client';

import { useTranslations } from 'next-intl';
import { useForm, ValidationError } from '@formspree/react';
import { motion } from 'framer-motion';
import { Mail, Send } from 'lucide-react';

const GithubIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.12-.34 6.4-1.54 6.4-6.98 0-1.54-.5-2.8-1.4-3.8.14-.36.6-1.8-.14-3.75 0 0-1.12-.36-3.67 1.34a12.8 12.8 0 0 0-6.6 0C5.9 2.1 4.78 2.46 4.78 2.46c-.74 1.95-.28 3.39-.14 3.75C3.74 7.2 3.24 8.46 3.24 10c0 5.42 3.26 6.62 6.38 6.96C8.82 17.3 8.36 18.24 8.36 19.4V22" />
    <path d="M8 19c-3 1-4-1-5-2" />
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export function Contact() {
  const t = useTranslations('Contact');
  const [state, handleSubmit] = useForm('maqlkzjp'); // Actual Formspree endpoint from requirements

  return (
    <section id="contact" className="w-full max-w-5xl mx-auto py-24 mb-12">
      <div className="glass-panel rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
        
        {/* Glow effect */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/20 rounded-full blur-[80px] translate-y-1/3 -translate-x-1/3"></div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Info Side */}
          <div className="flex flex-col justify-between">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-gradient">{t('title')}</h2>
              <p className="text-lg text-muted-foreground max-w-md">
                {t('subtitle')}
              </p>
            </div>
            
            <div className="space-y-6 mt-12 lg:mt-0">
               <a href="mailto:maryam.a.alshabib@outlook.com" className="flex items-center gap-4 text-foreground hover:text-primary transition-colors">
                  <div className="w-12 h-12 rounded-full glass-panel flex items-center justify-center bg-background/50">
                     <Mail className="w-5 h-5" />
                  </div>
                  <span className="font-medium text-lg">maryam.a.alshabib@outlook.com</span>
               </a>
               <a href="https://github.com/MaryAhmed" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-foreground hover:text-primary transition-colors">
                  <div className="w-12 h-12 rounded-full glass-panel flex items-center justify-center bg-background/50">
                     <GithubIcon className="w-5 h-5" />
                  </div>
                  <span className="font-medium text-lg">github.com/MaryAhmed</span>
               </a>
               <a href="https://www.linkedin.com/in/maryam-alshabib/" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-foreground hover:text-primary transition-colors">
                  <div className="w-12 h-12 rounded-full glass-panel flex items-center justify-center bg-background/50">
                     <LinkedinIcon className="w-5 h-5" />
                  </div>
                  <span className="font-medium text-lg">linkedin.com/in/maryam-alshabib</span>
               </a>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-background/80 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-border mt-8 lg:mt-0">
            {state.succeeded ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12"
              >
                <div className="w-16 h-16 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-4">
                  <Send className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold">{t('success')}</h3>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 flex flex-col">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">{t('name')}</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    required
                    className="w-full bg-muted/50 border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">{t('email')}</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    required
                    className="w-full bg-muted/50 border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                  <ValidationError prefix="Email" field="email" errors={state.errors} className="text-destructive text-sm mt-1" />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">{t('message')}</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    className="w-full bg-muted/50 border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                  ></textarea>
                  <ValidationError prefix="Message" field="message" errors={state.errors} className="text-destructive text-sm mt-1" />
                </div>

                <button 
                  type="submit" 
                  disabled={state.submitting}
                  className="w-full bg-foreground text-background font-medium rounded-xl px-6 py-4 flex items-center justify-center gap-2 transition-all hover:bg-primary hover:text-primary-foreground disabled:opacity-70 disabled:cursor-not-allowed mt-2"
                >
                  {state.submitting ? t('sending') : t('send')}
                  {!state.submitting && <Send className="w-4 h-4" />}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
