export default function ActivityList() {
    return (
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
              <div className="bg-white/5 rounded-xl p-3 flex flex-col gap-1 pl-6">
                <span className="text-[10px] uppercase tracking-widest text-gray-500">Total Focus</span>
                <span className="text-xl font-bold text-white">4.2 <span className="text-sm text-gray-400 font-normal">hrs</span></span>
              </div>
              <div className="bg-white/5 rounded-xl p-3 flex flex-col gap-1 pl-6">
                <span className="text-[10px] uppercase tracking-widest text-gray-500">Streak</span>
                <span className="text-xl font-bold text-primary">5 <span className="text-sm text-gray-400 font-normal">days</span></span>
              </div>
            </div>
          </div>
        </aside>
    );
};