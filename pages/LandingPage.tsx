
import React, { useEffect, useState } from 'react';
import { User } from '../types';
import { useNavigate } from 'react-router-dom';

const LandingPage: React.FC<{ user: User | null; setUser: (u: User | null) => void }> = ({ user, setUser }) => {
  const navigate = useNavigate();
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleJoin = () => {
    if (user) {
      navigate('/feed');
    } else {
      navigate('/auth');
    }
  };

  return (
    <div className="relative bg-[#03070a] overflow-hidden">
      {/* Editorial Hero */}
      <section className="h-screen relative flex items-center justify-center p-12">
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
          <div 
            className="w-full h-full transition-transform duration-[3s] ease-out opacity-30 grayscale scale-110"
            style={{ transform: `scale(${1.1 + scrollY * 0.0002}) translateY(${scrollY * 0.1}px)` }}
          >
            {/* Cinematic Ocean Breeze Video */}
            <video 
              autoPlay 
              muted 
              loop 
              playsInline 
              className="w-full h-full object-cover grayscale brightness-50 contrast-125"
            >
              <source src="https://assets.mixkit.co/videos/preview/mixkit-waves-coming-to-the-shore-in-a-gentle-breeze-4841-large.mp4" type="video/mp4" />
              <img 
                src="https://images.unsplash.com/photo-1515161352723-74d119335f62?auto=format&fit=crop&q=80&w=1920&grayscale=true" 
                alt="Artistic landscape" 
                className="w-full h-full object-cover"
              />
            </video>
          </div>
          {/* Overlay for better text readability and atmosphere */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#03070a]/40 via-transparent to-[#03070a]"></div>
        </div>
        
        <div className="relative z-10 text-center flex flex-col items-center">
          <div className="overflow-hidden mb-6">
            <span className="text-[10px] tracking-widest-plus uppercase text-slate-400 block transform transition-transform duration-1000 translate-y-0 opacity-80">
              Private Digital Exhibition
            </span>
          </div>
          <h1 className="text-8xl md:text-[12rem] leading-none italic serif text-slate-100 mix-blend-difference mb-4">
            Moon
          </h1>
          <h1 className="text-8xl md:text-[12rem] leading-none italic serif text-slate-100 mix-blend-difference -mt-8 md:-mt-20 ml-20 md:ml-40">
            Tides
          </h1>
          
          <p className="mt-12 text-sm md:text-base font-light text-slate-300 tracking-[0.2em] uppercase max-w-xs mx-auto leading-relaxed fine-serif italic">
            Visual poetry by Serena Moon
          </p>

          <div className="mt-20 group relative overflow-hidden">
            <button 
              onClick={handleJoin}
              className="relative z-10 px-16 py-6 text-[10px] tracking-[0.5em] uppercase text-slate-100 border border-white/20 hover:border-white/60 transition-colors duration-700 backdrop-blur-sm"
            >
              Enter Private View
            </button>
            <div className="absolute inset-0 bg-white/5 translate-y-full group-hover:translate-y-0 transition-transform duration-700"></div>
          </div>
        </div>
        
        <div className="absolute bottom-12 left-12 flex flex-col gap-4 text-[9px] tracking-[0.3em] uppercase text-slate-500 font-light">
           <span>01 — THE STILLNESS</span>
           <span>02 — THE MOVEMENT</span>
           <span>03 — THE SHADOW</span>
        </div>

        {/* Dynamic Ocean Tide Animation at the very bottom of the Hero */}
        <div className="absolute bottom-0 left-0 w-full h-32 md:h-48 pointer-events-none z-20 overflow-hidden">
          <svg className="waves" xmlns="http://www.w3.org/2000/svg" viewBox="0 24 150 28" preserveAspectRatio="none" shapeRendering="auto">
            <defs>
              <path id="gentle-wave" d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z" />
            </defs>
            <g className="parallax">
              <use xlinkHref="#gentle-wave" x="48" y="0" fill="rgba(3, 7, 10, 0.7)" />
              <use xlinkHref="#gentle-wave" x="48" y="3" fill="rgba(3, 7, 10, 0.5)" />
              <use xlinkHref="#gentle-wave" x="48" y="5" fill="rgba(3, 7, 10, 0.3)" />
              <use xlinkHref="#gentle-wave" x="48" y="7" fill="rgba(3, 7, 10, 1)" />
            </g>
          </svg>
        </div>
      </section>

      {/* Narrative Section - Large Offset Text */}
      <section className="py-60 px-12 grid grid-cols-1 md:grid-cols-12 gap-12 items-center max-w-7xl mx-auto">
        <div className="md:col-span-7">
          <div className="aspect-[4/5] overflow-hidden grayscale opacity-60 reveal-frame active">
            <img 
              src="https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&q=80&w=800&grayscale=true" 
              alt="Form study" 
              className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
            />
          </div>
        </div>
        <div className="md:col-span-5 md:pl-12 flex flex-col justify-center">
          <h2 className="text-5xl md:text-7xl serif italic text-slate-100 mb-12 leading-tight">
            The Body is a <br/> Landscape.
          </h2>
          <p className="text-lg text-slate-500 font-light fine-serif italic leading-relaxed mb-8">
            "I photograph not as a record, but as a conversation between the transient self and the eternal tide."
          </p>
          <div className="w-24 h-px bg-white/20 mb-12"></div>
          <p className="text-xs tracking-[0.2em] text-slate-400 uppercase leading-loose font-light">
            Serena's work maps the intersection of organic form and moonlight. Each piece is an intimate meditation on being.
          </p>
        </div>
      </section>

      {/* Grid Study - Fine Art Style */}
      <section className="py-40 px-12 bg-black/40">
        <div className="max-w-screen-2xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-baseline mb-32 border-b border-white/5 pb-12">
             <h2 className="text-6xl serif italic text-slate-200">Current Studies</h2>
             <p className="text-[10px] tracking-widest text-slate-500 uppercase mt-4 md:mt-0">Reflecting the 86.4% Waxing Gibbous Phase</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-24">
            {[1, 2, 3].map((i) => (
              <div key={i} className="group relative flex flex-col">
                <div className="aspect-[3/4] overflow-hidden grayscale opacity-30 group-hover:opacity-70 transition-all duration-1000 border border-white/5">
                  <img 
                    src={`https://images.unsplash.com/photo-1518005020251-5fb28d0527c1?auto=format&fit=crop&q=80&w=800&grayscale=true`} 
                    alt={`Study ${i}`} 
                    className="w-full h-full object-cover grayscale transition-transform duration-1000 group-hover:scale-110"
                  />
                </div>
                <div className="mt-8 flex justify-between items-end">
                  <div>
                    <span className="text-[9px] tracking-[0.4em] text-slate-600 uppercase mb-2 block">Series {i}</span>
                    <h3 className="text-2xl serif italic text-slate-400 group-hover:text-white transition-colors">Vulnerability {i}</h3>
                  </div>
                  <span className="text-[8px] tracking-[0.2em] text-slate-600 uppercase">Archive No. {100 + i}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Premium Membership - Clean Aesthetic */}
      <section className="py-60 px-12 flex flex-col items-center justify-center text-center relative">
        <div className="max-w-2xl">
          <span className="text-[9px] tracking-widest-plus uppercase text-slate-500 mb-12 block">The Commitment</span>
          <h2 className="text-6xl md:text-8xl serif italic text-slate-100 mb-16 leading-none">Become the Patron.</h2>
          <p className="text-slate-400 fine-serif text-xl italic mb-20 leading-loose">
            Directly support the creation of art. Gain access to the full digital vault, high-resolution visual essays, and behind-the-scenes poetry.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full">
             <div className="p-12 border border-white/5 hover:border-white/10 transition-all group cursor-pointer">
                <p className="text-[9px] tracking-widest uppercase text-slate-600 mb-8 group-hover:text-slate-400">Quarterly Access</p>
                <p className="text-4xl serif italic text-slate-200 mb-4">$65</p>
                <div className="w-12 h-px bg-white/10 mx-auto my-8"></div>
                <p className="text-[10px] tracking-widest uppercase text-slate-500">Initiate Cycle</p>
             </div>
             <div className="p-12 bg-white/5 border border-white/10 hover:bg-white/10 transition-all group cursor-pointer">
                <p className="text-[9px] tracking-widest uppercase text-slate-400 mb-8">Annual Access</p>
                <p className="text-4xl serif italic text-slate-100 mb-4">$210</p>
                <div className="w-12 h-px bg-white/20 mx-auto my-8"></div>
                <p className="text-[10px] tracking-widest uppercase text-slate-300">Total Immersion</p>
             </div>
          </div>
        </div>
      </section>

      {/* Secondary Bottom Tide for the footer transition */}
      <div className="w-full h-32 md:h-48 pointer-events-none overflow-hidden bg-[#03070a]">
        <svg className="waves h-full w-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 24 150 28" preserveAspectRatio="none" shapeRendering="auto">
          <use xlinkHref="#gentle-wave" x="48" y="0" fill="rgba(5, 11, 20, 0.7)" />
          <use xlinkHref="#gentle-wave" x="48" y="3" fill="rgba(5, 11, 20, 0.5)" />
          <use xlinkHref="#gentle-wave" x="48" y="5" fill="rgba(5, 11, 20, 0.3)" />
          <use xlinkHref="#gentle-wave" x="48" y="7" fill="rgba(5, 11, 20, 1)" />
        </svg>
      </div>
    </div>
  );
};

export default LandingPage;
