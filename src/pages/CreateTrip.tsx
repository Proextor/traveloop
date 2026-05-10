import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GlassCard } from '@/components/premium/GlassCard';
import { GradientButton } from '@/components/premium/GradientButton';
import { GlowText } from '@/components/premium/GlowText';
import { PremiumInput } from '@/components/premium/PremiumInput';
import { MapPin, Calendar, DollarSign, Sparkles, Compass, Heart, Loader2, ArrowRight, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ClickSparkWrapper } from '@/components/effects/ClickSparkWrapper';

const vibes = ['Luxury', 'Adventure', 'Cultural', 'Relaxation', 'Nightlife', 'Nature'];
const interestsList = ['Fine Dining', 'Photography', 'History', 'Shopping', 'Wellness', 'Architecture'];

const generationMessages = [
  "Analyzing global travel patterns...",
  "Curating premium accommodations...",
  "Optimizing route efficiency...",
  "Selecting exclusive dining experiences...",
  "Finalizing your bespoke itinerary..."
];

export function CreateTrip({ onCreated }: { onCreated: () => void }) {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [genMessageIdx, setGenMessageIdx] = useState(0);

  const [formData, setFormData] = useState({
    destination: '',
    dates: '',
    budget: '',
    vibe: '',
    interests: [] as string[]
  });

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
    else startGeneration();
  };

  const startGeneration = () => {
    setIsGenerating(true);
    let msgIdx = 0;
    const interval = setInterval(() => {
      msgIdx++;
      if (msgIdx < generationMessages.length) {
        setGenMessageIdx(msgIdx);
      } else {
        clearInterval(interval);
        setTimeout(() => {
          onCreated();
          navigate('/itinerary');
        }, 1000);
      }
    }, 1200);
  };

  const toggleInterest = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 relative">
      <AnimatePresence mode="wait">
        {!isGenerating ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-2xl"
          >
            <div className="text-center mb-10">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-premium border border-[var(--border-glow)] text-[var(--accent-cyan)] text-xs font-semibold mb-6 shadow-[0_0_15px_rgba(51,255,210,0.15)] uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                AI Trip Architect
              </span>
              <GlowText as="h1" variant="white" className="text-4xl md:text-5xl font-bold tracking-tight">
                Design Your Journey
              </GlowText>
            </div>

            <GlassCard className="p-8 md:p-12 border-white/10 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-white/5">
                <motion.div 
                  className="h-full bg-gradient-to-r from-cyan-400 to-blue-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${((step + 1) / 5) * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              <AnimatePresence mode="wait">
                {step === 0 && (
                  <motion.div key="step0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                    <div className="flex items-center gap-3 text-2xl font-semibold mb-6"><MapPin className="text-cyan-400" /> Where do you want to go?</div>
                    <PremiumInput 
                      placeholder="e.g., Kyoto, Japan or Amalfi Coast" 
                      value={formData.destination}
                      onChange={e => setFormData({...formData, destination: e.target.value})}
                      autoFocus
                      className="text-xl py-6"
                    />
                  </motion.div>
                )}
                {step === 1 && (
                  <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                    <div className="flex items-center gap-3 text-2xl font-semibold mb-6"><Calendar className="text-blue-400" /> When are you traveling?</div>
                    <PremiumInput 
                      placeholder="e.g., 2 weeks in October" 
                      value={formData.dates}
                      onChange={e => setFormData({...formData, dates: e.target.value})}
                      autoFocus
                      className="text-xl py-6"
                    />
                  </motion.div>
                )}
                {step === 2 && (
                  <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                    <div className="flex items-center gap-3 text-2xl font-semibold mb-6"><DollarSign className="text-emerald-400" /> What's your budget?</div>
                    <PremiumInput 
                      placeholder="e.g., $5000 or Luxury" 
                      value={formData.budget}
                      onChange={e => setFormData({...formData, budget: e.target.value})}
                      autoFocus
                      className="text-xl py-6"
                    />
                  </motion.div>
                )}
                {step === 3 && (
                  <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                    <div className="flex items-center gap-3 text-2xl font-semibold mb-6"><Compass className="text-purple-400" /> Select travel vibe</div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {vibes.map(v => (
                        <button 
                          key={v}
                          onClick={() => setFormData({...formData, vibe: v})}
                          className={`h-16 rounded-xl border transition-all ${formData.vibe === v ? 'border-cyan-400 bg-cyan-500/20 text-white' : 'border-white/10 bg-white/5 text-muted-foreground hover:border-white/30'}`}
                        >
                          {v}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
                {step === 4 && (
                  <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                    <div className="flex items-center gap-3 text-2xl font-semibold mb-6"><Heart className="text-pink-400" /> Key interests?</div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {interestsList.map(i => (
                        <button 
                          key={i}
                          onClick={() => toggleInterest(i)}
                          className={`h-16 rounded-xl border flex items-center justify-center gap-2 transition-all ${formData.interests.includes(i) ? 'border-pink-400 bg-pink-500/20 text-white' : 'border-white/10 bg-white/5 text-muted-foreground hover:border-white/30'}`}
                        >
                          {formData.interests.includes(i) && <Check className="w-4 h-4" />}
                          {i}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex justify-between items-center mt-12 pt-6 border-t border-white/5">
                <button 
                  onClick={() => setStep(Math.max(0, step - 1))}
                  className={`text-muted-foreground hover:text-white transition-colors ${step === 0 ? 'opacity-0 pointer-events-none' : ''}`}
                >
                  Back
                </button>
                <ClickSparkWrapper>
                  <GradientButton variant="cyan" onClick={handleNext} className="rounded-xl flex items-center gap-2">
                    {step === 4 ? 'Generate Itinerary' : 'Continue'} <ArrowRight className="w-4 h-4" />
                  </GradientButton>
                </ClickSparkWrapper>
              </div>
            </GlassCard>
          </motion.div>
        ) : (
          <motion.div
            key="generating"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center text-center max-w-lg"
          >
            <div className="relative w-32 h-32 mb-12 flex items-center justify-center">
              <div className="absolute inset-0 border-t-2 border-cyan-400 rounded-full animate-spin [animation-duration:2s]" />
              <div className="absolute inset-2 border-r-2 border-blue-500 rounded-full animate-spin [animation-duration:1.5s]" />
              <div className="absolute inset-4 border-b-2 border-purple-500 rounded-full animate-spin [animation-duration:3s]" />
              <Sparkles className="w-8 h-8 text-cyan-400 animate-pulse" />
            </div>
            
            <AnimatePresence mode="wait">
              <motion.div
                key={genMessageIdx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5 }}
              >
                <GlowText variant="white" className="text-2xl md:text-3xl font-bold mb-4">
                  {generationMessages[genMessageIdx]}
                </GlowText>
              </motion.div>
            </AnimatePresence>
            
            <p className="text-[var(--text-secondary)] mt-4">
              Building a personalized luxury experience based on your preferences...
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
