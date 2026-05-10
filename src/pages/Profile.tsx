import { motion } from 'motion/react';
import { GlassCard } from '@/components/premium/GlassCard';
import { GlowText } from '@/components/premium/GlowText';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { 
  MapPin, 
  Plane, 
  Award, 
  Star, 
  Camera, 
  Globe, 
  Settings, 
  Edit3,
  Bookmark,
  Heart
} from 'lucide-react';

const stats = [
  { label: 'Countries Visited', value: '14', icon: Globe, color: 'text-blue-400' },
  { label: 'Cities Explored', value: '42', icon: MapPin, color: 'text-cyan-400' },
  { label: 'Flights Taken', value: '28', icon: Plane, color: 'text-purple-400' },
  { label: 'Photos Captured', value: '1.2k', icon: Camera, color: 'text-pink-400' },
];

const achievements = [
  { title: 'Global Nomad', desc: 'Visited 3+ continents', icon: Award, color: 'bg-amber-500/20 text-amber-400 border-amber-500/30' },
  { title: 'Local Expert', desc: 'Reviewed 50+ places', icon: Star, color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
  { title: 'Early Adopter', desc: 'Joined in 2024', icon: Heart, color: 'bg-rose-500/20 text-rose-400 border-rose-500/30' },
];

const savedDestinations = [
  { name: 'Santorini, Greece', image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?q=80&w=400&auto=format&fit=crop' },
  { name: 'Kyoto, Japan', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=400&auto=format&fit=crop' },
  { name: 'Banff, Canada', image: 'https://images.unsplash.com/photo-1544376510-444747eb113d?q=80&w=400&auto=format&fit=crop' },
];

export function Profile() {
  return (
    <div className="p-8 max-w-6xl mx-auto space-y-12 pb-24">
      <header className="relative rounded-3xl overflow-hidden h-64 md:h-80 border border-white/10 shadow-2xl">
        <img 
          src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1200&auto=format&fit=crop" 
          className="w-full h-full object-cover" 
          alt="Profile Cover" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A162C] via-[#0A162C]/40 to-transparent" />
        <div className="absolute top-4 right-4 flex gap-2">
          <Button variant="outline" className="bg-black/20 backdrop-blur-md border-white/20 text-white hover:bg-white/10">
            <Settings className="w-4 h-4 mr-2" /> Settings
          </Button>
          <Button variant="outline" className="bg-black/20 backdrop-blur-md border-white/20 text-white hover:bg-white/10">
            <Edit3 className="w-4 h-4 mr-2" /> Edit Profile
          </Button>
        </div>
      </header>

      <div className="relative -mt-24 px-8 flex flex-col md:flex-row gap-8 items-end md:items-center">
        <Avatar className="w-32 h-32 md:w-40 md:h-40 border-4 border-[#0A162C] shadow-2xl">
          <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" />
          <AvatarFallback>AR</AvatarFallback>
        </Avatar>
        <div className="flex-1 space-y-2">
          <div className="flex items-center gap-3">
            <GlowText as="h1" variant="white" className="text-3xl md:text-4xl font-bold tracking-tight">Alex Rivera</GlowText>
            <Badge className="bg-gradient-to-r from-amber-500 to-orange-400 text-white border-none shadow-[0_0_15px_rgba(245,158,11,0.5)]">
              Premium Member
            </Badge>
          </div>
          <p className="text-[var(--text-secondary)]">Adventure enthusiast & digital nomad. Chasing sunsets globally.</p>
          <div className="flex gap-4 text-sm font-medium text-[var(--text-muted)] pt-2">
            <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> San Francisco, CA</span>
            <span className="flex items-center gap-1.5"><Globe className="w-4 h-4" /> alexrivera.travel</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          <section className="space-y-4">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Globe className="w-5 h-5 text-cyan-400" /> Travel Stats
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                <GlassCard key={i} className="p-4 flex flex-col items-center justify-center text-center group hover:border-cyan-500/30 transition-colors">
                  <stat.icon className={`w-6 h-6 ${stat.color} mb-3 group-hover:scale-110 transition-transform`} />
                  <span className="text-2xl font-bold text-white mb-1">{stat.value}</span>
                  <span className="text-xs uppercase tracking-wider font-bold text-[var(--text-muted)]">{stat.label}</span>
                </GlassCard>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Bookmark className="w-5 h-5 text-pink-400" /> Saved Destinations
              </h2>
              <Button variant="ghost" className="text-cyan-400 hover:text-cyan-300">View All</Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {savedDestinations.map((dest, i) => (
                <GlassCard key={i} className="p-2 group cursor-pointer hover:border-pink-500/30 transition-colors">
                  <div className="relative h-32 rounded-lg overflow-hidden mb-3">
                    <img src={dest.image} alt={dest.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  </div>
                  <h3 className="font-bold text-sm text-center text-white">{dest.name}</h3>
                </GlassCard>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-8">
          <section className="space-y-4">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-400" /> Achievements
            </h2>
            <GlassCard className="p-0 overflow-hidden">
              <div className="divide-y divide-white/5">
                {achievements.map((ach, i) => (
                  <div key={i} className="p-4 flex items-center gap-4 hover:bg-white/5 transition-colors">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center border ${ach.color}`}>
                      <ach.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-white">{ach.title}</h4>
                      <p className="text-xs text-[var(--text-muted)]">{ach.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </section>
        </div>
      </div>
    </div>
  );
}
