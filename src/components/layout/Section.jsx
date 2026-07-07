import { motion } from 'framer-motion';

export function Section({ id, title, subtitle, children, className = '' }) {
  return (
    <section id={id} className={`scroll-mt-24 py-16 sm:py-20 md:py-32 ${className}`}>
      <div className="container mx-auto px-5 sm:px-6 md:px-12">
        {(title || subtitle) && (
          <div className="mb-12 md:mb-16 text-center max-w-3xl mx-auto">
            {title && (
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-balance text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4"
              >
                {title}
              </motion.h2>
            )}
            {subtitle && (
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-gray-400 text-lg"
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
