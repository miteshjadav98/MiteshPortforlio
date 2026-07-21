import { motion } from 'framer-motion';
import { Section } from '../layout/Section';
import { SpotlightCard } from '../ui/SpotlightCard';
import { EXPERIENCE, EDUCATION } from '../../data/constants';
import { Building2, GraduationCap } from 'lucide-react';

const ACCENTS = {
  teal: { text: 'text-teal-300', border: 'border-teal-300/25', bg: 'bg-teal-400/10' },
  indigo: { text: 'text-indigo-300', border: 'border-indigo-300/25', bg: 'bg-indigo-400/10' },
  sky: { text: 'text-sky-300', border: 'border-sky-300/25', bg: 'bg-sky-400/10' },
  amber: { text: 'text-amber-300', border: 'border-amber-300/25', bg: 'bg-amber-400/10' },
};

export function Experience() {
  return (
    <Section
      id="experience"
      index="02"
      eyebrow="Experience"
      title="Five years. Four Fortune-500 AI rollouts."
      subtitle={`${EXPERIENCE.role} at ${EXPERIENCE.company} — ${EXPERIENCE.summary}`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sticky company rail */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28 space-y-5">
            <SpotlightCard className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 bg-white/[0.04] rounded-xl border border-white/10">
                  <Building2 className="text-teal-300" size={20} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-white leading-tight">{EXPERIENCE.company}</h3>
                  <p className="font-mono text-xs text-zinc-500 mt-0.5">{EXPERIENCE.duration}</p>
                </div>
              </div>
              <p className="text-sm text-zinc-400 mb-4">{EXPERIENCE.role}</p>
              <div className="space-y-2 font-mono text-xs text-zinc-500">
                <p><span className="text-teal-300">▸</span> Global Energy Enterprise — Agentic ITSM AI</p>
                <p><span className="text-indigo-300">▸</span> Multinational Energy Corp — Sam Chatbot</p>
                <p><span className="text-amber-300">▸</span> Insurance & Consumer Goods — Voice Bot</p>
                <p><span className="text-sky-300">▸</span> Healthcare & Pharmacy Retailer — ITSM Bot</p>
              </div>
            </SpotlightCard>

            {EDUCATION.map((edu) => (
              <SpotlightCard key={edu.id} className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2.5 bg-white/[0.04] rounded-xl border border-white/10">
                    <GraduationCap className="text-indigo-300" size={20} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-white leading-tight">{edu.institution}</h3>
                    <p className="font-mono text-xs text-zinc-500 mt-0.5">{edu.year}</p>
                  </div>
                </div>
                <p className="text-sm text-zinc-400 mb-3">{edu.degree}</p>
                <span className="inline-block px-3 py-1 bg-white/[0.04] border border-white/10 rounded-md font-mono text-xs text-teal-200">
                  {edu.score}
                </span>
              </SpotlightCard>
            ))}
          </div>
        </div>

        {/* Engagement timeline */}
        <div className="lg:col-span-8 space-y-6">
          {EXPERIENCE.engagements.map((eng, index) => {
            const a = ACCENTS[eng.accent] ?? ACCENTS.teal;
            return (
              <motion.div
                key={eng.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <SpotlightCard className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-1.5">
                    <h4 className="font-display text-xl font-bold text-white">{eng.name}</h4>
                    <span className="font-mono text-xs text-zinc-500">{eng.period}</span>
                  </div>
                  <p className={`text-sm mb-5 ${a.text}`}>
                    {eng.client} · {eng.region}
                  </p>
                  <ul className="space-y-2.5 mb-6">
                    {eng.highlights.map((h, i) => (
                      <li key={i} className="flex gap-3 text-sm text-zinc-400">
                        <span className={`mt-[7px] h-1 w-1 rounded-full shrink-0 ${a.text.replace('text-', 'bg-')}`} />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {eng.tags.map((t) => (
                      <span key={t} className={`px-2.5 py-1 rounded-full font-mono text-[11px] ${a.bg} ${a.border} ${a.text} border`}>
                        {t}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
