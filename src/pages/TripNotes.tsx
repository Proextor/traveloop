import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/components/premium/Toast';
import { 
  NotebookPen, 
  Search, 
  Plus, 
  Clock, 
  Tag, 
  MapPin, 
  Trash2, 
  Save, 
  Sparkles,
  MoreHorizontal
} from 'lucide-react';

const initialNotes = [
  { id: '1', title: 'Kyoto Restaurant Wishlist', snippet: 'Kichi Kichi Omurice, Gion Karyo, Izusen...', content: '### Overview\n\nKichi Kichi Omurice, Gion Karyo, Izusen...\n\n*This is an elite markdown editing experience designed for the discerning traveler. Connect thoughts, tag locations, and let AI structure your adventures.*', lastSaved: new Date().toISOString(), tags: ['Food', 'Kyoto'] },
  { id: '2', title: 'Photography Spots', snippet: 'Fushimi Inari at dawn, Arashiyama forest...', content: 'Fushimi Inari at dawn, Arashiyama forest...', lastSaved: new Date(Date.now() - 86400000).toISOString(), tags: ['Photo', 'Japan'] },
  { id: '3', title: 'Cultural Etiquette', snippet: 'Omiyage gift giving, bowing rules...', content: 'Omiyage gift giving, bowing rules...', lastSaved: new Date(Date.now() - 86400000 * 3).toISOString(), tags: ['Culture'] },
];

