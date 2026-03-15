
import React, { useState } from 'react';
import { Post, AccessLevel, User } from '../types';

const MOCK_POSTS: (Post & { gallery?: string[] })[] = [
  {
    id: 'p1',
    title: 'The Unfolding',
    type: 'image',
    thumbnailUrl: 'https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&q=80&w=800&h=1200&grayscale=true',
    description: 'A meditation on morning light.',
    access: AccessLevel.FREE,
    date: 'Oct 24, 2024'
  },
  {
    id: 'p2',
    title: 'Blue Hour II',
    type: 'video',
    thumbnailUrl: 'https://images.unsplash.com/photo-1502481851512-e9e2529adbf9?auto=format&fit=crop&q=80&w=800&h=600&grayscale=true',
    description: 'Cinematic flow through stillness.',
    access: AccessLevel.PAID,
    price: 15,
    date: 'Oct 22, 2024'
  },
  {
    id: 'p3',
    title: 'Anatomy of Salt',
    type: 'image',
    gallery: ['#'],
    thumbnailUrl: 'https://images.unsplash.com/photo-1518005020251-5fb28d0527c1?auto=format&fit=crop&q=80&w=800&h=1200&grayscale=true',
    description: 'Textures of skin and shore.',
    access: AccessLevel.PAID,
    price: 25,
    date: 'Oct 20, 2024'
  },
  {
    id: 'p4',
    title: 'Eclipse VII',
    type: 'image',
    thumbnailUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800&h=1200&grayscale=true',
    description: 'Shadow work.',
    access: AccessLevel.SUBSCRIBER,
    date: 'Oct 18, 2024'
  }
];

const FeedPage: React.FC<{ user: User | null; setUser?: (u: User | null) => void }> = ({ user, setUser }) => {
  const [purchaseTarget, setPurchaseTarget] = useState<Post | null>(null);

  const handlePurchase = (post: Post) => {
    if (!user || !setUser) return;
    const updatedUser = {
      ...user,
      purchasedItems: [...user.purchasedItems, post.id]
    };
    setUser(updatedUser);
    setPurchaseTarget(null);
  };

  return (
    <div className="pt-48 pb-32 px-12 max-w-screen-2xl mx-auto blur-on-inactive">
      {purchaseTarget && (
        <div className="fixed inset-0 z-[300] bg-[#03070a]/98 backdrop-blur-3xl flex items-center justify-center p-6">
          <div className="max-w-md w-full border border-white/5 bg-[#03070a] p-12 text-center">
             <span className="text-[9px] tracking-widest uppercase text-slate-500 mb-8 block">Access Acquisition</span>
             <h3 className="text-3xl serif italic text-slate-100 mb-8">"{purchaseTarget.title}"</h3>
             <p className="text-slate-400 text-sm mb-12 leading-relaxed fine-serif italic">
               Unlock permanent access to this study. This artistic work will be added to your private collection.
             </p>
             <div className="flex flex-col gap-4">
               <button 
                onClick={() => handlePurchase(purchaseTarget)}
                className="bg-white text-black py-5 uppercase text-[10px] tracking-[0.4em] font-bold hover:bg-slate-200 transition-all"
               >
                 Purchase — ${purchaseTarget.price}
               </button>
               <button 
                onClick={() => setPurchaseTarget(null)}
                className="text-neutral-600 py-4 uppercase text-[10px] tracking-[0.3em] hover:text-slate-300 transition-colors"
               >
                 Dismiss
               </button>
             </div>
          </div>
        </div>
      )}

      <header className="mb-32 flex flex-col md:flex-row justify-between items-end gap-12 border-b border-white/5 pb-16">
        <div className="max-w-2xl">
          <h2 className="text-7xl md:text-8xl serif italic text-slate-100 leading-none">The Vault</h2>
          <p className="mt-12 text-slate-500 tracking-[0.2em] text-[10px] uppercase font-light leading-relaxed max-w-sm">
            Intimate explorations of the human form, curated exclusively for patrons.
          </p>
        </div>
        <div className="text-right">
          <span className="text-[9px] tracking-widest uppercase text-slate-700 block">Status: Online</span>
          <span className="text-[9px] tracking-widest uppercase text-slate-100 block mt-2">Patron: {user?.username || 'Guest'}</span>
        </div>
      </header>

      {/* Asymmetric Artistic Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-24">
        {MOCK_POSTS.map((post, i) => (
          <div 
            key={post.id} 
            className={`
              ${i % 4 === 0 ? 'md:col-span-8' : ''}
              ${i % 4 === 1 ? 'md:col-span-4 mt-20' : ''}
              ${i % 4 === 2 ? 'md:col-span-5 md:translate-x-12' : ''}
              ${i % 4 === 3 ? 'md:col-span-7 -mt-12' : ''}
            `}
          >
            <PostCard post={post} user={user} onUnlockRequest={setPurchaseTarget} />
          </div>
        ))}
      </div>
    </div>
  );
};

const PostCard: React.FC<{ 
  post: Post & { gallery?: string[] }; 
  user: User | null;
  onUnlockRequest: (post: Post) => void;
}> = ({ post, user, onUnlockRequest }) => {
  const isLocked = !user || 
    (post.access === AccessLevel.SUBSCRIBER && !user.isSubscriber) || 
    (post.access === AccessLevel.PAID && !user.purchasedItems.includes(post.id));

  return (
    <div className="group">
      <div className="relative overflow-hidden bg-[#03070a] mb-10 border border-white/5 shadow-2xl transition-all duration-[2s]">
        <img 
          src={post.thumbnailUrl} 
          alt={post.title} 
          className={`w-full object-cover transition-all duration-[3s] ${isLocked ? 'blur-3xl scale-125 opacity-20' : 'grayscale opacity-60 group-hover:opacity-100 group-hover:scale-105 group-hover:grayscale-0'}`} 
        />
        
        {isLocked && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center bg-black/60 backdrop-blur-sm">
            <h3 className="text-3xl serif italic mb-8 text-white/90">{post.title}</h3>
            <button 
              onClick={() => onUnlockRequest(post)}
              className="px-10 py-5 border border-white/20 text-white/80 text-[10px] tracking-[0.4em] uppercase hover:bg-white hover:text-black transition-all duration-700"
            >
              {post.access === AccessLevel.PAID ? `Acquire study: $${post.price}` : 'Member View'}
            </button>
          </div>
        )}
      </div>
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-baseline">
          <h3 className="text-2xl serif italic text-slate-300 group-hover:text-white transition-colors">{post.title}</h3>
          <span className="text-[8px] tracking-[0.2em] text-slate-600 uppercase font-bold">{post.access}</span>
        </div>
        <p className="text-[10px] tracking-[0.2em] text-slate-500 uppercase italic fine-serif">{post.description}</p>
        <div className="flex gap-4 items-center">
           <div className="h-px bg-white/10 flex-grow"></div>
           <span className="text-[8px] tracking-[0.2em] text-slate-700 uppercase">{post.date}</span>
        </div>
      </div>
    </div>
  );
};

export default FeedPage;
