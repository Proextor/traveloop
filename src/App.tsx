import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sidebar } from '@/components/Sidebar';
import { LandingPage } from '@/pages/LandingPage';
import { Dashboard } from '@/pages/Dashboard';
import { CreateTrip } from '@/pages/CreateTrip';
import { BudgetAnalytics } from '@/pages/BudgetAnalytics';
import { Community } from '@/pages/Community';
import { ItineraryBuilder } from '@/pages/ItineraryBuilder';
import { PackingChecklist } from '@/pages/PackingChecklist';
import { TripNotes } from '@/pages/TripNotes';
import { Login } from '@/pages/Login';
import { Profile } from '@/pages/Profile';
import { Search } from 'lucide-react';
import { PremiumInput } from '@/components/premium/PremiumInput';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { CommandPalette } from '@/components/CommandPalette';
import { FloatingAssistant } from '@/components/FloatingAssistant';
import { ToastProvider } from '@/components/premium/Toast';

function AppContent() {
  const location = useLocation();
  const navigate = useNavigate();
  const isFullPage = ['/', '/login'].includes(location.pathname);
  
  // Dummy authentication logic for the UI demo
  const [isAuthenticated, setIsAuthenticated] = useState(true);

  useEffect(() => {
    if (location.pathname === '/' || location.pathname === '/login') {
      setIsAuthenticated(false);
    } else {
      setIsAuthenticated(true);
    }
  }, [location.pathname]);

  return (
    <div className="dark min-h-screen bg-[var(--bg-primary)] text-foreground relative overflow-hidden">
      {/* Background ambient glows */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/5 blur-[120px] pointer-events-none" />
      </div>

      <div className="relative flex h-screen overflow-hidden z-10">
        {!isFullPage && isAuthenticated && (
          <Sidebar className="w-20 lg:w-64 hidden md:flex shrink-0 z-30" />
        )}

        <div className="flex-1 flex flex-col min-w-0">
          {!isFullPage && isAuthenticated && (
            <header className="h-16 border-b border-[var(--border-primary)] flex items-center justify-between px-8 glass-darker z-20">
              <div className="relative w-96 max-w-full group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-cyan-400 transition-colors" />
                <input 
                  placeholder="Search destinations (Press Ctrl+K)" 
                  className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-white placeholder-muted-foreground outline-none focus:border-cyan-500/50 focus:bg-white/10 transition-all shadow-[0_0_15px_rgba(6,182,212,0)] focus:shadow-[0_0_15px_rgba(6,182,212,0.15)]"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1">
                  <kbd className="bg-white/10 border border-white/20 text-muted-foreground px-1.5 rounded text-[10px] font-mono">⌘</kbd>
                  <kbd className="bg-white/10 border border-white/20 text-muted-foreground px-1.5 rounded text-[10px] font-mono">K</kbd>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-medium">Alex Rivera</p>
                  <p className="text-xs text-[var(--accent-cyan)] font-medium">Premium Member</p>
                </div>
                <Avatar className="h-9 w-9 border border-cyan-500/50 shadow-[0_0_10px_rgba(6,182,212,0.3)] hover:scale-105 transition-transform cursor-pointer">
                  <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" />
                  <AvatarFallback>AR</AvatarFallback>
                </Avatar>
              </div>
            </header>
          )}

          <main className="flex-1 overflow-auto relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="h-full"
              >
                <Routes location={location}>
                  <Route path="/" element={<LandingPage onStart={() => navigate('/login')} />} />
                  <Route path="/login" element={<Login onLogin={() => navigate('/dashboard')} />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/create" element={<CreateTrip onCreated={() => navigate('/itinerary')} />} />
                  <Route path="/itinerary" element={<ItineraryBuilder />} />
                  <Route path="/budget" element={<BudgetAnalytics />} />
                  <Route path="/checklist" element={<PackingChecklist />} />
                  <Route path="/notes" element={<TripNotes />} />
                  <Route path="/community" element={<Community />} />
                  <Route path="/trips" element={<Dashboard />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="*" element={<Navigate to="/dashboard" replace />} />
                </Routes>
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
      <FloatingAssistant />
      <CommandPalette />
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </ToastProvider>
  );
}
