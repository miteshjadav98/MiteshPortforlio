import { useState, useEffect } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { name: 'Work', href: '#projects', id: 'projects' },
  { name: 'Experience', href: '#experience', id: 'experience' },
  { name: 'Skills', href: '#skills', id: 'skills' },
  { name: 'Live Demos', href: '#products', id: 'products' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [active, setActive] = useState('');
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const ids = [...NAV_LINKS.map((l) => l.id), 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || mobileMenuOpen ? 'glass py-3' : 'bg-transparent py-5'}`}>
      {/* Scroll progress hairline */}
      <motion.div
        style={{ scaleX: progress }}
        className="absolute top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-indigo-400 via-sky-400 to-teal-300"
      />
      <div className="container mx-auto max-w-6xl px-5 sm:px-6 md:px-10 flex justify-between items-center">
        <a href="#" className="flex items-center gap-2.5 text-white">
          <div className="w-8 h-8 rounded-lg bg-teal-400/10 border border-teal-300/30 flex items-center justify-center font-display font-bold text-teal-300">
            M
          </div>
          <span className="hidden sm:block font-display font-semibold tracking-tight">
            mitesh<span className="text-teal-300">.</span>jadav
          </span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`px-4 py-2 rounded-full text-sm transition-colors ${
                active === link.id ? 'text-white bg-white/[0.07]' : 'text-zinc-400 hover:text-white'
              }`}
            >
              {link.name}
            </a>
          ))}
          <a href="#contact" className="ml-3 px-5 py-2 text-sm font-medium rounded-full bg-white text-black hover:bg-teal-200 transition-colors">
            Hire Me
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden -mr-2 p-2 text-zinc-300 hover:text-white transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden glass border-t border-white/10"
          >
            <div className="px-5 py-4 flex flex-col space-y-1">
              {NAV_LINKS.map((link) => (
                <a key={link.name} href={link.href} className="text-base text-zinc-300 hover:text-white px-4 py-3 rounded-lg hover:bg-white/5 transition-colors" onClick={() => setMobileMenuOpen(false)}>
                  {link.name}
                </a>
              ))}
              <a href="#contact" className="mt-2 px-4 py-3 text-sm font-medium rounded-lg bg-white text-black text-center hover:bg-teal-200 transition-colors" onClick={() => setMobileMenuOpen(false)}>
                Hire Me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
