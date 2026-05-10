import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, MessageSquare, ChevronRight } from 'lucide-react';
import { GlassCard } from '@/components/premium/GlassCard';
import { GlowText } from '@/components/premium/GlowText';
import { ClickSparkWrapper } from '@/components/effects/ClickSparkWrapper';

export function FloatingAssistant() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: 20, scale: 0.9, filter: 'blur(10px)' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="mb-4 w-[350px]"
          >
            <GlassCard className="p-0 overflow-hidden border border-cyan-500/30 shadow-[0_0_40px_rgba(6,182,212,0.15)] bg-[#0A162C]/90 backdrop-blur-2xl">
              <div className="p-4 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 border-b border-white/5 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
                  <GlowText as="h3" variant="cyan" className="font-bold text-sm uppercase tracking-widest">AI Concierge</GlowText>
                </div>
                <button onClick={() => setIsOpen(false)} className="text-[var(--text-muted)] hover:text-white transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-4 h-64 overflow-y-auto flex flex-col gap-4 text-sm scrollbar-thin">
                <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="bg-white/5 border border-white/10 rounded-2xl rounded-tl-sm p-3 max-w-[85%]">
                  Hello Alex! I noticed you're reviewing your Kyoto budget. Want me to find some premium omakase experiences under $150?
                </motion.div>
                <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 }} className="bg-gradient-to-tr from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 text-white rounded-2xl rounded-tr-sm p-3 max-w-[85%] self-end">
                  Yes, please! Show me top-rated spots near Ginza.
                </motion.div>
                <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.5 }} className="bg-white/5 border border-white/10 rounded-2xl rounded-tl-sm p-3 max-w-[85%] flex flex-col gap-2">
                  <p>I found three excellent options with Michelin stars. Should I add them to your itinerary?</p>
                  <button className="flex items-center gap-1 text-cyan-400 text-xs font-bold hover:text-cyan-300 w-fit transition-colors">
                    View Options <ChevronRight className="w-3 h-3" />
                  </button>
                </motion.div>
              </div>
              <div className="p-3 border-t border-white/5 bg-black/20">
                <div className="relative group">
                  <input placeholder="Ask me anything..." className="w-full bg-white/5 border border-white/10 rounded-full pl-4 pr-10 py-2.5 text-sm text-white placeholder-[var(--text-muted)] outline-none focus:border-cyan-500/50 focus:bg-white/10 transition-all shadow-[0_0_15px_rgba(6,182,212,0)] focus:shadow-[0_0_15px_rgba(6,182,212,0.15)]" />
                  <button className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-cyan-500 text-white flex items-center justify-center hover:bg-cyan-400 transition-colors shadow-lg">
                    <Sparkles className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>

      <ClickSparkWrapper color="#00C2FF">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 rounded-full bg-gradient-to-tr from-cyan-400 to-blue-600 flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] transition-shadow relative z-50"
        >
          <div className="absolute inset-0 rounded-full border border-white/50" />
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div key="close" initial={{ opacity: 0, rotate: -90 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: 90 }}>
                <X className="w-6 h-6 text-white" />
              </motion.div>
            ) : (
              <motion.div key="chat" initial={{ opacity: 0, rotate: 90 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: -90 }}>
                <MessageSquare className="w-6 h-6 text-white fill-white/20" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </ClickSparkWrapper>
    </div>
  );
}
