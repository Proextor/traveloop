import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GlassCard } from '@/components/premium/GlassCard';
import { GlowText } from '@/components/premium/GlowText';
import { Button } from '@/components/ui/button';
import { Heart, MessageCircle, Share, Bookmark, Search, Filter, Sparkles, MapPin, X } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useToast } from '@/components/premium/Toast';
import { ClickSparkWrapper } from '@/components/effects/ClickSparkWrapper';

const mockPosts = [
  {
    id: 1,
    user: { name: 'Sarah Chen', role: 'Adventure Blogger', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
    title: 'Secret Waterfall Hike in Bali',
    destinations: ['Bali', 'Indonesia'],
    category: 'Hidden Gems',
    likes: 2450,
    comments: 128,
    image: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=800&auto=format&fit=crop',
    description: 'Found this incredible spot after a 2-hour hike through the jungle. The water is perfectly clear and so refreshing! Make sure to bring water shoes.'
  },
  {
    id: 2,
    user: { name: 'James Wilson', role: 'Foodie Explorer', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James' },
    title: '3 Days in Paris: Michelin on a Budget',
    destinations: ['Paris', 'France'],
    category: 'Culinary',
    likes: 1840,
    comments: 94,
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800&auto=format&fit=crop',
    description: 'Who says Paris has to be expensive? Heres my full itinerary for hitting top-tier bistros without breaking the bank.'
  },
  {
    id: 3,
    user: { name: 'Elena Rossi', role: 'Culture Enthusiast', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elena' },
    title: 'Tuscan Countryside Road Trip Itinerary',
    destinations: ['Tuscany', 'Italy'],
    category: 'Luxury Picks',
    likes: 3100,
    comments: 245,
    image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=800&auto=format&fit=crop',
    description: 'Rolling hills, infinite vineyards, and ancient villas. Rent a classic car and drive through these 5 essential Tuscan towns.'
  },
  {
    id: 4,
    user: { name: 'Mark Davis', role: 'Digital Nomad', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mark' },
    title: 'Working from Tokyo: Cafe Guide',
    destinations: ['Tokyo', 'Japan'],
    category: 'Digital Nomad',
    likes: 1200,
    comments: 50,
    image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=800&auto=format&fit=crop',
    description: 'Fast wifi, great coffee, and laptop-friendly atmospheres. Here are my top 10 cafes to work from in Tokyo.'
  }
];

const categories = ['All Adventures', 'Solo Travel', 'Digital Nomad', 'Hidden Gems', 'Budget Friendly', 'Luxury Picks', 'Hiking', 'Culinary'];

export function Community() {
  const { toast } = useToast();
  const [likedPosts, setLikedPosts] = useState<number[]>(() => {
    const saved = localStorage.getItem('traveloop-likes');
    return saved ? JSON.parse(saved) : [];
  });
  const [savedPosts, setSavedPosts] = useState<number[]>(() => {
    const saved = localStorage.getItem('traveloop-saved');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [activeCategory, setActiveCategory] = useState('All Adventures');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(3);
  const [expandedPost, setExpandedPost] = useState<any>(null);

  useEffect(() => localStorage.setItem('traveloop-likes', JSON.stringify(likedPosts)), [likedPosts]);
  useEffect(() => localStorage.setItem('traveloop-saved', JSON.stringify(savedPosts)), [savedPosts]);

  const toggleLike = (id: number) => {
    setLikedPosts(prev => {
      const isLiked = prev.includes(id);
      if (!isLiked) toast({ title: 'Post liked', description: 'Added to your liked adventures.', type: 'info' });
      return isLiked ? prev.filter(p => p !== id) : [...prev, id];
    });
  };

  const toggleSave = (id: number) => {
    setSavedPosts(prev => {
      const isSaved = prev.includes(id);
      if (!isSaved) toast({ title: 'Post saved', description: 'Saved to your bookmarks.', type: 'success' });
      return isSaved ? prev.filter(p => p !== id) : [...prev, id];
    });
  };

  const filteredPosts = mockPosts.filter(p => {
    const matchesCat = activeCategory === 'All Adventures' || p.category === activeCategory;
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.destinations.some(d => d.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-12 pb-24 relative">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-pink-400 mb-3">
            <Sparkles className="h-5 w-5 opacity-90" />
            <span className="label-premium text-pink-400/80">Community Hub</span>
          </div>
          <GlowText as="h1" variant="white" className="text-4xl md:text-5xl font-semibold tracking-tight mb-3">Explorer Feed</GlowText>
          <p className="text-[var(--text-secondary)] text-lg tracking-wide leading-relaxed">Discover routes, hidden gems, and community adventures.</p>
        </div>
        <div className="flex gap-3">
          <div className="relative group">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)] group-focus-within:text-pink-400 transition-colors" />
             <input 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search trips..." 
                className="w-full md:w-64 bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-[var(--text-muted)] outline-none focus:border-pink-500/50 focus:bg-white/10 transition-all shadow-none focus:shadow-[0_0_15px_rgba(236,72,153,0.15)]" 
             />
          </div>
          <Button onClick={() => toast({ title: 'Filters', description: 'Advanced filters coming soon.', type: 'info' })} variant="outline" className="border-white/10 bg-white/5 hover:bg-white/10 rounded-xl h-[46px]">
            <Filter className="mr-2 h-4 w-4" /> Filters
          </Button>
        </div>
      </header>

      {/* Categories Scroller */}
      <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-none">
        {categories.map((cat, i) => (
          <button 
            key={i} 
            onClick={() => { setActiveCategory(cat); setVisibleCount(3); }}
            className={`px-6 py-2.5 text-sm font-medium tracking-wide rounded-full whitespace-nowrap transition-all ${activeCategory === cat ? 'bg-gradient-to-r from-pink-500 to-rose-400 text-white shadow-[0_0_20px_rgba(244,63,94,0.3)] border-transparent' : 'border border-white/10 bg-white/5 text-[var(--text-secondary)] hover:bg-white/10 hover:text-white'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredPosts.slice(0, visibleCount).map((post, i) => {
            const isLiked = likedPosts.includes(post.id);
            const isSaved = savedPosts.includes(post.id);

            return (
              <motion.div 
                layout
                key={post.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.05 }}
              >
                <GlassCard glow className="group p-0 overflow-hidden border border-white/10 hover:border-pink-500/30 transition-all flex flex-col h-full bg-[var(--surface-card)] relative">
                  <div className="relative h-72 overflow-hidden cursor-pointer" onClick={() => setExpandedPost(post)}>
                    <img src={post.image} className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-1000 ease-out" alt={post.title} />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A162C] via-transparent to-transparent opacity-80" />
                    
                    {/* Top Right Actions */}
                    <div className="absolute top-4 right-4 z-10 flex gap-2">
                      <ClickSparkWrapper color="#fff">
                        <button 
                          onClick={(e) => { e.stopPropagation(); toggleSave(post.id); }}
                          className={`h-10 w-10 rounded-full flex items-center justify-center backdrop-blur-md border transition-all ${isSaved ? 'bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.4)]' : 'bg-black/20 border-white/10 text-white hover:bg-black/40'}`}
                        >
                          <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                        </button>
                      </ClickSparkWrapper>
                    </div>

                    {/* Hover Reveal Details */}
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <button className="px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 rounded-full text-white font-bold text-sm tracking-wide transition-colors">
                        Explore Itinerary
                      </button>
                    </div>

                    {/* Floating Tags */}
                    <div className="absolute bottom-4 left-4 flex gap-2 z-10">
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-bold shadow-lg">
                        <MapPin className="w-3 h-3 text-pink-400" />
                        {post.destinations[0]}
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6 flex-1 flex flex-col relative bg-[var(--surface-card)] z-20">
                    <div className="flex items-center gap-3 mb-4">
                      <Avatar className="h-10 w-10 border border-white/10 group-hover:border-pink-500/50 transition-colors">
                        <AvatarImage src={post.user.avatar} />
                        <AvatarFallback>{post.user.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-[15px] font-medium text-white leading-none group-hover:text-pink-400 transition-colors">{post.user.name}</p>
                        <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-[0.15em] mt-1.5 font-medium">{post.user.role}</p>
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-semibold mb-4 line-clamp-2 leading-snug tracking-tight text-white/90">
                      {post.title}
                    </h3>
                    
                    <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <ClickSparkWrapper color="#F43F5E">
                          <button 
                            onClick={(e) => { e.stopPropagation(); toggleLike(post.id); }}
                            className={`flex items-center gap-2 font-medium text-[15px] transition-colors ${isLiked ? 'text-rose-500' : 'text-[var(--text-secondary)] hover:text-white'}`}
                          >
                            <motion.div animate={isLiked ? { scale: [1, 1.3, 1] } : { scale: 1 }} transition={{ duration: 0.3 }}>
                              <Heart className={`h-5 w-5 ${isLiked ? 'fill-rose-500 drop-shadow-[0_0_8px_rgba(244,63,94,0.5)]' : ''}`} />
                            </motion.div>
                            {isLiked ? (post.likes + 1).toLocaleString() : post.likes.toLocaleString()}
                          </button>
                        </ClickSparkWrapper>
                        <button onClick={() => toast({ title: 'Comments', description: 'Opening comments thread...', type: 'info' })} className="flex items-center gap-2 font-medium text-[15px] text-[var(--text-secondary)] hover:text-white transition-colors">
                          <MessageCircle className="h-5 w-5 opacity-80" />
                          {post.comments}
                        </button>
                      </div>
                      <button onClick={() => {
                          navigator.clipboard.writeText(window.location.href);
                          toast({ title: 'Link copied', description: 'Post link copied to clipboard.', type: 'success' });
                        }} 
                        className="text-[var(--text-secondary)] hover:text-white p-2 rounded-full hover:bg-white/5 transition-colors"
                      >
                        <Share className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
      
      {filteredPosts.length > visibleCount && (
        <div className="flex justify-center pt-8 pb-12">
          <button 
            onClick={() => setVisibleCount(v => v + 3)}
            className="rounded-full h-14 px-8 border border-white/10 bg-white/5 hover:bg-white/10 text-white font-bold transition-all shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:shadow-[0_0_25px_rgba(255,255,255,0.1)]"
          >
            Load More Journeys
          </button>
        </div>
      )}

      {/* Expanded Post Modal */}
      <AnimatePresence>
        {expandedPost && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
            onClick={() => setExpandedPost(null)}
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0A162C] border border-white/10 rounded-3xl max-w-2xl w-full overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col max-h-[90vh]"
            >
              <div className="relative h-64 sm:h-80 shrink-0">
                 <img src={expandedPost.image} className="w-full h-full object-cover" alt="" />
                 <div className="absolute inset-0 bg-gradient-to-t from-[#0A162C] to-transparent" />
                 <button 
                   onClick={() => setExpandedPost(null)}
                   className="absolute top-4 right-4 h-10 w-10 rounded-full bg-black/30 hover:bg-black/50 border border-white/10 flex items-center justify-center text-white transition-colors"
                 >
                   <X className="h-5 w-5" />
                 </button>
              </div>
               <div className="p-8 pt-0 flex-1 overflow-y-auto relative z-10 -mt-10">
                 <h2 className="text-3xl font-semibold tracking-tight text-white mb-5">{expandedPost.title}</h2>
                 <div className="flex items-center gap-4 mb-8">
                    <Avatar className="h-12 w-12 border border-pink-500/30 shadow-[0_0_15px_rgba(236,72,153,0.2)]">
                      <AvatarImage src={expandedPost.user.avatar} />
                      <AvatarFallback>{expandedPost.user.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-white text-[15px]">{expandedPost.user.name}</p>
                      <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-[0.15em] font-medium mt-1">{expandedPost.user.role}</p>
                    </div>
                 </div>
                 <p className="text-[var(--text-secondary)] leading-loose tracking-wide text-lg mb-8">
                   {expandedPost.description}
                 </p>
                 <div className="flex flex-wrap gap-2 mb-8">
                   {expandedPost.destinations.map((d: string) => (
                     <span key={d} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-pink-300">
                       {d}
                     </span>
                   ))}
                   <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-cyan-300">
                     {expandedPost.category}
                   </span>
                 </div>
                 <Button className="w-full bg-gradient-to-r from-pink-500 to-rose-400 hover:opacity-90 h-14 rounded-xl text-lg font-bold shadow-[0_0_20px_rgba(244,63,94,0.3)]">
                   View Full Itinerary
                 </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
