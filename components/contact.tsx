'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { MessageCircle, Mail, Heart } from 'lucide-react';
import { useLanguage } from '@/components/language-provider';

export function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Aurora background */}
      <div className="absolute inset-0 aurora-bg" />
      <div className="absolute inset-0 bg-background/80" />

      {/* Top border */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, margin: '-100px' }}
          className="glass rounded-3xl p-12 border border-border relative overflow-hidden group"
        >
          {/* Glass shine effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

          <div className="relative z-10">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              <span className="text-foreground">{t.contact.title} </span>
              <span className="gradient-text">{t.contact.titleHighlight}</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              {t.contact.description}
            </p>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                asChild
                size="lg"
                className="relative overflow-hidden bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-bold h-14 px-8 text-lg shadow-xl shadow-primary/30"
              >
                <a
                  href="https://wa.me/573246287065"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3"
                >
                  <MessageCircle className="w-6 h-6" />
                  {t.contact.cta}
                </a>
              </Button>
            </motion.div>

            {/* Social Links */}
            <div className="mt-12 flex justify-center gap-6">
              <a
                href="mailto:anamarulanda8@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 glass rounded-full hover:bg-muted transition-colors group/icon border border-border"
                aria-label="Email"
              >
                <Mail className="w-6 h-6 text-muted-foreground group-hover/icon:text-primary transition-colors" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <footer className="mt-20 text-sm text-muted-foreground">
          <p className="flex items-center justify-center gap-2">
            {t.contact.footer} <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" /> {t.contact.by}
          </p>
          <p className="mt-2 text-xs opacity-50">
            &copy; {new Date().getFullYear()} {t.contact.rights}
          </p>
        </footer>
      </div>
    </section>
  );
}
