
import React from 'react';
import { Link } from 'react-router-dom';
import { User } from '../types';

const EbooksPage: React.FC<{ user: User | null }> = ({ user }) => {
  return (
    <div className="pt-48 pb-32 px-12 max-w-screen-2xl mx-auto blur-on-inactive">
      <header className="mb-40 max-w-3xl">
        <span className="text-[9px] tracking-widest-plus uppercase text-slate-600 block mb-6">Publications</span>
        <h2 className="text-7xl md:text-9xl serif italic text-slate-100 leading-none mb-12">Digital <br/> Anthologies</h2>
        <p className="text-slate-500 fine-serif text-xl italic leading-relaxed max-w-lg">
          Extended visual essays curated into limited digital volumes. A permanent record of the moon's phases across the form.
        </p>
      </header>

      <div className="space-y-60">
        {[
          {
            id: '1',
            volume: 'Vol. 01',
            title: 'Moonrise in Motion',
            img: 'https://images.unsplash.com/photo-1534067783941-51c9c23ecefd?auto=format&fit=crop&q=80&w=1200&grayscale=true',
            desc: 'A foundational study mapping the intersection of organic silhouettes and celestial light. 200 pages of meditative stills.',
            align: 'left'
          },
          {
            id: '2',
            volume: 'Vol. 02',
            title: 'Anatomy of Water',
            img: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&q=80&w=1200&grayscale=true',
            desc: 'The dialogue between saltwater and skin. An exploration of reflection, distortion, and raw texture.',
            align: 'right'
          }
        ].map((book) => (
          <div key={book.id} className={`flex flex-col md:flex-row gap-20 items-center ${book.align === 'right' ? 'md:flex-row-reverse' : ''}`}>
            <Link to={`/ebook/${book.id}`} className="flex-1 group relative block aspect-[3/4] overflow-hidden bg-black/40 border border-white/5 shadow-[0_0_100px_rgba(0,0,0,0.5)]">
               <img src={book.img} alt={book.title} className="w-full h-full object-cover grayscale opacity-40 group-hover:opacity-100 group-hover:scale-105 transition-all duration-[3s]" />
               <div className="absolute inset-0 p-16 flex flex-col justify-end bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000">
                  <span className="text-[10px] tracking-widest-plus uppercase text-white/60 mb-4">{book.volume}</span>
                  <h3 className="text-5xl serif italic text-white">{book.title}</h3>
               </div>
            </Link>
            <div className="flex-1 max-w-md">
               <span className="text-[9px] tracking-widest-plus uppercase text-slate-600 block mb-10">{book.volume} — ARCHIVE</span>
               <h3 className="text-5xl serif italic text-slate-100 mb-10">{book.title}</h3>
               <p className="text-slate-400 fine-serif text-xl italic mb-12 leading-relaxed">
                 {book.desc}
               </p>
               <Link to={`/ebook/${book.id}`} className="group relative inline-flex items-center gap-6 text-[10px] tracking-widest uppercase text-slate-200">
                  <span className="pb-1 border-b border-white/20 group-hover:border-white/60 transition-colors">Enter Volume</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform group-hover:translate-x-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
               </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EbooksPage;
