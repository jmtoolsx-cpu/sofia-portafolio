'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Sparkles, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/components/language-provider';

// Restore visual configuration for projects
const projectConfig = [
  {
    gradient: 'from-primary via-cyan-400 to-blue-500',
    featured: true,
  },
  {
    gradient: 'from-secondary via-purple-400 to-pink-500',
    featured: true,
  },
];

export function Projects() {
  const { t } = useLanguage();

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-40 right-20 w-72 h-72 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-40 left-20 w-96 h-96 rounded-full bg-secondary/5 blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="w-6 h-6 text-primary" />
            <span className="text-sm font-medium text-primary uppercase tracking-widest">{t.projects.label}</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-foreground">{t.projects.title} </span>
            <span className="gradient-text">{t.projects.titleHighlight}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            {t.projects.subtitle}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {t.projects.items.map((project, idx) => {
            const config = projectConfig[idx] || projectConfig[0];
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                viewport={{ once: true, margin: '-50px' }}
                className={config.featured ? 'md:col-span-2' : ''}
              >
                <div className="group relative h-full">
                  {/* Animated gradient border */}
                  <div className={`absolute -inset-px rounded-2xl bg-gradient-to-r ${config.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm`} />

                  <div className="relative glass rounded-2xl p-8 h-full border border-border group-hover:border-primary/20 transition-all duration-500 overflow-hidden">
                    {/* Gradient overlay on hover */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${config.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

                    {/* Content */}
                    <div className="relative z-10">
                      {/* Header */}
                      <div className="flex items-start justify-between mb-6">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-2xl font-bold text-foreground group-hover:gradient-text-static transition-all duration-300">
                              {project.name}
                            </h3>
                            {project.link && (
                              <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="opacity-0 group-hover:opacity-100 transition-all duration-300"
                              >
                                <ExternalLink className="w-5 h-5 text-primary hover:text-primary/80" />
                              </a>
                            )}
                          </div>
                          <Badge className={`bg-gradient-to-r ${config.gradient} text-white border-0`}>
                            {project.status}
                          </Badge>
                        </div>
                        <ArrowUpRight className="w-6 h-6 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </div>

                      {/* Description */}
                      <p className="text-muted-foreground mb-6 leading-relaxed">
                        {project.description}
                      </p>

                      {/* Tech Stack */}
                      <div className="mb-6">
                        <p className="text-xs text-muted-foreground font-semibold mb-3 uppercase tracking-widest">
                          {t.projects.techStack}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {project.tech && project.tech.map((tech) => (
                            <Badge
                              key={tech}
                              variant="outline"
                              className="border-border bg-secondary/5 hover:bg-secondary/10 hover:border-primary/30 transition-all duration-300"
                            >
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Highlights */}
                      <div>
                        <p className="text-xs text-muted-foreground font-semibold mb-3 uppercase tracking-widest">
                          {t.projects.highlights}
                        </p>
                        <div className="flex flex-wrap gap-4">
                          {project.highlights.map((highlight, i) => (
                            <div
                              key={i}
                              className="flex items-center gap-2 text-sm text-foreground"
                            >
                              <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${config.gradient}`} />
                              {highlight}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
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
