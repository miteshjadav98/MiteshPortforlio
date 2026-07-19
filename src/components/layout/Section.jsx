import { motion } from 'framer-motion';

export function Section({ id, index, eyebrow, title, subtitle, children, className = '', align = 'left' }) {
  const centered = align === 'center';
  return (
    <section id={id} className={`relative scroll-mt-24 py-16 sm:py-20 md:py-28 ${className}`}>
      <div className="container mx-auto max-w-6xl px-5 sm:px-6 md:px-10">
        {(title || eyebrow) && (
          <div className={`mb-12 md:mb-16 ${centered ? 'text-center mx-auto' : ''} max-w-3xl`}>
            {eyebrow && (
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className={`eyebrow mb-4 flex items-center gap-3 ${centered ? 'justify-center' : ''}`}
              >
                {index && <span className="text-white/30">{index}</span>}
                <span className="h-px w-8 bg-teal-300/40 inline-block" />
                {eyebrow}
              </motion.p>
            )}
            {title && (
              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="text-balance text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight"
              >
                {title}
              </motion.h2>
            )}
            {subtitle && (
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="text-zinc-400 text-lg mt-4"
              >
                {subtitle}
              </motion.p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
