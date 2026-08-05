import { motion } from 'framer-motion';
import { Trophy, Award, Zap, GraduationCap, ArrowUpRight } from 'lucide-react';
import { Section } from '../layout/Section';
import { SpotlightCard } from '../ui/SpotlightCard';
import { ACHIEVEMENTS } from '../../data/constants';

const ICONS = { 1: Trophy, 2: Award, 3: Zap, 4: GraduationCap, 5: GraduationCap, 6: Zap, 7: GraduationCap };

export function Achievements() {
  return (
    <Section
      id="achievements"
      index="04"
      eyebrow="Proof"
      title="Certifications & recognition."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {ACHIEVEMENTS.map((achievement, index) => {
          const Icon = ICONS[achievement.id] ?? Trophy;
          const isLink = Boolean(achievement.url);
          const inner = (
            <SpotlightCard className="h-full p-6 group">
              <div className="flex items-start justify-between mb-4">
                <div className="p-2.5 bg-white/[0.04] rounded-xl border border-white/10">
                  <Icon className="text-amber-300" size={20} />
                </div>
                {isLink && (
                  <ArrowUpRight size={18} className="text-zinc-600 group-hover:text-teal-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
                )}
              </div>
              <h3 className="font-display font-bold text-white mb-1.5">{achievement.title}</h3>
              <p className="text-sm text-zinc-400 mb-4">{achievement.description}</p>
              <div className="flex items-center justify-between mt-auto">
                <span className="px-3 py-1 bg-amber-400/[0.08] border border-amber-300/20 rounded-full font-mono text-xs text-amber-200">
                  {achievement.achievement}
                </span>
                <span className="font-mono text-xs text-zinc-600">{achievement.year}</span>
              </div>
            </SpotlightCard>
          );

          return (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              {isLink ? (
                <a href={achievement.url} target="_blank" rel="noreferrer" className="block h-full">
                  {inner}
                </a>
              ) : (
                inner
              )}
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
