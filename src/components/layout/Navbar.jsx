import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Products', href: '#products' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || mobileMenuOpen ? 'glass py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-5 sm:px-6 md:px-12 flex justify-between items-center">
        <a href="#" className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-500/20 border border-blue-500/50 flex items-center justify-center">
            <span className="text-blue-400">M</span>
          </div>
          <span className="hidden sm:block text-gradient">MitekLabs</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm text-gray-300 hover:text-white transition-colors">
              {link.name}
            </a>
          ))}
          <a href="#contact" className="px-4 py-2 text-sm font-medium rounded-full bg-white text-black hover:bg-gray-200 transition-colors">
            Contact Me
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden -mr-2 p-2 text-gray-300 hover:text-white transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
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
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} className="text-base text-gray-300 hover:text-white px-4 py-3 rounded-lg hover:bg-white/5 transition-colors" onClick={() => setMobileMenuOpen(false)}>
                  {link.name}
                </a>
              ))}
              <a href="#contact" className="mt-2 px-4 py-3 text-sm font-medium rounded-lg bg-white text-black text-center hover:bg-gray-200 transition-colors" onClick={() => setMobileMenuOpen(false)}>
                Contact Me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
