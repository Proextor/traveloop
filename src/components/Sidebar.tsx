import { useState, useEffect, useRef } from 'react';
import { 
  LayoutDashboard, 
  Map as MapIcon, 
  PlusCircle, 
  Wallet, 
  Backpack, 
  NotebookPen, 
  Globe, 
  User, 
  Settings,
  LogOut,
  ChevronLeft,
  Menu,
  X
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import gsap from 'gsap';

interface SidebarProps {
  className?: string;
}

const menuGroups = [
  {
    title: 'Journeys',
    items: [
      { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
      { icon: MapIcon, label: 'My Trips', href: '/trips' },
      { icon: PlusCircle, label: 'Create Trip', href: '/create' },
    ]
  },
  {
    title: 'Tools',
    items: [
      { icon: Wallet, label: 'Budget', href: '/budget' },
      { icon: Backpack, label: 'Checklist', href: '/checklist' },
      { icon: NotebookPen, label: 'Notes', href: '/notes' },
      { icon: Globe, label: 'Community', href: '/community' },
    ]
  }
];

const secondaryItems = [
  { icon: User, label: 'Profile', href: '/profile' },
  { icon: Settings, label: 'Settings', href: '/dashboard' },
];

export function Sidebar({ className }: SidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  const [isExpanded, setIsExpanded] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);
  
  const labelsRef = useRef<(HTMLSpanElement | HTMLHeadingElement)[]>([]);
  labelsRef.current = [];

  const addToRefs = (el: HTMLSpanElement | HTMLHeadingElement | null) => {
    if (el && !labelsRef.current.includes(el)) {
      labelsRef.current.push(el);
    }
  };

  // Desktop GSAP Animations
  useEffect(() => {
    if (window.innerWidth < 768) return;
    
    const ctx = gsap.context(() => {
      if (!sidebarRef.current) return;
      
      if (isExpanded) {
        gsap.to(sidebarRef.current, { width: 240, duration: 0.4, ease: "power3.inOut" });
        gsap.to(labelsRef.current, { 
          opacity: 1, 
          x: 0, 
          duration: 0.3, 
          stagger: 0.01, 
          ease: "power2.out",
          onComplete: () => {
            gsap.set(labelsRef.current, { clearProps: "pointerEvents" });
          }
        });
      } else {
        gsap.to(sidebarRef.current, { width: 64, duration: 0.4, ease: "power3.inOut" });
        gsap.to(labelsRef.current, { 
          opacity: 0, 
          x: -5, 
          duration: 0.2, 
          ease: "power2.in",
          onComplete: () => {
            gsap.set(labelsRef.current, { pointerEvents: "none" });
          }
        });
      }
    }, sidebarRef);

    return () => ctx.revert();
  }, [isExpanded]);

  // Handle window resize for mobile vs desktop logic
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setIsExpanded(true); 
      }
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-[#030712]/90 backdrop-blur-2xl border-r border-white/5 relative overflow-hidden w-full transition-colors">
      
      {/* Header */}
      <div className="flex items-center justify-between p-4 z-10 relative shrink-0 h-16">
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => { navigate('/dashboard'); setIsMobileOpen(false); }}>
          <div className="w-8 h-8 shrink-0 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-colors">
            <Globe className="w-4 h-4 text-cyan-400" />
          </div>
          <span 
            ref={addToRefs} 
            className="text-lg font-bold tracking-tight text-white whitespace-nowrap overflow-hidden"
          >
            Traveloop
          </span>
        </div>
        
        {/* Desktop Toggle Button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="hidden md:flex w-7 h-7 rounded-md items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-colors shrink-0"
        >
          {isExpanded ? <ChevronLeft className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>

        {/* Mobile close button */}
        <button onClick={() => setIsMobileOpen(false)} className="md:hidden w-7 h-7 flex items-center justify-center text-white/50 hover:text-white transition-colors">
           <X className="w-5 h-5" />
        </button>
      </div>

      <ScrollArea className="flex-1 px-3 z-10">
        <div className="space-y-6 mt-2 pb-6">
          {menuGroups.map((group) => (
            <div key={group.title} className="flex flex-col">
              <h3 
                ref={addToRefs}
                className="mb-2 px-2.5 text-[11px] font-semibold uppercase tracking-wider text-white/30 whitespace-nowrap overflow-hidden h-4 flex items-center"
              >
                {group.title}
              </h3>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const isActive = currentPath === item.href;
                  return (
                    <div key={item.label} className="relative group/item">
                      <button
                        onClick={() => { navigate(item.href); setIsMobileOpen(false); }}
                        className={cn(
                          "w-full flex items-center gap-3 h-10 px-2.5 rounded-lg transition-colors relative overflow-hidden group/btn",
                          isActive ? "text-cyan-400 bg-cyan-500/10" : "text-white/60 hover:text-white hover:bg-white/5"
                        )}
                      >
                        {isActive && (
                          <motion.div 
                            layoutId="sidebar-active" 
                            className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-cyan-400 rounded-r-full"
                            initial={false}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                          />
                        )}
                        <item.icon className="w-5 h-5 shrink-0 relative z-10 transition-transform duration-200 group-hover/btn:scale-105" />
                        <span 
                          ref={addToRefs} 
                          className={cn("font-medium text-sm relative z-10 whitespace-nowrap overflow-hidden", isActive && "text-white font-semibold")}
                        >
                          {item.label}
                        </span>
                      </button>
                      
                      {/* Tooltip for collapsed state */}
                      {!isExpanded && (
                        <div className="absolute left-[calc(100%+8px)] top-1/2 -translate-y-1/2 px-2.5 py-1.5 bg-[#1f2937] border border-white/10 rounded-md text-xs font-medium text-white opacity-0 pointer-events-none transition-all duration-200 group-hover/item:opacity-100 z-50 whitespace-nowrap hidden md:block shadow-xl">
                           {item.label}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="pt-2">
             <div className="space-y-0.5">
                {secondaryItems.map((item) => {
                  const isActive = currentPath === item.href;
                  return (
                    <div key={item.label} className="relative group/item">
                      <button
                        onClick={() => { navigate(item.href); setIsMobileOpen(false); }}
                        className={cn(
                          "w-full flex items-center gap-3 h-10 px-2.5 rounded-lg transition-colors relative overflow-hidden group/btn",
                          isActive ? "text-cyan-400 bg-cyan-500/10" : "text-white/60 hover:text-white hover:bg-white/5"
                        )}
                      >
                         {isActive && (
                          <motion.div 
                            layoutId="sidebar-active" 
                            className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-cyan-400 rounded-r-full"
                            initial={false}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                          />
                        )}
                        <item.icon className="w-5 h-5 shrink-0 relative z-10 transition-transform duration-200 group-hover/btn:scale-105" />
                        <span ref={addToRefs} className={cn("font-medium text-sm relative z-10 whitespace-nowrap overflow-hidden", isActive && "text-white font-semibold")}>{item.label}</span>
                      </button>
                      {!isExpanded && (
                        <div className="absolute left-[calc(100%+8px)] top-1/2 -translate-y-1/2 px-2.5 py-1.5 bg-[#1f2937] border border-white/10 rounded-md text-xs font-medium text-white opacity-0 pointer-events-none transition-all duration-200 group-hover/item:opacity-100 z-50 whitespace-nowrap hidden md:block shadow-xl">
                           {item.label}
                        </div>
                      )}
                    </div>
                  );
                })}
             </div>
          </div>
        </div>
      </ScrollArea>

      <div className="p-3 z-10 shrink-0 border-t border-white/5">
        <button
          onClick={() => { navigate('/'); setIsMobileOpen(false); }}
          className="w-full flex items-center gap-3 h-10 px-2.5 rounded-lg text-rose-400/80 hover:text-rose-400 hover:bg-rose-500/10 transition-colors group overflow-hidden"
        >
          <LogOut className="w-5 h-5 shrink-0" />
          <span ref={addToRefs} className="font-medium text-sm whitespace-nowrap overflow-hidden">Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 w-full h-14 bg-[#030712]/90 backdrop-blur-xl border-b border-white/5 z-40 flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-white/5 border border-white/10 flex items-center justify-center">
            <Globe className="w-4 h-4 text-cyan-400" />
          </div>
          <span className="font-bold text-white text-base">Traveloop</span>
        </div>
        <button onClick={() => setIsMobileOpen(true)} className="text-white/70 hover:text-white transition-colors p-1">
           <Menu className="w-5 h-5" />
        </button>
      </div>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsMobileOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 md:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 h-full w-[260px] z-50 md:hidden shadow-2xl"
            >
              <SidebarContent />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar Container */}
      <div 
        ref={sidebarRef} 
        className={cn("hidden md:block h-screen shrink-0 relative z-40 bg-[#030712] border-r border-white/5 overflow-hidden", className)}
        style={{ width: isExpanded ? 240 : 64 }}
      >
        <SidebarContent />
      </div>
    </>
  );
}
