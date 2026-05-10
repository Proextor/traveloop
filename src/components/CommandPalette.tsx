import { useState, useEffect } from 'react';
import { Command } from 'cmdk';
import { useNavigate } from 'react-router-dom';
import { Compass, Plus, CreditCard, Backpack, NotebookPen, Users, Map, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  const runCommand = (command: () => void) => {
    setOpen(false);
    command();
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-[15vh] bg-black/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-2xl bg-[var(--surface-card)] border border-[var(--border-primary)] rounded-xl shadow-2xl overflow-hidden glass-premium"
          >
            <Command
              className="w-full flex flex-col"
              onKeyDown={(e) => {
                if (e.key === 'Escape') setOpen(false);
              }}
            >
              <div className="flex items-center border-b border-white/10 px-4">
                <Compass className="w-5 h-5 text-muted-foreground mr-3" />
                <Command.Input 
                  placeholder="Where do you want to go next?" 
                  className="w-full h-14 bg-transparent outline-none text-white placeholder-muted-foreground text-lg"
                  autoFocus
                />
                <button onClick={() => setOpen(false)} className="p-1 rounded-md hover:bg-white/10 text-muted-foreground hover:text-white transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <Command.List className="max-h-[300px] overflow-y-auto p-2 scrollbar-thin">
                <Command.Empty className="p-6 text-center text-muted-foreground">No destinations or commands found.</Command.Empty>
                
                <Command.Group heading="Quick Actions" className="text-xs font-medium text-muted-foreground px-2 py-1 [&>[cmdk-group-items]]:mt-2">
                  <Command.Item 
                    onSelect={() => runCommand(() => navigate('/create'))}
                    className="flex items-center px-4 py-3 rounded-lg cursor-pointer hover:bg-white/10 aria-selected:bg-white/10 transition-colors text-white"
                  >
                    <Plus className="w-4 h-4 mr-3 text-cyan-400" />
                    Plan a New Trip
                  </Command.Item>
                  <Command.Item 
                    onSelect={() => runCommand(() => navigate('/budget'))}
                    className="flex items-center px-4 py-3 rounded-lg cursor-pointer hover:bg-white/10 aria-selected:bg-white/10 transition-colors text-white"
                  >
                    <CreditCard className="w-4 h-4 mr-3 text-emerald-400" />
                    Review Budgets
                  </Command.Item>
                </Command.Group>

                <Command.Group heading="Navigation" className="mt-4 text-xs font-medium text-muted-foreground px-2 py-1 [&>[cmdk-group-items]]:mt-2">
                  <Command.Item 
                    onSelect={() => runCommand(() => navigate('/dashboard'))}
                    className="flex items-center px-4 py-3 rounded-lg cursor-pointer hover:bg-white/10 aria-selected:bg-white/10 transition-colors text-white"
                  >
                    <Map className="w-4 h-4 mr-3 text-blue-400" />
                    Dashboard
                  </Command.Item>
                  <Command.Item 
                    onSelect={() => runCommand(() => navigate('/checklist'))}
                    className="flex items-center px-4 py-3 rounded-lg cursor-pointer hover:bg-white/10 aria-selected:bg-white/10 transition-colors text-white"
                  >
                    <Backpack className="w-4 h-4 mr-3 text-orange-400" />
                    Packing Checklist
                  </Command.Item>
                  <Command.Item 
                    onSelect={() => runCommand(() => navigate('/notes'))}
                    className="flex items-center px-4 py-3 rounded-lg cursor-pointer hover:bg-white/10 aria-selected:bg-white/10 transition-colors text-white"
                  >
                    <NotebookPen className="w-4 h-4 mr-3 text-purple-400" />
                    Trip Notes
                  </Command.Item>
                  <Command.Item 
                    onSelect={() => runCommand(() => navigate('/community'))}
                    className="flex items-center px-4 py-3 rounded-lg cursor-pointer hover:bg-white/10 aria-selected:bg-white/10 transition-colors text-white"
                  >
                    <Users className="w-4 h-4 mr-3 text-pink-400" />
                    Community
                  </Command.Item>
                </Command.Group>
              </Command.List>
            </Command>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
