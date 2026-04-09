'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Link, usePathname } from '@/i18n/routing';
import { Moon, Sun, Globe } from 'lucide-react';
import { useThemeStore } from '@/store/themeStore';

export function Navbar() {
  const t = useTranslations('Navigation');
  const pathname = usePathname();
  const currentLocale = useLocale();
  const { theme, setTheme } = useThemeStore();

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-4xl rounded-full glass-panel px-6 py-3 flex items-center justify-between">
      <div className="font-bold text-xl tracking-tight text-gradient">
        <Link href="/">MA</Link>
      </div>

      <div className="hidden md:flex items-center space-x-6 rtl:space-x-reverse text-sm font-medium">
        <Link href="#about" className="hover:text-primary transition-colors">{t('about')}</Link>
        <Link href="#skills" className="hover:text-primary transition-colors">{t('skills')}</Link>
        <Link href="#projects" className="hover:text-primary transition-colors">{t('projects')}</Link>
        <Link href="#contact" className="hover:text-primary transition-colors">{t('contact')}</Link>
      </div>

      <div className="flex items-center gap-3">
        {/* Locale Switcher */}
        <Link 
          href={pathname} 
          locale={currentLocale === 'en' ? 'ar' : 'en'}
          className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          aria-label="Toggle Language"
        >
          <Globe className="w-5 h-5" />
        </Link>
        
        {/* Theme Switcher */}
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          aria-label="Toggle Theme"
        >
          {theme === 'dark' ? <Sun className="w-5 h-5 text-yellow-300" /> : <Moon className="w-5 h-5 text-slate-700" />}
        </button>
      </div>
    </nav>
  );
}
