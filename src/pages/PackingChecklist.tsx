import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GlassCard } from '@/components/premium/GlassCard';
import { GlowText } from '@/components/premium/GlowText';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/components/premium/Toast';
import { 
  Backpack, 
  Trash2, 
  Plus, 
  Briefcase, 
  Smartphone, 
  FileText, 
  Shirt,
  Check
} from 'lucide-react';
import { Input } from '@/components/ui/input';

const categories = [
  { name: 'Essentials', icon: Briefcase, color: 'text-blue-400', bg: 'bg-blue-400/10', border: 'border-blue-400/30' },
  { name: 'Electronics', icon: Smartphone, color: 'text-cyan-400', bg: 'bg-cyan-400/10', border: 'border-cyan-400/30' },
  { name: 'Clothing', icon: Shirt, color: 'text-purple-400', bg: 'bg-purple-400/10', border: 'border-purple-400/30' },
  { name: 'Documents', icon: FileText, color: 'text-emerald-400', bg: 'bg-emerald-400/10', border: 'border-emerald-400/30' },
];

const initialItems = [
  { id: '1', text: 'Passport & Visas', category: 'Documents', checked: true },
  { id: '2', text: 'Universal Adapter', category: 'Electronics', checked: false },
  { id: '3', text: 'Noise-canceling Headphones', category: 'Electronics', checked: true },
  { id: '4', text: 'Portable charger (Power bank)', category: 'Electronics', checked: false },
  { id: '5', text: 'Comfortable walking shoes', category: 'Clothing', checked: true },
  { id: '6', text: 'Lightweight jacket', category: 'Clothing', checked: false },
  { id: '7', text: 'First-aid kit', category: 'Essentials', checked: false },
];

