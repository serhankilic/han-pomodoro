import Image from "next/image";

export default function Home() {
  return (
    // Applied body classes from HTML to this main wrapper
    <div className="bg-[#121212] text-white font-display overflow-hidden h-screen w-full flex flex-col">
      {/* Top Navigation (Simplified for minimal look) */}
      <header className="flex items-center justify-between px-8 py-5 border-b border-white/10 relative z-20 bg-[#121212]">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-primary text-3xl">timer</span>
          <h1 className="text-xl font-bold tracking-tight text-white">
            SERODORO
          </h1>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/5">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            <span className="text-xs font-medium text-gray-300 uppercase tracking-widest">System Online</span>
          </div>
          {/* TODO: Connect user profile data */}
          <div 
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border-2 border-primary/20" 
            data-alt="User profile avatar showing a stylized cyberpunk character" 
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAerU1GIf1LD4yYVOTRVd19R9LG-TCUFZr0ADElgMB7wuFZsqVc043ZkYN66ZrYaqfp6cWbeGIuKwSX2qoSQn0Y0UGchu6ITdDAkXHTmjiy7SVZ7dNgwdg6auDaT0lyY8ZnhdZyO4KAO5z0UYxUEIlS68_RYfccr4BbF3KqHfqbfFRuvc0BptFZeCJEo56a0eMghJ3mO3co__sPJg4b0ziHVYBXTzGynwFauhcrDWAvVbb935BvP7nRLUn4ySy89zsTJGYubZpEnGA")' }}
          ></div>
        </div>
      </header>
      
      {/* Main Content Area */}
      <main className="flex-1 flex flex-col lg:flex-row relative z-10 overflow-hidden">
        {/* Left Pane: Timer (70% width on large screens) */}
        <section className="relative flex-1 flex flex-col items-center justify-center p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-white/10 group">
          {/* Background Grid Texture */}
          <div className="absolute inset-0 bg-grid-pattern opacity-[0.07] tech-grid pointer-events-none"></div>
          {/* Focus Status */}
          <div className="absolute top-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
            <div className="text-xs font-mono text-primary/70 tracking-[0.2em] uppercase">Current Session</div>
            <div className="h-px w-12 bg-primary/30"></div>
          </div>
          {/* Timer Display */}
          <div className="relative z-10 flex flex-col items-center mb-12">
            <div className="flex items-baseline gap-2 md:gap-4 font-mono leading-none tracking-tighter select-none">
              {/* Minutes */}
              {/* TODO: Implement timer logic */}
              <div className="relative group">
                <span className="text-[120px] md:text-[180px] lg:text-[220px] font-bold text-white timer-glow transition-all duration-300 group-hover:text-primary">25</span>
                <span className="absolute -bottom-4 md:-bottom-8 left-0 right-0 text-center text-sm font-sans font-normal text-gray-500 tracking-widest uppercase">Minutes</span>
              </div>
              <span className="text-[80px] md:text-[120px] lg:text-[150px] font-light text-gray-600 animate-pulse pb-10 md:pb-20">:</span>
              {/* Seconds */}
              <div className="relative group">
                <span className="text-[120px] md:text-[180px] lg:text-[220px] font-bold text-white timer-glow transition-all duration-300 group-hover:text-primary">00</span>
                <span className="absolute -bottom-4 md:-bottom-8 left-0 right-0 text-center text-sm font-sans font-normal text-gray-500 tracking-widest uppercase">Seconds</span>
              </div>
            </div>
          </div>
          {/* Controls */}
          <div className="relative z-10 flex gap-6 items-center">
            {/* TODO: Add onClick handlers for buttons */}
            <button className="group flex items-center justify-center size-16 md:size-20 rounded-full bg-dark-panel border border-white/10 hover:border-primary hover:bg-primary/10 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50">
              <span className="material-symbols-outlined text-white group-hover:text-primary text-3xl">replay</span>
            </button>
            <button className="group relative flex items-center justify-center h-20 px-12 md:px-16 rounded-full bg-primary text-black font-bold text-xl uppercase tracking-widest shadow-[0_0_30px_rgba(249,245,6,0.3)] hover:shadow-[0_0_50px_rgba(249,245,6,0.5)] hover:scale-105 transition-all duration-300 overflow-hidden">
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 skew-y-12 origin-bottom"></div>
              <span className="relative z-10 flex items-center gap-2">
                <span className="material-symbols-outlined filled text-2xl">play_arrow</span>
                Start
              </span>
            </button>
            <button className="group flex items-center justify-center size-16 md:size-20 rounded-full bg-dark-panel border border-white/10 hover:border-primary hover:bg-primary/10 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50">
              <span className="material-symbols-outlined text-white group-hover:text-primary text-3xl">pause</span>
            </button>
          </div>
          {/* Decorative Tech Elements */}
          <div className="absolute bottom-10 left-10 hidden lg:block">
            <div className="flex flex-col gap-1">
              <div className="w-2 h-2 bg-gray-700 rounded-full"></div>
              <div className="w-2 h-2 bg-gray-700 rounded-full"></div>
              <div className="w-2 h-2 bg-primary rounded-full shadow-[0_0_10px_#f9f506]"></div>
            </div>
          </div>
          <div className="absolute bottom-10 right-10 hidden lg:block font-mono text-xs text-gray-600">
            MODE: FOCUS<br/>
            SYNC: ACTIVE
          </div>
        </section>
        
        {/* Right Pane: Recent Activity (30% width on large screens) */}
        <aside className="w-full lg:w-[400px] flex flex-col bg-[#0f0f0f] border-l border-white/5 shadow-2xl z-20">
          <div className="p-6 md:p-8 border-b border-white/5 flex items-center justify-between">
            <h2 className="text-xl font-bold tracking-tight text-white">Recent Activity</h2>
            <div className="flex items-center justify-center size-8 rounded-full bg-white/5 border border-white/10">
              <span className="material-symbols-outlined text-gray-400 text-sm">history</span>
            </div>
          </div>
          {/* Activity List */}
          {/* TODO: Map over activity data dynamically */}
          <div className="flex-1 overflow-y-auto custom-scroll p-6 md:p-8 space-y-6">
            {/* Timeline Connector Line */}
            <div className="absolute left-13 top-28 bottom-10 w-px bg-linear-to-b from-primary/30 to-transparent opacity-20 hidden md:block pointer-events-none"></div>
            {/* Item 1 */}
            <div className="relative group">
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="size-3 rounded-full bg-primary shadow-[0_0_10px_rgba(249,245,6,0.6)] z-10 mt-2"></div>
                  <div className="w-px bg-white/10 h-full mt-1 lg:hidden"></div> {/* Mobile connector */}
                </div>
                <div className="flex-1">
                  <div className="glass-panel p-4 rounded-2xl group-hover:border-primary/30 transition-colors duration-300">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-white text-base">Deep Work</h3>
                      <span className="text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded">COMPLETED</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400 mb-3">
                      <span className="material-symbols-outlined text-sm">schedule</span>
                      <span className="text-sm">25 Minutes</span>
                    </div>
                    <div className="border-t border-white/5 pt-3 mt-1">
                      <p className="text-xs font-mono text-gray-500 uppercase tracking-wide flex items-center gap-1">
                        <span className="material-symbols-outlined text-[10px]">play_circle</span>
                        Started at 10:30 AM
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Item 2 */}
            <div className="relative group opacity-80 hover:opacity-100 transition-opacity">
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="size-3 rounded-full bg-gray-600 border border-gray-500 z-10 mt-2 group-hover:bg-primary/50 group-hover:border-primary transition-colors"></div>
                  <div className="w-px bg-white/10 h-full mt-1 lg:hidden"></div>
                </div>
                <div className="flex-1">
                  <div className="bg-background-dark border border-white/5 p-4 rounded-2xl group-hover:border-white/20 transition-colors duration-300">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-gray-200 text-base">Email Processing</h3>
                      <span className="text-xs font-mono text-gray-400 bg-white/5 px-2 py-1 rounded">INTERRUPTED</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-500 mb-3">
                      <span className="material-symbols-outlined text-sm">schedule</span>
                      <span className="text-sm">12 Minutes</span>
                    </div>
                    <div className="border-t border-white/5 pt-3 mt-1">
                      <p className="text-xs font-mono text-gray-600 uppercase tracking-wide flex items-center gap-1">
                        <span className="material-symbols-outlined text-[10px]">play_circle</span>
                        Started at 09:45 AM
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Item 3 */}
            <div className="relative group opacity-60 hover:opacity-100 transition-opacity">
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="size-3 rounded-full bg-gray-700 z-10 mt-2"></div>
                </div>
                <div className="flex-1">
                  <div className="bg-background-dark border border-white/5 p-4 rounded-2xl group-hover:border-white/20 transition-colors duration-300">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-gray-300 text-base">Project Planning</h3>
                      <span className="text-xs font-mono text-primary/70 bg-primary/5 px-2 py-1 rounded">COMPLETED</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-500 mb-3">
                      <span className="material-symbols-outlined text-sm">schedule</span>
                      <span className="text-sm">25 Minutes</span>
                    </div>
                    <div className="border-t border-white/5 pt-3 mt-1">
                      <p className="text-xs font-mono text-gray-600 uppercase tracking-wide flex items-center gap-1">
                        <span className="material-symbols-outlined text-[10px]">play_circle</span>
                        Started at 09:15 AM
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Bottom Stats (Mini Dashboard) */}
          <div className="p-6 border-t border-white/5 bg-[#141414]">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 rounded-xl p-3 flex flex-col gap-1">
                <span className="text-[10px] uppercase tracking-widest text-gray-500">Total Focus</span>
                <span className="text-xl font-bold text-white">4.2 <span className="text-sm text-gray-400 font-normal">hrs</span></span>
              </div>
              <div className="bg-white/5 rounded-xl p-3 flex flex-col gap-1">
                <span className="text-[10px] uppercase tracking-widest text-gray-500">Streak</span>
                <span className="text-xl font-bold text-primary">5 <span className="text-sm text-gray-400 font-normal">days</span></span>
              </div>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
