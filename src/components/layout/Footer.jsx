import { PERSONAL_INFO } from '../../data/constants';
import { ArrowUp } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.07] bg-black/40">
      <div className="container mx-auto max-w-6xl px-5 sm:px-6 md:px-10 py-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <span className="font-display font-semibold text-white">
              mitesh<span className="text-teal-300">.</span>jadav
            </span>
            <p className="font-mono text-xs text-zinc-600 mt-1.5">
              © {new Date().getFullYear()} {PERSONAL_INFO.name} · Designed & built with React
            </p>
          </div>
          <div className="flex items-center gap-6">
            <a href={PERSONAL_INFO.social.github} target="_blank" rel="noreferrer" className="text-sm text-zinc-500 hover:text-white transition-colors">
              GitHub
            </a>
            <a href={PERSONAL_INFO.social.linkedin} target="_blank" rel="noreferrer" className="text-sm text-zinc-500 hover:text-white transition-colors">
              LinkedIn
            </a>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="p-2.5 rounded-full border border-white/10 text-zinc-400 hover:text-white hover:border-teal-300/40 transition-colors"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
