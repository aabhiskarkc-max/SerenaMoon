
import React, { useState, useEffect, useRef } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import FeedPage from './pages/FeedPage';
import EbooksPage from './pages/EbooksPage';
import EbookViewer from './pages/EbookViewer';
import AdminDashboard from './pages/AdminDashboard';
import AuthPage from './pages/AuthPage';
import { User } from './types';

const RippleLink: React.FC<{ to?: string; onClick?: () => void; className?: string; children: React.ReactNode }> = ({ to, onClick, className, children }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const createRipple = (e: React.MouseEvent) => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;

    container.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
    }, 1200);
  };

  const content = (
    <div 
      ref={containerRef} 
      className={`nav-ripple-container ${className}`} 
      onMouseEnter={createRipple}
    >
      <span className="relative z-10">{children}</span>
    </div>
  );

  if (to) {
    return <Link to={to} onClick={onClick}>{content}</Link>;
  }
  return <button onClick={onClick}>{content}</button>;
};

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isWindowFocused, setIsWindowFocused] = useState(true);
  const [showAgeGate, setShowAgeGate] = useState(true);

  useEffect(() => {
    const ageVerified = localStorage.getItem('serena-age-verified');
    if (ageVerified === 'true') {
      setShowAgeGate(false);
    }

    const handleFocus = () => setIsWindowFocused(true);
    const handleBlur = () => setIsWindowFocused(false);
    
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      return false;
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        (e.ctrlKey || e.metaKey) && 
        (e.key === 's' || e.key === 'u' || e.key === 'p' || e.key === 'i' || e.key === 'j')
      ) {
        e.preventDefault();
      }
    };

    window.addEventListener('focus', handleFocus);
    window.addEventListener('blur', handleBlur);
    window.addEventListener('contextmenu', handleContextMenu);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('focus', handleFocus);
      window.removeEventListener('blur', handleBlur);
      window.removeEventListener('contextmenu', handleContextMenu);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const verifyAge = () => {
    localStorage.setItem('serena-age-verified', 'true');
    setShowAgeGate(false);
  };

  return (
    <div className={`min-h-screen flex flex-col relative z-10 ${!isWindowFocused ? 'window-blurred' : ''}`}>
      {showAgeGate && (
        <div className="fixed inset-0 z-[200] bg-[#050b14] flex items-center justify-center p-6 text-center">
          <div className="absolute inset-0 opacity-20 pointer-events-none">
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-slate-400 rounded-full blur-[120px]"></div>
          </div>
          <div className="max-w-md w-full border border-white/5 bg-[#050b14]/80 backdrop-blur-3xl p-12 shadow-[0_0_100px_rgba(0,0,0,0.5)] relative">
            <div className="w-12 h-12 rounded-full border border-white/20 mx-auto mb-8 flex items-center justify-center">
               <div className="w-6 h-6 rounded-full bg-slate-200/20 blur-[2px]"></div>
            </div>
            <h2 className="text-4xl serif italic mb-6 tracking-wide text-slate-100">Serena Moon</h2>
            <p className="text-slate-400 text-sm mb-10 leading-relaxed font-light">
              Enter a private world of celestial form and ocean-deep emotion. 
              By entering, you confirm you are 18+ and respect the sanctity of this art.
            </p>
            <div className="flex flex-col gap-4">
              <button 
                onClick={verifyAge}
                className="bg-slate-200 text-[#050b14] py-4 uppercase text-[10px] tracking-[0.4em] font-bold hover:bg-white transition-all moon-glow"
              >
                Enter the Tide
              </button>
              <button 
                onClick={() => window.location.href = 'https://google.com'}
                className="text-neutral-500 py-4 uppercase text-[10px] tracking-[0.3em] hover:text-slate-300 transition-colors"
              >
                Return to Shore
              </button>
            </div>
          </div>
        </div>
      )}

      <Router>
        <Navigation user={user} setUser={setUser} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<LandingPage user={user} setUser={setUser} />} />
            <Route path="/auth" element={<AuthPage setUser={setUser} />} />
            <Route path="/feed" element={<FeedPage user={user} setUser={setUser} />} />
            <Route path="/ebooks" element={<EbooksPage user={user} />} />
            <Route path="/ebook/:id" element={<EbookViewer user={user} />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </main>
        <ProtectionDisclaimer />
        <Footer />
      </Router>

      {user && (
        <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden flex flex-wrap gap-24 p-12 select-none opacity-[0.02] mix-blend-screen">
          {Array.from({ length: 24 }).map((_, i) => (
            <div key={i} className="text-lg rotate-[-30deg] font-light tracking-[0.5em]">SERENA MOON • {user.username}</div>
          ))}
        </div>
      )}
    </div>
  );
};