export function PackingChecklist() {
  const { toast } = useToast();
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('traveloop-checklist');
    if (saved) return JSON.parse(saved);
    return initialItems;
  });
  const [newItemText, setNewItemText] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('traveloop-checklist', JSON.stringify(items));
  }, [items]);

  const checkedCount = items.filter((i: any) => i.checked).length;
  const progress = items.length === 0 ? 0 : (checkedCount / items.length) * 100;

  const toggleItem = (id: string) => {
    const item = items.find((i: any) => i.id === id);
    setItems(items.map((i: any) => i.id === id ? { ...i, checked: !i.checked } : i));
    if (!item.checked) {
      toast({ title: 'Item packed', description: `${item.text} is ready to go.`, type: 'success' });
    }
  };

  const addItem = () => {
    if (!newItemText.trim()) return;
    const newItem = {
      id: Date.now().toString(),
      text: newItemText,
      category: activeCategory || 'Essentials',
      checked: false
    };
    setItems([newItem, ...items]);
    setNewItemText('');
    toast({ title: 'Item added', description: `${newItem.text} added to your list.`, type: 'info' });
  };

  const deleteItem = (id: string) => {
    setItems(items.filter((i: any) => i.id !== id));
    toast({ title: 'Item deleted', description: 'Removed from your list.', type: 'error' });
  };

  const filteredItems = activeCategory 
    ? items.filter((i: any) => i.category === activeCategory)
    : items;

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-12 pb-24">
      <header className="space-y-8">
        <div>
          <div className="flex items-center gap-2 text-orange-400 mb-4">
            <Backpack className="h-5 w-5 opacity-90" />
            <span className="label-premium text-orange-400/80">Inventory Control</span>
          </div>
          <GlowText as="h1" variant="white" className="text-4xl md:text-5xl font-semibold tracking-tight">Packing Checklist</GlowText>
          <p className="text-[var(--text-secondary)] mt-4 text-lg tracking-wide leading-relaxed">Elite travelers never forget the essentials.</p>
        </div>

        <GlassCard className="p-8 bg-gradient-to-br from-[var(--surface-card)] to-orange-900/10 border-orange-500/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 blur-[80px] rounded-full pointer-events-none" />
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative z-10">
            <div className="space-y-2">
              <p className="text-4xl font-semibold tracking-tight flex items-baseline gap-3">
                {Math.round(progress)}% 
                <span className="label-premium">Pack Completion</span>
              </p>
              <p className="text-sm text-[var(--text-secondary)]">{checkedCount} of {items.length} items stowed securely.</p>
            </div>
            <div className="flex-1 max-w-sm w-full">
              <div className="h-3 bg-white/5 rounded-full overflow-hidden border border-white/5">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 1, type: "spring" }}
                  className="h-full bg-gradient-to-r from-orange-500 to-amber-400 relative"
                >
                  <div className="absolute inset-0 bg-white/20 w-full h-full animate-pulse" />
                </motion.div>
              </div>
            </div>
          </div>
        </GlassCard>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {categories.map((cat) => (
          <button 
            key={cat.name} 
            onClick={() => setActiveCategory(activeCategory === cat.name ? null : cat.name)}
            className={`h-auto py-5 flex flex-col items-center justify-center gap-3 rounded-2xl border transition-all group ${activeCategory === cat.name ? 'bg-white/10 border-orange-500/50 shadow-[0_0_15px_rgba(249,115,22,0.2)]' : 'border-white/5 bg-white/5 hover:bg-white/10 hover:border-white/20'}`}
          >
            <div className={`w-10 h-10 rounded-xl ${cat.bg} ${cat.border} border flex items-center justify-center group-hover:scale-110 transition-transform`}>
              <cat.icon className={`h-5 w-5 ${cat.color}`} />
            </div>
            <span className={`text-[13px] tracking-wide font-medium transition-colors ${activeCategory === cat.name ? 'text-white' : 'text-[var(--text-secondary)] group-hover:text-white'}`}>{cat.name}</span>
          </button>
        ))}
      </div>

      <div className="space-y-6">
        <form onSubmit={(e) => { e.preventDefault(); addItem(); }} className="flex gap-4">
          <div className="relative flex-1 group">
             <Input 
                value={newItemText}
                onChange={(e) => setNewItemText(e.target.value)}
                placeholder={activeCategory ? `Add new ${activeCategory.toLowerCase()} item...` : "Add new item (e.g., Sunscreen)"} 
                className="w-full bg-white/5 border-white/10 h-14 rounded-xl pl-4 pr-4 text-base focus:border-orange-500/50 focus:bg-white/10 transition-all shadow-none focus:shadow-[0_0_20px_rgba(249,115,22,0.1)]" 
             />
          </div>
          <Button type="submit" size="icon" className="h-14 w-14 shrink-0 bg-gradient-to-b from-orange-500 to-orange-600 border border-orange-400/50 rounded-xl shadow-[0_2px_10px_rgba(249,115,22,0.2),inset_0_1px_0_rgba(255,255,255,0.2)] hover:shadow-[0_4px_15px_rgba(249,115,22,0.3)] transition-all active:scale-95 hover:-translate-y-0.5">
             <Plus className="h-6 w-6 text-white drop-shadow-sm" />
          </Button>
        </form>

        <GlassCard className="p-2 overflow-hidden">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item: any) => {
              const cat = categories.find(c => c.name === item.category);
              return (
                <motion.div 
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="p-3 mb-1 last:mb-0 rounded-xl flex items-center group hover:bg-white/5 transition-colors border border-transparent hover:border-white/5 relative overflow-hidden"
                >
                  <AnimatePresence>
                    {item.checked && (
                      <motion.div 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }} 
                        exit={{ opacity: 0 }} 
                        className="absolute inset-0 bg-gradient-to-r from-orange-500/5 to-transparent pointer-events-none" 
                      />
                    )}
                  </AnimatePresence>
                  <button 
                    onClick={() => toggleItem(item.id)}
                    className={`w-6 h-6 rounded-md border flex items-center justify-center transition-all shrink-0 z-10 ${item.checked ? 'bg-orange-500 border-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.4)]' : 'border-white/20 hover:border-white/40'}`}
                  >
                    <AnimatePresence>
                      {item.checked && (
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                          <Check className="w-4 h-4 text-white" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                  <span className={`ml-4 flex-1 font-medium transition-all duration-300 z-10 ${item.checked ? 'text-[var(--text-muted)] line-through opacity-50' : 'text-white'}`}>
                    {item.text}
                  </span>
                  <div className="flex items-center gap-3 ml-4 z-10">
                     {cat && (
                       <span className={`text-[9px] uppercase tracking-[0.15em] font-medium px-2 py-1 rounded-md border ${cat.bg} ${cat.border} ${cat.color}`}>
                         {item.category}
                       </span>
                     )}
                     <button onClick={() => deleteItem(item.id)} className="h-8 w-8 rounded-lg flex items-center justify-center text-[var(--text-muted)] hover:text-red-400 hover:bg-red-500/10 opacity-0 group-hover:opacity-100 transition-all">
                        <Trash2 className="h-4 w-4" />
                     </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
          {filteredItems.length === 0 && (
            <div className="p-8 text-center text-[var(--text-muted)]">
               No items found in this category.
            </div>
          )}
        </GlassCard>
      </div>
    </div>
  );
}
