'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { MessageCircle, ArrowRight, Download, ChevronDown, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLanguage } from '@/components/language-provider';

// Pre-generated particle data to avoid hydration mismatch
const particleData = [
  { left: 5, top: 10, xOffset: 8, duration: 4.2, delay: 0.3 },
  { left: 15, top: 25, xOffset: -5, duration: 3.5, delay: 1.2 },
  { left: 25, top: 45, xOffset: 3, duration: 4.8, delay: 0.8 },
  { left: 35, top: 15, xOffset: -8, duration: 3.2, delay: 1.5 },
  { left: 45, top: 60, xOffset: 6, duration: 4.5, delay: 0.5 },
  { left: 55, top: 30, xOffset: -3, duration: 3.8, delay: 1.8 },
  { left: 65, top: 70, xOffset: 9, duration: 4.1, delay: 0.2 },
  { left: 75, top: 20, xOffset: -7, duration: 3.6, delay: 1.1 },
  { left: 85, top: 50, xOffset: 4, duration: 4.7, delay: 0.9 },
  { left: 95, top: 35, xOffset: -6, duration: 3.3, delay: 1.6 },
  { left: 10, top: 80, xOffset: 7, duration: 4.3, delay: 0.4 },
  { left: 20, top: 55, xOffset: -4, duration: 3.9, delay: 1.3 },
  { left: 30, top: 85, xOffset: 5, duration: 4.6, delay: 0.7 },
  { left: 40, top: 40, xOffset: -9, duration: 3.4, delay: 1.9 },
  { left: 50, top: 75, xOffset: 2, duration: 4.4, delay: 0.1 },
  { left: 60, top: 5, xOffset: -2, duration: 3.7, delay: 1.4 },
  { left: 70, top: 90, xOffset: 10, duration: 4.9, delay: 0.6 },
  { left: 80, top: 65, xOffset: -10, duration: 3.1, delay: 1.7 },
  { left: 90, top: 8, xOffset: 1, duration: 5.0, delay: 1.0 },
  { left: 98, top: 95, xOffset: -1, duration: 3.0, delay: 0.0 },
];

// Floating particles component (client-only rendered)
function FloatingParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particleData.map((particle, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full"
          style={{
            background: i % 3 === 0 ? '#06b6d4' : i % 3 === 1 ? '#8b5cf6' : '#ec4899',
            left: `${particle.left}%`,
            top: `${particle.top}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, particle.xOffset, 0],
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

// Animated gradient orbs
function GradientOrbs() {
  return (
    <>
      <motion.div
        className="absolute top-20 right-10 w-[500px] h-[500px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.15) 0%, transparent 70%)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%)',
        }}
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 4,
        }}
      />
      <motion.div
        className="absolute top-1/2 left-1/3 w-[400px] h-[400px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(236, 72, 153, 0.1) 0%, transparent 70%)',
        }}
        animate={{
          scale: [1, 1.3, 1],
          x: [0, 50, 0],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
      />
    </>
  );
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' as const },
  },
};

export function Hero() {
  const [mounted, setMounted] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-28 pb-12 overflow-hidden bg-grid">
      {/* Background effects */}
      <GradientOrbs />
      {mounted && <FloatingParticles />}

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-5xl w-full text-center relative z-10"
      >
        {/* Profile Image with rotating gradient ring */}
        <motion.div variants={itemVariants} className="mb-10 flex justify-center">
          <div className="relative">
            {/* Rotating gradient ring */}
            <motion.div
              className="absolute -inset-2 rounded-full bg-gradient-to-r from-primary via-secondary to-tertiary"
              style={{ padding: '3px' }}
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            />
            {/* Profile container */}
            <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden border-4 border-background">
              <Image
                src="/profile.png"
                alt="Cristian Higuita"
                fill
                className="object-cover"
                priority
              />
            </div>
            {/* Glow effect */}
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-secondary/20 to-tertiary/20 rounded-full blur-2xl -z-10" />
          </div>
        </motion.div>

        {/* Welcome Badge */}
        <motion.div variants={itemVariants} className="mb-8">
          <span className="inline-flex items-center gap-2 px-5 py-2.5 glass rounded-full text-sm font-medium border border-primary/30">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="gradient-text-static">{t.hero.welcome}</span>
          </span>
        </motion.div>

        {/* Main Title - Role */}
        <motion.h1
          variants={itemVariants}
          className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 leading-tight text-balance"
        >
          <span className="text-foreground">{t.hero.role.commercial}</span>
          <span className="text-muted-foreground mx-2">{t.hero.role.and}</span>
          <br className="hidden sm:block" />
          <span className="gradient-text">{t.hero.role.developer}</span>
        </motion.h1>

        {/* Quote */}
        <motion.div
          variants={itemVariants}
          className="mb-12"
        >
          <p className="text-sm sm:text-base font-medium italic">
            <span className="gradient-text-static">{t.hero.motto}</span>
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center flex-wrap"
        >
          <Button
            asChild
            size="lg"
            className="relative overflow-hidden bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-semibold shimmer-btn shadow-xl shadow-primary/30 hover:shadow-2xl hover:shadow-primary/40 transition-all duration-300 hover:-translate-y-1"
          >
            <a href="#projects" className="flex items-center gap-2">
              {t.hero.buttons.projects}
              <ArrowRight className="w-4 h-4" />
            </a>
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