export function TripNotes() {
  const { toast } = useToast();
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('traveloop-notes');
    if (saved) return JSON.parse(saved);
    return initialNotes;
  });
  
  const [activeNoteId, setActiveNoteId] = useState(notes[0]?.id);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const saveTimeoutRef = useRef<any>(null);

  useEffect(() => {
    localStorage.setItem('traveloop-notes', JSON.stringify(notes));
  }, [notes]);

  const activeNote = notes.find((n: any) => n.id === activeNoteId);

  const updateActiveNote = (updates: any) => {
    if (!activeNoteId) return;
    setIsSaving(true);
    setNotes(notes.map((n: any) => n.id === activeNoteId ? { ...n, ...updates, lastSaved: new Date().toISOString(), snippet: updates.content ? updates.content.slice(0, 50) + '...' : n.snippet } : n));
    
    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    saveTimeoutRef.current = setTimeout(() => {
      setIsSaving(false);
    }, 1000);
  };

  const createNote = () => {
    const newNote = {
      id: Date.now().toString(),
      title: 'Untitled Note',
      snippet: '',
      content: '',
      lastSaved: new Date().toISOString(),
      tags: []
    };
    setNotes([newNote, ...notes]);
    setActiveNoteId(newNote.id);
  };

  const deleteNote = () => {
    if (!activeNoteId) return;
    const remaining = notes.filter((n: any) => n.id !== activeNoteId);
    setNotes(remaining);
    setActiveNoteId(remaining.length > 0 ? remaining[0].id : null);
    toast({ title: 'Note deleted', description: 'Your note has been removed.', type: 'error' });
  };

  const manualSave = () => {
    if (!isSaving) {
      toast({ title: 'Note saved', description: 'All changes synced to local storage.', type: 'success' });
    }
  };

  const filteredNotes = notes.filter((n: any) => 
    n.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    n.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    n.tags.some((t: string) => t.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const formatTime = (iso: string) => {
    const date = new Date(iso);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="flex h-full overflow-hidden bg-[var(--bg-primary)]">
      {/* Sidebar: Notes List */}
      <div className="w-80 border-r border-white/5 flex flex-col bg-[#050B14]">
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold tracking-tight flex items-center gap-3">
              <NotebookPen className="w-4 h-4 text-cyan-400 opacity-90" />
              Journal
            </h2>
            <Button onClick={createNote} size="icon" variant="ghost" className="h-8 w-8 rounded-full bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 hover:text-blue-300 transition-colors">
               <Plus className="h-4 w-4" />
            </Button>
          </div>
          <div className="relative group">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)] group-focus-within:text-cyan-400 transition-colors" />
             <input 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search notes..." 
                className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder-[var(--text-muted)] outline-none focus:border-cyan-500/50 focus:bg-white/10 transition-all shadow-none focus:shadow-[0_0_10px_rgba(34,211,238,0.1)]" 
             />
          </div>
        </div>

        <ScrollArea className="flex-1">
          <div className="px-4 pb-6 space-y-2">
            <AnimatePresence>
              {filteredNotes.map((note: any) => (
                <motion.button 
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  key={note.id}
                  onClick={() => setActiveNoteId(note.id)}
                  className={`w-full text-left p-4 rounded-xl transition-all group relative overflow-hidden ${activeNoteId === note.id ? 'bg-white/10 border-white/20 shadow-lg' : 'hover:bg-white/5 border-transparent'} border`}
                >
                  {activeNoteId === note.id && (
                    <motion.div layoutId="active-note-indicator" className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-cyan-400 rounded-r-full shadow-[0_0_10px_rgba(34,211,238,0.5)]" />
                  )}
                  <h3 className={`font-semibold tracking-tight text-[15px] mb-1.5 line-clamp-1 transition-colors ${activeNoteId === note.id ? 'text-white' : 'text-[var(--text-secondary)] group-hover:text-white'}`}>
                    {note.title || 'Untitled'}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] line-clamp-2 mb-4 leading-relaxed tracking-wide">
                    {note.snippet || 'No additional text...'}
                  </p>
                  <div className="flex items-center justify-between mt-auto">
                     <div className="flex gap-1.5 flex-wrap">
                       {note.tags?.map((t: string) => (
                         <span key={t} className="text-[9px] uppercase tracking-[0.1em] font-medium bg-white/10 px-1.5 py-0.5 rounded text-[var(--text-secondary)]">{t}</span>
                       ))}
                     </div>
                     <span className="text-[10px] text-[var(--text-muted)] font-medium">
                        {new Date(note.lastSaved).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                     </span>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
            {filteredNotes.length === 0 && (
              <p className="text-center text-sm text-[var(--text-muted)] mt-8">No notes found.</p>
            )}
          </div>
        </ScrollArea>
      </div>

      {/* Editor Surface */}
      <div className="flex-1 flex flex-col min-w-0 bg-[var(--surface-card)]/30 backdrop-blur-3xl relative">
        {activeNote ? (
          <>
            <header className="h-14 border-b border-white/5 flex items-center justify-between px-6 z-10 sticky top-0 bg-[var(--surface-card)]/50 backdrop-blur-xl">
              <div className="flex items-center gap-4 label-premium">
                 <Clock className="h-3.5 w-3.5 opacity-70" />
                 {isSaving ? (
                    <span className="flex items-center gap-2 text-cyan-400 animate-pulse">
                      Saving...
                    </span>
                 ) : (
                    <span>Last saved at {formatTime(activeNote.lastSaved)}</span>
                 )}
              </div>
              <div className="flex items-center gap-1">
                <Button onClick={deleteNote} variant="ghost" size="icon" className="h-8 w-8 text-[var(--text-muted)] hover:text-red-400 hover:bg-red-500/10">
                   <Trash2 className="h-4 w-4" />
                </Button>
                <Button onClick={() => toast({ title: 'More Options', description: 'Additional settings coming soon.', type: 'info' })} variant="ghost" size="icon" className="h-8 w-8 text-[var(--text-muted)] hover:text-white">
                   <MoreHorizontal className="h-4 w-4" />
                </Button>
                <Button onClick={manualSave} size="sm" className="bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20 gap-2 ml-2 border border-cyan-500/20 shadow-[0_0_10px_rgba(34,211,238,0.1)] hover:shadow-[0_0_15px_rgba(34,211,238,0.2)] transition-shadow">
                   <Save className="h-3.5 w-3.5" /> Save
                </Button>
              </div>
            </header>

            <ScrollArea className="flex-1">
              <div className="max-w-3xl mx-auto p-12 lg:p-20 space-y-8">
                <div className="space-y-6">
                  <input 
                    value={activeNote.title}
                    onChange={(e) => updateActiveNote({ title: e.target.value })}
                    className="w-full bg-transparent border-none text-4xl lg:text-5xl font-semibold tracking-tighter focus:outline-none placeholder-white/20 text-white"
                    placeholder="Untitled Note"
                  />
                  <div className="flex flex-wrap items-center gap-3">
                    <button onClick={() => {
                        const tag = prompt("Enter tag name:");
                        if (tag) updateActiveNote({ tags: [...(activeNote.tags || []), tag] });
                      }} 
                      className="h-8 px-3 rounded-lg border border-white/10 text-xs font-medium text-[var(--text-secondary)] flex items-center gap-2 hover:bg-white/5 hover:text-white transition-colors"
                    >
                      <Tag className="h-3.5 w-3.5" /> Add Tags
                    </button>
                    <button onClick={() => toast({ title: 'Location added', description: 'Current location attached to note.', type: 'info' })} className="h-8 px-3 rounded-lg border border-white/10 text-xs font-medium text-[var(--text-secondary)] flex items-center gap-2 hover:bg-white/5 hover:text-white transition-colors">
                      <MapPin className="h-3.5 w-3.5" /> Location
                    </button>
                    <button onClick={() => toast({ title: 'AI Enhancing...', description: 'Structuring your note.', type: 'info' })} className="h-8 px-3 rounded-lg border border-purple-500/30 bg-purple-500/10 text-xs font-medium text-purple-300 flex items-center gap-2 hover:bg-purple-500/20 transition-colors ml-auto">
                      <Sparkles className="h-3.5 w-3.5" /> AI Enhance
                    </button>
                  </div>
                </div>

                <div className="prose prose-invert prose-p:text-[var(--text-secondary)] prose-headings:text-white max-w-none">
                  <textarea 
                     value={activeNote.content}
                     onChange={(e) => updateActiveNote({ content: e.target.value })}
                     className="w-full bg-transparent border-none text-lg leading-loose tracking-wide focus:outline-none min-h-[600px] resize-none placeholder-white/10 font-sans text-[var(--text-secondary)]"
                     placeholder="Type '/' for commands or start writing your travel ideas..."
                  />
                </div>
              </div>
            </ScrollArea>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-[var(--text-muted)] space-y-4">
             <NotebookPen className="w-16 h-16 opacity-20" />
             <p>Select a note or create a new one</p>
             <Button onClick={createNote} variant="outline" className="border-white/10 hover:bg-white/5">
               Create Note
             </Button>
          </div>
        )}
      </div>
    </div>
  );
}
