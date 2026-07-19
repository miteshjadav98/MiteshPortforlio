import { motion } from 'framer-motion';
import { Section } from '../layout/Section';
import { SpotlightCard } from '../ui/SpotlightCard';
import { Badge } from '../ui/Card';
import { PROJECTS } from '../../data/constants';
import { ExternalLink, ArrowUpRight, Sparkles } from 'lucide-react';
import { Github } from '../ui/Icons';

export function Projects() {
  return (
    <Section
      id="projects"
      index="01"
      eyebrow="Selected Work"
      title="Projects with production DNA."
      subtitle="Multi-agent platforms, RAG pipelines, and AI products — designed, built, and deployed end-to-end."
    >
      <div className="space-y-6">
        {PROJECTS.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <SpotlightCard className="p-6 sm:p-8 md:p-10">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
                {/* Index + meta */}
                <div className="md:col-span-3 flex md:flex-col justify-between gap-4">
                  <span className="font-mono text-sm text-white/25">/{String(index + 1).padStart(2, '0')}</span>
                  <div className="flex md:flex-col gap-3 items-end md:items-start">
                    {project.flagship && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-400/10 border border-teal-300/25 text-teal-200 text-xs font-medium">
                        <Sparkles size={12} /> Flagship
                      </span>
                    )}
                    {project.demoUrl !== '#' && (
                      <span className="inline-flex items-center gap-1.5 text-xs text-emerald-300/90">
                        <span className="live-dot inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" /> Live in production
                      </span>
                    )}
                  </div>
                </div>

                {/* Body */}
                <div className="md:col-span-9">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white">{project.title}</h3>
                    <div className="flex gap-2 shrink-0">
                      {project.githubUrl !== '#' && (
                        <a href={project.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub repo" className="p-2 rounded-full border border-white/10 text-zinc-400 hover:text-white hover:border-white/30 transition-colors">
                          <Github size={16} />
                        </a>
                      )}
                      {project.demoUrl !== '#' && (
                        <a href={project.demoUrl} target="_blank" rel="noreferrer" aria-label="Live demo" className="p-2 rounded-full border border-white/10 text-zinc-400 hover:text-white hover:border-white/30 transition-colors">
                          <ArrowUpRight size={16} />
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="text-zinc-400 mb-5 max-w-3xl">{project.description}</p>

                  {project.highlights.length > 0 && (
                    <ul className="space-y-2 mb-6 max-w-3xl">
                      {project.highlights.map((h, i) => (
                        <li key={i} className="flex gap-3 text-sm text-zinc-400">
                          <span className="mt-[7px] h-1 w-1 rounded-full bg-teal-300/70 shrink-0" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="flex flex-wrap items-center gap-2">
                    {project.tech.map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
                    {project.demoUrl !== '#' && (
                      <a href={project.demoUrl} target="_blank" rel="noreferrer" className="ml-auto inline-flex items-center gap-1.5 text-sm text-teal-200 hover:text-white transition-colors">
                        Open demo <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
