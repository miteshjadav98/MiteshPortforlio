import { motion } from 'framer-motion';
import { Section } from '../layout/Section';
import { SpotlightCard } from '../ui/SpotlightCard';
import { SKILLS } from '../../data/constants';

export function Skills() {
  return (
    <Section
      id="skills"
      index="03"
      eyebrow="Capabilities"
      title="The stack behind the systems."
      subtitle="From LLM orchestration to infrastructure as code — everything needed to take AI from notebook to production."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {SKILLS.map((skillGroup, index) => {
          const Icon = skillGroup.icon;
          return (
            <motion.div
              key={skillGroup.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className={skillGroup.featured ? 'md:col-span-2 lg:col-span-2' : ''}
            >
              <SpotlightCard className="h-full p-6 sm:p-7">
                <div className="flex items-center gap-3.5 mb-5">
                  <div className="p-2.5 bg-white/[0.04] rounded-xl border border-white/10">
                    <Icon className="text-teal-300" size={20} />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">{skillGroup.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((item) => (
                    <span key={item} className="px-3 py-1.5 bg-white/[0.04] border border-white/[0.08] rounded-lg font-mono text-xs text-zinc-300 hover:text-white hover:border-teal-300/30 transition-colors">
                      {item}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
