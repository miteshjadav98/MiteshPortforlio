import { motion } from 'framer-motion';
import { Section } from '../layout/Section';
import { Button } from '../ui/Button';
import { Bot, ExternalLink, ArrowRight, Store, IndianRupee, Users, Book } from 'lucide-react';

export function LiveProducts() {
  return (
    <Section
      id="products"
      eyebrow="Live Demos"
      title="Don't take my word for it — try them."
      subtitle="Both products are deployed and running in production. Click in and talk to them."
      className="bg-[#08080d] border-y border-white/5"
    >
      <div className="max-w-5xl mx-auto space-y-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl overflow-hidden glass border-white/10"
        >
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 relative z-10">
            <div className="p-6 sm:p-10 md:p-14 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-sm font-medium w-fit mb-6">
                <Bot size={16} />
                <span>Live Product Showcase</span>
              </div>

              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
                SuperBot — Multi-Agent AI Platform
              </h3>

              <p className="text-gray-400 text-lg mb-6">
                One chat UI, six specialized agents, and a planner that runs them in parallel when a request needs more than one — PDF RAG, a Wedding Planner, a human-in-the-loop Email Agent, and more, all sharing one cross-agent memory.
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {["LangGraph", "FastAPI", "Next.js", "MCP", "MongoDB Atlas"].map(t => (
                  <span key={t} className="px-2 py-1 rounded-full bg-white/5 border border-white/10 text-gray-400 text-xs font-medium">{t}</span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                <a href="https://aibot.miteklabs.tech" target="_blank" rel="noreferrer">
                  <Button variant="gradient" className="gap-2 w-full sm:w-auto">
                    Try it now <ExternalLink size={18} />
                  </Button>
                </a>
              </div>
            </div>
            
            <div className="relative bg-[#111] p-5 sm:p-8 lg:p-10 border-t lg:border-t-0 lg:border-l border-white/5 flex items-center justify-center min-h-[300px]">
              {/* Abstract Representation of the product */}
              <div className="w-full max-w-sm rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-black">
                <div className="h-8 bg-[#1a1a1a] border-b border-white/10 flex items-center px-4 gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="p-4 space-y-4">
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0">
                      <Bot size={16} className="text-blue-400" />
                    </div>
                    <div className="bg-[#1a1a1a] p-3 rounded-lg rounded-tl-none border border-white/5 text-sm text-gray-300 w-[80%]">
                      Hi! I'm SuperBot. Ask me anything — I'll plan it out and bring in the right agents.
                    </div>
                  </div>
                  <div className="flex gap-3 flex-row-reverse">
                    <div className="w-8 h-8 rounded-full bg-purple-500/20 shrink-0" />
                    <div className="bg-blue-600/20 p-3 rounded-lg rounded-tr-none border border-blue-500/20 text-sm text-gray-300 w-[70%]">
                      Summarize page 4 of this PDF, and suggest a movie for tonight.
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0">
                      <Bot size={16} className="text-blue-400" />
                    </div>
                    <div className="bg-[#1a1a1a] p-3 rounded-lg rounded-tl-none border border-white/5 text-sm text-gray-300 w-[85%] space-y-2">
                      <div className="h-2 bg-white/10 rounded w-full animate-pulse" />
                      <div className="h-2 bg-white/10 rounded w-5/6 animate-pulse" />
                      <div className="h-2 bg-white/10 rounded w-4/6 animate-pulse" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* AI KhataBook Showcase */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative rounded-3xl overflow-hidden glass border-white/10"
        >
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 relative z-10">
            <div className="p-6 sm:p-10 md:p-14 flex flex-col justify-center lg:order-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-sm font-medium w-fit mb-6">
                <Store size={16} />
                <span>Live Product Showcase</span>
              </div>

              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
                AI KhataBook
              </h3>
              
              <p className="text-gray-400 text-lg mb-6">
                A next-generation CRM with a multilingual AI Voice Copilot. Shopkeepers manage ledgers, inventory, and customers through a sleek UI — or simply speak to the AI in Hindi, Gujarati, or English.
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {["Next.js", "NestJS", "FastAPI", "LangGraph", "Sarvam AI"].map(t => (
                  <span key={t} className="px-2 py-1 rounded-full bg-white/5 border border-white/10 text-gray-400 text-xs font-medium">{t}</span>
                ))}
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                <a href="https://app.miteklabs.tech" target="_blank" rel="noreferrer">
                  <Button variant="gradient" className="gap-2 w-full sm:w-auto">
                    Try it now <ExternalLink size={18} />
                  </Button>
                </a>
              </div>
            </div>
            
            <div className="relative bg-[#111] p-5 sm:p-8 lg:p-10 border-t lg:border-t-0 lg:border-r border-white/5 flex items-center justify-center min-h-[300px] lg:order-1">
              {/* AI Voice Chat Mockup */}
              <div className="w-full max-w-sm rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-[#0a0a0a]">
                <div className="h-8 bg-[#1a1a1a] border-b border-white/10 flex items-center px-4 gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                {/* AI Chat Header */}
                <div className="border-b border-white/10 p-3 flex justify-between items-center bg-[#111]">
                  <div className="font-bold text-white flex items-center gap-2 text-sm">
                    <Bot size={16} className="text-emerald-400" />
                    AI Khatabook <span className="text-emerald-400 text-xs font-normal">● Online</span>
                  </div>
                  <div className="flex gap-2 text-[10px] text-gray-500">
                    🗣️ Voice AI
                  </div>
                </div>
                {/* Chat Messages */}
                <div className="p-4 space-y-3 bg-[#0a0a0a]">
                  {/* Bot greeting */}
                  <div className="flex gap-2">
                    <div className="w-7 h-7 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
                      <Bot size={14} className="text-emerald-400" />
                    </div>
                    <div className="bg-[#1a1a1a] p-2.5 rounded-lg rounded-tl-none border border-white/5 text-[11px] text-gray-300 w-[80%]">
                      Hello! I'm your AI Business Copilot. How can I help you manage your shop today?
                    </div>
                  </div>
                  {/* User voice message */}
                  <div className="flex gap-2 flex-row-reverse">
                    <div className="w-7 h-7 rounded-full bg-purple-500/20 shrink-0 flex items-center justify-center">
                      <span className="text-[10px]">🎙️</span>
                    </div>
                    <div className="bg-emerald-600/20 p-2.5 rounded-lg rounded-tr-none border border-emerald-500/20 text-[11px] text-gray-300 w-[65%]">
                      Ramesh ka kitna baaki hai?
                    </div>
                  </div>
                  {/* Bot response with data */}
                  <div className="flex gap-2">
                    <div className="w-7 h-7 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
                      <Bot size={14} className="text-emerald-400" />
                    </div>
                    <div className="bg-[#1a1a1a] p-2.5 rounded-lg rounded-tl-none border border-white/5 text-[11px] text-gray-300 w-[85%] space-y-2">
                      <div>Ramesh Kumar ka balance:</div>
                      <div className="bg-[#111] rounded p-2 border border-white/5 space-y-1">
                        <div className="flex justify-between text-[10px]"><span className="text-gray-500">Total Due</span><span className="text-orange-400 font-bold flex items-center"><IndianRupee size={10} strokeWidth={3}/>900</span></div>
                        <div className="flex justify-between text-[10px]"><span className="text-gray-500">Collected</span><span className="text-green-400 font-bold flex items-center"><IndianRupee size={10} strokeWidth={3}/>1,650</span></div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Input bar */}
                <div className="border-t border-white/10 p-2.5 flex items-center gap-2 bg-[#111]">
                  <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                    <span className="text-xs">🎙️</span>
                  </div>
                  <div className="flex-1 h-7 bg-white/5 rounded-full border border-white/10 px-3 flex items-center text-[10px] text-gray-500">
                    Ask your AI Copilot...
                  </div>
                  <div className="w-7 h-7 rounded-full bg-emerald-500/30 flex items-center justify-center">
                    <ArrowRight size={12} className="text-emerald-400" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
