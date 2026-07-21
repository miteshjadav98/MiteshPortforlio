import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Button } from '../ui/Button';
import { PERSONAL_INFO, STATS, MARQUEE_TECH } from '../../data/constants';
import { ArrowRight, Bot, MapPin } from 'lucide-react';
import { Github, Linkedin } from '../ui/Icons';

const ease = [0.22, 1, 0.36, 1];

function CountUp({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf;
    const start = performance.now();
    const dur = 1400;
    const tick = (t) => {
      const p = Math.min((t - start) / dur, 1);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref} className="font-display text-3xl sm:text-4xl font-bold text-white tabular-nums">
      {n}{suffix}
    </span>
  );
}

const SCRIPT = [
  { cmd: 'whoami', out: ['mitesh — senior backend & ai engineer @ TCS'] },
  { cmd: 'clients --fortune500', out: ['Global Energy · Multinational Energy · Healthcare & Pharmacy Retailer'] },
  { cmd: 'stack --ai', out: ['LangGraph · RAG · Azure OpenAI · MCP · FAISS'] },
  { cmd: 'status', out: ['● shipping agentic AI to 90K+ users'] },
];

function Terminal() {
  const [lines, setLines] = useState([]);
  const [typed, setTyped] = useState('');
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step >= SCRIPT.length) return;
    const { cmd, out } = SCRIPT[step];
    let i = 0;
    const typeInt = setInterval(() => {
      i += 1;
      setTyped(cmd.slice(0, i));
      if (i >= cmd.length) {
        clearInterval(typeInt);
        setTimeout(() => {
          setLines((prev) => [...prev, { cmd, out }]);
          setTyped('');
          setStep((s) => s + 1);
        }, 350);
      }
    }, 45);
    return () => clearInterval(typeInt);
  }, [step]);

  return (
    <div className="glass-card overflow-hidden shadow-2xl shadow-indigo-950/40 font-mono text-[13px] leading-relaxed">
      <div className="flex items-center gap-2 px-4 h-9 bg-white/[0.03] border-b border-white/[0.06]">
        <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
        <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
        <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-[11px] text-zinc-500">mitesh@miteklabs ~ zsh</span>
      </div>
      <div className="p-5 min-h-[264px] space-y-3">
        {lines.map((l, i) => (
          <div key={i}>
            <p><span className="text-teal-300">➜</span> <span className="text-zinc-300">{l.cmd}</span></p>
            {l.out.map((o, j) => (
              <p key={j} className="text-zinc-500">{o.startsWith('●') ? <><span className="text-emerald-400">●</span>{o.slice(1)}</> : o}</p>
            ))}
          </div>
        ))}
        {step < SCRIPT.length && (
          <p><span className="text-teal-300">➜</span> <span className="text-zinc-300">{typed}</span><span className="caret ml-0.5" /></p>
        )}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative flex flex-col justify-center min-h-[92vh] pt-28 pb-10 overflow-hidden">
      <div className="absolute inset-0 dot-grid pointer-events-none" />

      <div className="container mx-auto max-w-6xl px-5 sm:px-6 md:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left — copy */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] mb-7"
            >
              <span className="live-dot flex h-2 w-2 rounded-full bg-emerald-400" />
              <span className="text-sm text-emerald-200/90">Open to new opportunities</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease }}
              className="eyebrow mb-4"
            >
              AI Engineer — Conversational · Agentic
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14, ease }}
              className="text-balance text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-bold tracking-tight mb-6"
            >
              Mitesh Jadav builds <span className="text-gradient">agentic AI</span> that enterprises actually ship.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease }}
              className="text-lg text-zinc-400 max-w-xl mb-8"
            >
              {PERSONAL_INFO.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10"
            >
              <Button variant="primary" size="lg" className="gap-2" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
                See my work <ArrowRight size={18} />
              </Button>
              <a href="https://aibot.miteklabs.tech" target="_blank" rel="noreferrer">
                <Button variant="secondary" size="lg" className="w-full gap-2">
                  <Bot size={18} /> Talk to my live AI agents
                </Button>
              </a>
              <div className="flex items-center gap-3 sm:ml-2">
                <a href={PERSONAL_INFO.social.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="p-2.5 rounded-full border border-white/10 text-zinc-400 hover:text-white hover:border-white/25 transition-colors">
                  <Github size={18} />
                </a>
                <a href={PERSONAL_INFO.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="p-2.5 rounded-full border border-white/10 text-zinc-400 hover:text-white hover:border-white/25 transition-colors">
                  <Linkedin size={18} />
                </a>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex items-center gap-2 text-sm text-zinc-500"
            >
              <MapPin size={14} className="text-teal-300/70" /> {PERSONAL_INFO.location} · IST
            </motion.p>
          </div>

          {/* Right — terminal */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.25, ease }}
            className="lg:col-span-5"
          >
            <Terminal />
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45, ease }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-px rounded-2xl overflow-hidden border border-white/[0.07] bg-white/[0.07]"
        >
          {STATS.map((s) => (
            <div key={s.label} className="bg-[#0a0a10] px-6 py-6">
              <CountUp value={s.value} suffix={s.suffix} />
              <p className="text-sm text-zinc-500 mt-1.5">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Tech marquee */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="marquee relative mt-14 border-y border-white/[0.06] py-4 overflow-hidden"
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#060609] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#060609] to-transparent z-10" />
        <div className="marquee-track">
          {[...MARQUEE_TECH, ...MARQUEE_TECH].map((t, i) => (
            <span key={i} className="font-mono text-[13px] text-zinc-500 whitespace-nowrap px-6 flex items-center gap-6">
              {t} <span className="text-teal-300/40">·</span>
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
