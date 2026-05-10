import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { GlassCard } from '@/components/premium/GlassCard';
import { MetricCard } from '@/components/premium/MetricCard';
import { GlowText } from '@/components/premium/GlowText';
import { GradientButton } from '@/components/premium/GradientButton';
import { Skeleton } from '@/components/ui/skeleton';
import { useNavigate } from 'react-router-dom';
import { 
  Plus, 
  TrendingUp, 
  Clock, 
  MapPin, 
  Calendar,
  CreditCard,
  ChevronRight,
  Sparkles,
  Plane,
  Sun,
  Backpack,
  NotebookPen
} from 'lucide-react';
import { Progress } from '@/components/ui/progress';

const mockTrips = [
  { id: 1, title: 'Summer in Kyoto', date: 'Jul 12 - Jul 25, 2026', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop', status: 'Upcoming' },
  { id: 2, title: 'Alpine Adventure', date: 'Sep 05 - Sep 15, 2026', image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop', status: 'Planning' },
  { id: 3, title: 'Lisbon Coastal', date: 'May 10 - May 18, 2026', image: 'https://images.unsplash.com/photo-1585211843270-366050afaf57?q=80&w=800&auto=format&fit=crop', status: 'Draft' },
];

export function Dashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  // Simulate loading state for shimmer effects
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="p-8 space-y-12 max-w-7xl mx-auto pb-24">
      {/* Welcome Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          {loading ? (
            <Skeleton className="h-10 w-64 mb-2" />
          ) : (
            <GlowText as="h1" variant="white" className="text-4xl md:text-5xl font-semibold mb-4">
              Welcome Back, Alex
            </GlowText>
          )}
          {loading ? (
            <Skeleton className="h-5 w-48" />
          ) : (
            <p className="text-[var(--text-secondary)] text-lg tracking-wide leading-relaxed">You have 2 upcoming adventures this summer.</p>
          )}
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <GradientButton onClick={() => navigate('/create')} className="flex items-center gap-2 h-12 rounded-[1rem] shadow-[0_0_20px_rgba(6,182,212,0.3)]">
            <Plus className="w-5 h-5" /> Plan New Trip
          </GradientButton>
        </motion.div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {loading ? (
          Array(4).fill(0).map((_, i) => (
            <Skeleton key={i} className="h-32 w-full rounded-[var(--radius-premium)]" />
          ))
        ) : (
          <>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <MetricCard title="Total Trips" value="12" icon={<MapPin />} trend="+2 this year" trendUp={true} />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <MetricCard title="Countries Visited" value="8" icon={<TrendingUp />} trend="Top 5% user" trendUp={true} />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <MetricCard title="Budget Spent" value="$12,450" icon={<CreditCard />} trend="-10% avg" trendUp={true} />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
              <MetricCard title="Travel Hours" value="240h" icon={<Clock />} />
            </motion.div>
          </>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Feed: Upcoming Trips */}
        <div className="lg:col-span-2 space-y-8">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-2xl font-semibold flex items-center gap-3">
              <Plane className="w-6 h-6 text-[var(--accent-cyan)] opacity-80" /> 
              Upcoming Journeys
            </h2>
            <button onClick={() => navigate('/trips')} className="text-[var(--accent-cyan)] hover:text-cyan-300 font-medium tracking-wide transition-colors">
              View all
            </button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {loading ? (
              Array(2).fill(0).map((_, i) => (
                <Skeleton key={i} className="h-64 w-full rounded-[var(--radius-premium)]" />
              ))
            ) : (
              mockTrips.slice(0,2).map((trip, i) => (
                <motion.div 
                  key={trip.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + (i * 0.1) }}
                  onClick={() => navigate(`/trip/${trip.id}`)}
                >
                  <GlassCard glow className="group cursor-pointer p-0 overflow-hidden h-64 border border-white/10 hover:border-cyan-500/50">
                    <div className="relative h-40 overflow-hidden">
                      <img 
                        src={trip.image} 
                        alt={trip.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A162C] to-transparent" />
                      <div className="absolute top-4 left-4">
                        <span className="text-[10px] uppercase tracking-widest bg-blue-600/80 backdrop-blur-md font-bold px-3 py-1 rounded text-white shadow-lg border border-blue-400/30">
                          {trip.status}
                        </span>
                      </div>
                    </div>
                    <div className="p-6 flex items-center justify-between bg-[var(--surface-card)]">
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-cyan-400 transition-colors leading-tight">{trip.title}</h3>
                        <div className="flex items-center gap-2 text-sm text-[var(--text-muted)] tracking-wide">
                          <Calendar className="h-4 w-4 opacity-70" />
                          {trip.date}
                        </div>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-cyan-500/20 group-hover:border-cyan-500/50 transition-colors shrink-0">
                        <ChevronRight className="h-5 w-5 text-white/70 group-hover:text-white" />
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              ))
            )}
          </div>

          {/* AI Travel Insights */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-8"
          >
            <GlassCard className="p-6 border border-purple-500/30 bg-gradient-to-br from-purple-500/10 to-transparent relative overflow-hidden">
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-purple-500/20 blur-[50px] rounded-full pointer-events-none" />
              <div className="flex gap-5 relative z-10">
                <div className="w-12 h-12 shrink-0 rounded-2xl bg-purple-500/10 flex items-center justify-center border border-purple-500/20 shadow-[0_0_15px_rgba(168,85,247,0.15)]">
                  <Sparkles className="w-6 h-6 text-purple-400 opacity-90" />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-semibold">AI Insight</h3>
                  <p className="text-[var(--text-secondary)] leading-relaxed">
                    Flights to Tokyo are 15% cheaper for your planned dates if you book within the next 48 hours. Want me to set up an alert?
                  </p>
                  <button className="mt-2 text-sm text-purple-400 font-medium hover:text-purple-300 transition-colors flex items-center gap-2 group tracking-wide">
                    Configure Alert <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform opacity-70" />
                  </button>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-8">
          <h2 className="text-2xl font-semibold flex items-center gap-3 mb-2">
            <Sun className="w-6 h-6 text-orange-400 opacity-80" /> Weather & Budget
          </h2>
          
          {loading ? (
            <Skeleton className="h-72 w-full rounded-[var(--radius-premium)]" />
          ) : (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
              <GlassCard className="p-6 h-fit bg-gradient-to-br from-[var(--surface-card)] to-blue-900/10 border-blue-500/20">
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between items-end mb-4">
                      <p className="label-premium">Kyoto Trip Budget</p>
                      <p className="text-2xl font-semibold text-white tracking-tight">$4,500 <span className="text-[var(--text-muted)] font-medium text-sm tracking-normal">/ $6k</span></p>
                    </div>
                    <Progress value={75} className="h-2 bg-white/5" />
                  </div>

                  <div className="space-y-4">
                    {[
                      { label: 'Flights', current: 1200, total: 1500, color: 'bg-blue-400' },
                      { label: 'Hotels', current: 2400, total: 3000, color: 'bg-emerald-400' },
                      { label: 'Activities', current: 900, total: 1500, color: 'bg-purple-400' }
                    ].map((cat) => (
                      <div key={cat.label}>
                        <div className="flex justify-between text-xs mb-1.5 font-medium text-[var(--text-secondary)]">
                          <span>{cat.label}</span>
                          <span>${cat.current} / ${cat.total}</span>
                        </div>
                        <Progress value={(cat.current/cat.total) * 100} className="h-1.5 bg-white/5" />
                      </div>
                    ))}
                  </div>

                  <button 
                    onClick={() => navigate('/budget')}
                    className="w-full py-3 rounded-lg border border-white/10 hover:border-cyan-500/50 bg-white/5 hover:bg-white/10 transition-all font-medium text-sm mt-2 shadow-sm"
                  >
                    Open Detailed Analytics
                  </button>
                </div>
              </GlassCard>
            </motion.div>
          )}

          {/* Quick Actions */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
            <GlassCard className="p-6 flex flex-col gap-3 border-white/5">
              <h3 className="label-premium mb-3">Quick Actions</h3>
              <button onClick={() => navigate('/checklist')} className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 text-left transition-colors border border-transparent hover:border-white/5">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-orange-500/10 flex items-center justify-center border border-orange-500/20">
                  <Backpack className="w-5 h-5 text-orange-400 opacity-80" />
                </div>
                <span className="font-medium text-[var(--text-primary)] text-[15px]">Packing Checklist</span>
              </button>
              <button onClick={() => navigate('/notes')} className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 text-left transition-colors border border-transparent hover:border-white/5">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20">
                  <NotebookPen className="w-5 h-5 text-cyan-400 opacity-80" />
                </div>
                <span className="font-medium text-[var(--text-primary)] text-[15px]">Travel Notes</span>
              </button>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
