'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Sparkles, Globe, Sun, Moon } from 'lucide-react';
import { useLanguage } from '@/components/language-provider';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export function Navbar() {
  const { toggleLanguage, t, language } = useLanguage();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 w-full z-50"
    >
      <div className="mx-4 mt-4 sm:mx-6 lg:mx-8">
        <div className="max-w-6xl mx-auto glass-strong rounded-2xl px-6 h-16 flex items-center justify-between">
          {/* Animated Logo */}
          <a href="#" className="relative group">
            <span className="font-bold text-xl sm:text-2xl gradient-text">Cristian Higuita</span>
            <motion.div
              className="absolute -inset-2 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-lg blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              initial={false}
            />
          </a>

          {/* Navigation Links */}
          <div className="flex items-center gap-2 sm:gap-6">
            <NavLink href="#experience">{t.nav.experience}</NavLink>
            <NavLink href="#projects">{t.nav.projects}</NavLink>

            {/* Theme Toggle */}
            {mounted && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="relative overflow-hidden text-muted-foreground hover:text-foreground transition-colors group flex gap-2 items-center"
              >
                {theme === 'dark' ? (
                  <Moon className="w-4 h-4 text-primary group-hover:rotate-12 transition-transform" />
                ) : (
                  <Sun className="w-4 h-4 text-amber-500 group-hover:rotate-90 transition-transform" />
                )}
              </Button>
            )}

            {/* Language Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLanguage}
              className="relative overflow-hidden text-muted-foreground hover:text-foreground transition-colors group flex gap-2 items-center"
            >
              <Globe className="w-4 h-4 text-primary group-hover:animate-spin-slow" />
              <span className="font-semibold text-xs sm:text-sm">
                {language === 'es' ? 'ES' : 'EN'}
              </span>
            </Button>

            {/* CTA Button with shimmer */}
            <Button
              asChild
              size="sm"
              className="relative overflow-hidden bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-semibold shimmer-btn hidden sm:flex gap-2 shadow-lg shadow-primary/25"
            >
              <a href="https://wa.me/573007405481" target="_blank" rel="noopener noreferrer">
                <Sparkles className="w-4 h-4" />
                {t.nav.contact}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="relative text-sm sm:text-base text-foreground/80 hover:text-primary transition-colors duration-300 group py-2 font-medium"
    >
      {children}
      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-secondary group-hover:w-full transition-all duration-300" />
    </a>
  );
}
