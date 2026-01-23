'use client';

import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, Zap, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/components/language-provider';

// Define static visual properties
const experienceConfig = [
  {
    icon: TrendingUp,
    gradient: 'from-primary to-cyan-400',
  },
  {
    icon: Zap,
    gradient: 'from-secondary to-purple-400',
  },
];

export function Experience() {
  const { t } = useLanguage();

  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute inset-0 bg-dots opacity-50" />
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-secondary/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-foreground">{t.experience.title} </span>
            <span className="gradient-text">{t.experience.titleHighlight}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            {t.experience.subtitle}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {t.experience.items.map((item, idx) => {
            const config = experienceConfig[idx] || experienceConfig[0];
            const Icon = config.icon;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.15, ease: [0.22, 1, 0.36, 1] }}
                viewport={{ once: true, margin: '-50px' }}
              >
                <div className="group relative h-full">
                  {/* Gradient border on hover */}
                  <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-primary/0 via-primary/0 to-secondary/0 group-hover:from-primary/50 group-hover:via-secondary/50 group-hover:to-tertiary/50 transition-all duration-500 opacity-0 group-hover:opacity-100 blur-sm" />

                  <div className="relative glass rounded-2xl p-8 h-full border border-border group-hover:border-primary/20 transition-all duration-500">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-6">
                      <div className={`p-4 rounded-xl bg-gradient-to-br ${config.gradient} shadow-lg`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <ArrowUpRight className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold text-foreground mb-1">
                      {item.role}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">{item.company}</p>

                    <p className="text-lg font-semibold gradient-text-static mb-4">
                      {item.highlight}
                    </p>

                    {item.rating && (
                      <div className="mb-4">
                        <Badge className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20">
                          ⭐Rating: {item.rating}
                        </Badge>
                      </div>
                    )}

                    <p className="text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
