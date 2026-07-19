import { useState } from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '../../data/constants';
import { Mail, Check, Copy, ExternalLink } from 'lucide-react';
import { Github, Linkedin } from '../ui/Icons';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  const socials = [
    { name: 'GitHub', href: PERSONAL_INFO.social.github, icon: Github },
    { name: 'LinkedIn', href: PERSONAL_INFO.social.linkedin, icon: Linkedin },
    { name: 'LeetCode', href: PERSONAL_INFO.social.leetcode, icon: ExternalLink },
  ];

  return (
    <section id="contact" className="relative scroll-mt-24 py-24 md:py-36 overflow-hidden">
      <div className="absolute inset-0 dot-grid pointer-events-none" />
      <div className="container mx-auto max-w-4xl px-5 sm:px-6 md:px-10 relative z-10 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="eyebrow justify-center flex items-center gap-3 mb-6"
        >
          <span className="h-px w-8 bg-teal-300/40" /> 05 — Contact <span className="h-px w-8 bg-teal-300/40" />
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="text-balance font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6"
        >
          Have an AI product in mind?
          <br />
          <span className="text-gradient">Let's ship it together.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="text-lg text-zinc-400 max-w-xl mx-auto mb-10"
        >
          Currently open to Senior AI / GenAI Engineer roles and ambitious agentic-AI projects. I usually reply within a day.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="inline-flex items-center gap-2.5 h-13 px-7 py-3.5 rounded-full bg-white text-black font-medium hover:bg-teal-200 transition-colors shadow-[0_0_40px_rgba(45,212,191,0.25)]"
          >
            <Mail size={18} /> {PERSONAL_INFO.email}
          </a>
          <button
            onClick={copyEmail}
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full glass text-zinc-300 hover:text-white hover:bg-white/10 transition-colors text-sm"
          >
            {copied ? <><Check size={16} className="text-emerald-400" /> Copied!</> : <><Copy size={16} /> Copy email</>}
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex items-center justify-center gap-3 mt-10"
        >
          {socials.map((s) => {
            const Icon = s.icon;
            return (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/10 text-sm text-zinc-400 hover:text-white hover:border-white/25 transition-colors"
              >
                <Icon size={16} /> {s.name}
              </a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