const ProtectionDisclaimer: React.FC = () => {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  return (
    <div className="fixed bottom-8 left-8 z-[150] max-w-sm w-full bg-[#0a192f]/60 backdrop-blur-2xl border border-white/5 p-6 shadow-2xl animate-in slide-in-from-bottom-8 duration-700">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-[9px] tracking-[0.3em] uppercase font-bold text-slate-300">Sanctity of Form</h3>
        <button onClick={() => setVisible(false)} className="text-slate-600 hover:text-white transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      <p className="text-[11px] text-slate-400 leading-relaxed font-light italic">
        Like the moon's reflection on the water, this art is meant to be observed, not possessed. 
        Screen capture triggers immediate account review.
      </p>
    </div>
  );
};

const Navigation: React.FC<{ user: User | null; setUser: (u: User | null) => void }> = ({ user, setUser }) => {
  const location = useLocation();
  const isLanding = location.pathname === '/';

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-700 ${isLanding ? 'bg-transparent' : 'bg-[#050b14]/60 backdrop-blur-xl border-b border-white/5'}`}>
      <div className="moon-track">
        <div className="lunar-orb"></div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-6 flex justify-between items-center relative z-10">
        <Link to="/" className="flex items-center gap-4 group logo-ripple">
          <span className="text-2xl font-bold tracking-[0.2em] serif italic uppercase text-slate-100 group-hover:text-white transition-colors ripple-text">
            Serena Moon
          </span>
        </Link>
        <div className="flex gap-10 text-[10px] uppercase tracking-[0.4em] font-light text-slate-400 items-center">
          <RippleLink to="/feed" className={`hover:text-slate-100 transition-colors py-2 px-4 ${location.pathname === '/feed' ? 'text-slate-100 border-b border-white/20' : ''}`}>Feed</RippleLink>
          <RippleLink to="/ebooks" className={`hover:text-slate-100 transition-colors py-2 px-4 ${location.pathname === '/ebooks' ? 'text-slate-100 border-b border-white/20' : ''}`}>Ebooks</RippleLink>
          {user ? (
            <RippleLink onClick={() => setUser(null)} className="hover:text-white transition-colors border-l border-white/10 pl-10 py-2 italic">Disconnect</RippleLink>
          ) : (
            <RippleLink to="/auth" className={`hover:text-slate-100 transition-colors border-l border-white/10 pl-10 py-2 ${location.pathname === '/auth' ? 'text-slate-100' : ''}`}>Access</RippleLink>
          )}
        </div>
      </div>
    </nav>
  );
};

const Footer: React.FC = () => (
  <footer className="py-20 px-8 border-t border-white/5 bg-[#050b14] relative overflow-hidden">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-slate-500/20 to-transparent"></div>
    <div className="max-w-7xl mx-auto text-center relative z-10">
      <p className="text-5xl serif mb-8 italic tracking-wider text-slate-100">Serena Moon</p>
      <div className="w-12 h-px bg-slate-700 mx-auto mb-8"></div>
      <p className="text-[10px] text-slate-500 tracking-[0.3em] uppercase max-w-lg mx-auto leading-relaxed">
        The tide rises and falls, but the image remains. All works are digitally signed and monitored.
      </p>
      <div className="mt-12 flex justify-center gap-10 text-slate-400 text-[10px] tracking-[0.4em] uppercase font-light">
        <a href="#" className="hover:text-white transition-colors">Archive</a>
        <a href="#" className="hover:text-white transition-colors">Legal</a>
        <a href="#" className="hover:text-white transition-colors">Connect</a>
      </div>
    </div>
  </footer>
);

export default App;
