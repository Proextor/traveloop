import { useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Play, Compass, ShieldCheck, Sparkles, Map } from 'lucide-react';
import { GlassCard } from '@/components/premium/GlassCard';
import { GradientButton } from '@/components/premium/GradientButton';
import { GlowText } from '@/components/premium/GlowText';
import { FluidGlass } from '@/components/reactbits/FluidGlass';
import { FloatingPanel } from '@/components/premium/FloatingPanel';
import { ClickSparkWrapper } from '@/components/effects/ClickSparkWrapper';

export function LandingPage({ onStart }: { onStart: () => void }) {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -100]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  const [showDemo, setShowDemo] = useState(false);

  const glowMap: Record<string, string> = {
    blue: "group-hover:border-blue-400 group-hover:shadow-[0_0_30px_rgba(96,165,250,0.15)]",
    cyan: "group-hover:border-cyan-400 group-hover:shadow-[0_0_30px_rgba(34,211,238,0.15)]",
    purple: "group-hover:border-purple-400 group-hover:shadow-[0_0_30px_rgba(192,132,252,0.15)]",
  };

  return (
    <div className="relative min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] overflow-hidden">
      {/* Background ambient glows */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[var(--accent-blue)] opacity-[0.08] blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[50%] bg-[var(--accent-purple)] opacity-[0.08] blur-[120px] rounded-full mix-blend-screen" />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 z-10 pt-20">
        {/* Fluid Glass Decorative Element */}
        <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center opacity-60">
           <FluidGlass className="w-full h-full max-w-[1000px] max-h-[1000px]" />
        </div>

        <motion.div 
          style={{ y: y1, opacity }}
          className="relative z-10 text-center max-w-5xl flex flex-col items-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-premium border border-[var(--border-glow)] text-[var(--accent-cyan)] text-xs font-medium mb-10 uppercase tracking-[0.2em] shadow-[0_0_20px_rgba(51,255,210,0.15)]">
              <Sparkles className="w-4 h-4" />
              Next-Gen Travel Intelligence
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.2, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl md:text-8xl font-semibold tracking-tighter mb-8 leading-none"
          >
            Design Your Journey <br />
            <GlowText variant="white" className="bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-100 to-white pb-2 block mt-2">
              Beyond Imagination
            </GlowText>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            className="text-xl md:text-2xl text-[var(--text-secondary)] mb-14 max-w-3xl mx-auto leading-loose font-light tracking-wide"
          >
            An elite AI-powered operating system for discerning travelers. 
            Automate itineraries, optimize budgets, and explore the world with unparalleled precision.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <ClickSparkWrapper>
              <button 
                onClick={onStart}
                className="group relative flex items-center gap-3 text-[17px] font-medium h-14 px-8 rounded-full bg-gradient-to-b from-white to-white/90 text-black border border-white/50 shadow-[0_2px_20px_rgba(255,255,255,0.2)] hover:shadow-[0_4px_25px_rgba(255,255,255,0.3)] transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
              >
                Start Planning <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform opacity-70" />
              </button>
            </ClickSparkWrapper>
            
            <button 
              onClick={() => setShowDemo(true)}
              className="group relative flex items-center gap-3 text-[17px] font-medium h-14 px-8 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur-md active:scale-[0.98]"
            >
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors shrink-0">
                <Play className="w-3.5 h-3.5 text-white ml-0.5" />
              </div>
              <span className="font-medium tracking-wide">Watch Demo</span>
            </button>
          </motion.div>
        </motion.div>
      </section>

      {/* Feature Spotlight Section */}
      <section className="relative py-40 px-6 max-w-7xl mx-auto z-10">
        <motion.div 
          style={{ y: y2 }}
          className="text-center mb-24"
        >
          <GlowText as="h2" variant="white" className="text-4xl md:text-5xl font-semibold mb-6 tracking-tight">
            Intelligent by Design.
          </GlowText>
          <p className="text-xl text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed tracking-wide">
            Experience a travel platform that learns, adapts, and curates bespoke journeys exclusively for you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { 
              icon: Compass, 
              title: "AI Itineraries", 
              desc: "Hyper-personalized day-to-day plans generated in seconds, adapting to your pace and preferences.",
              glow: "blue"
            },
            { 
              icon: ShieldCheck, 
              title: "Predictive Budgets", 
              desc: "Proactive cost modeling and real-time expense tracking across multiple currencies.",
              glow: "cyan"
            },
            { 
              icon: Map, 
              title: "Global Sync", 
              desc: "Access your entire journey offline. Seamlessly share interactive maps with your companions.",
              glow: "purple"
            }
          ].map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: i * 0.2, ease: "easeOut" }}
            >
              <GlassCard glow className={`h-full p-10 group cursor-default transition-all duration-500 border border-white/5 ${glowMap[feature.glow]}`}>
                <div className={`w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-8 border border-white/10 transition-colors duration-500`}>
                  <feature.icon className="w-7 h-7 text-[var(--text-primary)] opacity-90" />
                </div>
                <h3 className="text-xl font-semibold mb-4 tracking-tight leading-snug">{feature.title}</h3>
                <p className="text-[var(--text-secondary)] leading-loose text-[17px] tracking-wide">
                  {feature.desc}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Demo Modal Overlay */}
      {showDemo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
          <FloatingPanel className="w-full max-w-5xl aspect-video relative flex items-center justify-center bg-[#071224] overflow-hidden p-0 border border-white/10 shadow-[0_0_50px_rgba(0,195,255,0.15)]">
            <button 
              onClick={() => setShowDemo(false)}
              className="absolute top-6 right-6 text-white/50 hover:text-white z-20 bg-black/40 px-4 py-2 rounded-full backdrop-blur-md"
            >
              Close Demo
            </button>
            <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
               <GlowText variant="cyan" className="text-3xl font-bold tracking-widest uppercase">Cinematic Demo Playing</GlowText>
            </div>
            {/* Ambient refractive effect in the demo background */}
            <div className="absolute inset-0 opacity-50 mix-blend-screen pointer-events-none">
               <FluidGlass className="w-full h-full" />
            </div>
          </FloatingPanel>
        </div>
      )}
    </div>
  );
}
