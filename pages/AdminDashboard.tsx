
import React from 'react';

const AdminDashboard: React.FC = () => {
  return (
    <div className="pt-24 pb-20 px-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-16">
        <div>
          <h1 className="text-4xl serif italic">Gallery Management</h1>
          <p className="text-xs tracking-widest text-neutral-500 uppercase mt-2">Creator Hub Overview</p>
        </div>
        <button className="bg-white text-black text-[10px] tracking-widest uppercase px-8 py-4 hover:bg-neutral-200">
          Upload New Piece
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
        {[
          { label: 'Total Members', value: '1,248' },
          { label: 'Active Revenue', value: '$12,450' },
          { label: 'Gallery Views', value: '45.2k' },
          { label: 'Unlocks', value: '382' }
        ].map((stat, i) => (
          <div key={i} className="p-8 border border-white/5 bg-[#0f0f0f]">
            <p className="text-[10px] tracking-widest text-neutral-500 uppercase mb-4">{stat.label}</p>
            <p className="text-3xl serif italic">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Content Management */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <h2 className="text-xl serif italic mb-8 border-b border-white/5 pb-4">Recent Submissions</h2>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="p-6 bg-[#0f0f0f] border border-white/5 flex justify-between items-center">
                <div className="flex gap-6 items-center">
                  <div className="w-16 h-16 bg-neutral-800 rounded-sm overflow-hidden">
                    <img src={`https://picsum.photos/id/${i + 50}/100/100?grayscale`} alt="Admin Thumbnail" className="opacity-50" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Visual Essay {i}</p>
                    <p className="text-[10px] text-neutral-500 uppercase tracking-widest">Subscriber Only • Oct {20 - i}, 2024</p>
                  </div>
                </div>
                <div className="flex gap-4">
                   <button className="text-[10px] text-neutral-400 hover:text-white uppercase tracking-widest">Edit</button>
                   <button className="text-[10px] text-red-900 hover:text-red-500 uppercase tracking-widest">Remove</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl serif italic mb-8 border-b border-white/5 pb-4">Activity Log</h2>
          <div className="space-y-6">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="flex gap-4 items-start">
                <div className="w-2 h-2 mt-1 rounded-full bg-neutral-700"></div>
                <div>
                  <p className="text-xs text-neutral-300">User <span className="text-white italic">ArtLover_99</span> unlocked "Midnight Session"</p>
                  <p className="text-[9px] text-neutral-600 uppercase mt-1 tracking-tighter">2 minutes ago</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
