
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { User } from '../types';

const MOCK_EBOOK = {
  id: '1',
  title: 'Moonrise in Motion',
  pages: [
    'https://images.unsplash.com/photo-1534067783941-51c9c23ecefd?auto=format&fit=crop&q=80&w=1200&h=1600&grayscale=true',
    'https://images.unsplash.com/photo-1518005020251-5fb28d0527c1?auto=format&fit=crop&q=80&w=1200&h=1600&grayscale=true',
    'https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&q=80&w=1200&h=1600&grayscale=true',
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1200&h=1600&grayscale=true',
    'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=1200&h=1600&grayscale=true',
  ],
  description: 'Digital Anthology - Volume I'
};

const EbookViewer: React.FC<{ user: User | null }> = ({ user }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(0);
  const [isTabHidden, setIsTabHidden] = useState(false);

  useEffect(() => {
    if (!user) {
        navigate('/');
        return;
    }

    // Explicitly block right-click and specific deterrents in the viewer
    const handleContextMenu = (e: MouseEvent) => e.preventDefault();
    const handleKeyDown = (e: KeyboardEvent) => {
      // Block Print, Save, Inspect
      if ((e.ctrlKey || e.metaKey) && (e.key === 'p' || e.key === 's' || e.key === 'u' || e.key === 'i' || e.key === 'j')) {
        e.preventDefault();
      }
    };

    // Visibility change handler to blur content when tab is hidden
    const handleVisibilityChange = () => {
      setIsTabHidden(document.hidden);
    };

    window.addEventListener('contextmenu', handleContextMenu);
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    
    return () => {
      window.removeEventListener('contextmenu', handleContextMenu);
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [user, navigate]);

  if (!user) return null;

  return (
    <div className={`min-h-screen bg-[#02060c] pt-32 pb-24 px-6 flex flex-col items-center blur-on-inactive overflow-hidden relative ${isTabHidden ? 'filter blur-[100px] grayscale brightness-0' : ''}`}>
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-slate-900/30 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-5xl w-full flex justify-between items-end mb-16 border-b border-white/5 pb-10 relative z-10">
        <div>
          <span className="text-[9px] tracking-[0.5em] uppercase text-slate-500 mb-4 block">Digital Portfolio</span>
          <h1 className="text-5xl serif italic text-slate-100">{MOCK_EBOOK.title}</h1>
        </div>
        <div className="text-[10px] font-bold tracking-[0.4em] text-slate-500 uppercase pb-1">
          {currentPage + 1} • {MOCK_EBOOK.pages.length}
        </div>
      </div>

      {/* Reader Container */}
      <div 
        className="relative w-full max-w-4xl aspect-[3/4] bg-[#050b14] shadow-[0_0_100px_rgba(0,0,0,0.8)] flex items-center justify-center overflow-hidden border border-white/5 select-none relative z-10"
        onContextMenu={(e) => e.preventDefault()}
      >
        {/* Anti-screenshot Watermark overlay */}
        <div className="absolute inset-0 z-20 pointer-events-none opacity-[0.02] grid grid-cols-4 grid-rows-4 p-12 mix-blend-screen">
           {Array.from({length: 16}).map((_, i) => (
             <div key={i} className="flex items-center justify-center rotate-[-25deg] text-[10px] font-bold whitespace-nowrap uppercase tracking-[0.3em] text-white">
               {user.username}
             </div>
           ))}
        </div>

        <img 
          src={MOCK_EBOOK.pages[currentPage]} 
          alt={`Page ${currentPage + 1}`} 
          className={`h-full w-full object-contain pointer-events-none opacity-80 grayscale transition-all duration-500 ${isTabHidden ? 'blur-[50px] opacity-0' : ''}`}
          draggable={false}
          onContextMenu={(e) => e.preventDefault()}
        />

        {/* Navigation Overlays */}
        <button 
          onClick={() => setCurrentPage(prev => Math.max(0, prev - 1))}
          className="absolute left-0 top-0 bottom-0 w-1/3 group cursor-w-resize z-30"
        >
          <div className="h-full w-full flex items-center justify-start pl-10 opacity-0 group-hover:opacity-100 transition-all duration-700">
            <div className="w-14 h-14 rounded-full bg-[#050b14]/80 backdrop-blur-md border border-white/10 flex items-center justify-center text-slate-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 19l-7-7 7-7" />
              </svg>
            </div>
          </div>
        </button>

        <button 
          onClick={() => setCurrentPage(prev => Math.min(MOCK_EBOOK.pages.length - 1, prev + 1))}
          className="absolute right-0 top-0 bottom-0 w-1/3 group cursor-e-resize z-30"
        >
          <div className="h-full w-full flex items-center justify-end pr-10 opacity-0 group-hover:opacity-100 transition-all duration-700">
            <div className="w-14 h-14 rounded-full bg-[#050b14]/80 backdrop-blur-md border border-white/10 flex items-center justify-center text-slate-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </button>
      </div>

      {/* Control Bar */}
      <div className="mt-16 w-full max-w-lg flex justify-between items-center text-[9px] tracking-[0.5em] uppercase text-slate-500 font-bold relative z-10">
        <button onClick={() => setCurrentPage(0)} className="hover:text-slate-200 transition-colors">Start</button>
        <div className="flex gap-12">
          <button 
            disabled={currentPage === 0}
            onClick={() => setCurrentPage(p => p - 1)} 
            className="disabled:opacity-10 hover:text-slate-200 transition-colors"
          >
            Previous
          </button>
          <button 
            disabled={currentPage === MOCK_EBOOK.pages.length - 1}
            onClick={() => setCurrentPage(p => p + 1)} 
            className="disabled:opacity-10 hover:text-slate-200 transition-colors"
          >
            Next
          </button>
        </div>
        <button className="hover:text-slate-200 transition-colors">Expand</button>
      </div>

      <div className="mt-20 text-center max-w-2xl relative z-10">
          <p className="text-xs text-slate-600 italic font-light serif leading-relaxed">
            "Like the moon's phase, this art is ephemeral. Capture is forbidden. Observation is the only path."
          </p>
      </div>
    </div>
  );
};

export default EbookViewer;
