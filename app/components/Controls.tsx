

interface ControlsProps {
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  isActive: boolean;
}

export default function Controls({ onStart, onPause, onReset, isActive }: ControlsProps) {
  return (
    <div className="relative z-10 flex gap-6 items-center">
      <button 
        onClick={onReset}
        className="group flex items-center justify-center size-16 md:size-20 rounded-full bg-dark-panel border border-white/10 hover:border-primary hover:bg-primary/10 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50"
      >
        <span className="material-symbols-outlined text-white group-hover:text-primary text-3xl">replay</span>
      </button>

      {!isActive ? (
        <button 
          onClick={onStart}
          className="group relative flex items-center justify-center h-20 px-12 md:px-16 rounded-full bg-primary text-black font-bold text-xl uppercase tracking-widest shadow-[0_0_30px_rgba(249,245,6,0.3)] hover:shadow-[0_0_50px_rgba(249,245,6,0.5)] hover:scale-105 transition-all duration-300 overflow-hidden"
        >
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 skew-y-12 origin-bottom"></div>
          <span className="relative z-10 flex items-center gap-2">
            <span className="material-symbols-outlined filled text-2xl">play_arrow</span>
            Start
          </span>
        </button>
      ) : (
        <button 
          onClick={onPause}
          className="group relative flex items-center justify-center h-20 px-12 md:px-16 rounded-full bg-primary text-black font-bold text-xl uppercase tracking-widest shadow-[0_0_30px_rgba(249,245,6,0.3)] hover:shadow-[0_0_50px_rgba(249,245,6,0.5)] hover:scale-105 transition-all duration-300 overflow-hidden"
        >
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 skew-y-12 origin-bottom"></div>
          <span className="relative z-10 flex items-center gap-2">
            <span className="material-symbols-outlined filled text-2xl">pause</span>
            Pause
          </span>
        </button>
      )}


    </div>
  );
}