
interface TimerDisplayProps {
  minutes: number;
  seconds: number; 
}

export default function TimerDisplay({ minutes, seconds }: TimerDisplayProps) {
    return (
          <div className="relative z-10 flex flex-col items-center mb-12">
            <div className="flex items-baseline gap-2 md:gap-4 font-mono leading-none tracking-tighter select-none">
              {/* Minutes */}
              {/* TODO: Implement timer logic */}
              <div className="relative group">
                <span className="text-[120px] md:text-[180px] lg:text-[220px] font-bold text-white timer-glow transition-all duration-300 group-hover:text-primary">
                  {minutes.toString().padStart(2, '0')}
                </span>
                <span className="absolute -bottom-4 md:-bottom-8 left-0 right-0 text-center text-sm font-sans font-normal text-gray-500 tracking-widest uppercase">Minutes</span>
              </div>
              <span className="text-[80px] md:text-[120px] lg:text-[150px] font-light text-gray-600 animate-pulse pb-10 md:pb-20">:</span>
              {/* Seconds */}
              <div className="relative group">
                <span className="text-[120px] md:text-[180px] lg:text-[220px] font-bold text-white timer-glow transition-all duration-300 group-hover:text-primary">
                  {seconds.toString().padStart(2, '0')}
                </span>
                <span className="absolute -bottom-4 md:-bottom-8 left-0 right-0 text-center text-sm font-sans font-normal text-gray-500 tracking-widest uppercase">Seconds</span>
              </div>
            </div>
          </div>
    );
}