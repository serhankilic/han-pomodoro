"use client";

import Image from "next/image";
import Header from "./components/Header";
import TimerDisplay from "./components/TimerDisplay";
import Controls from "./components/Controls";
import { useTimer } from "./hooks/useTimer";
import ActivityList from "./components/ActivityList";

export default function Home() {
  const { minutes, seconds, isActive, start, pause, reset } = useTimer(25);

  return (
    // Applied body classes from HTML to this main wrapper
    <div className="bg-[#121212] text-white font-display overflow-hidden h-screen w-full flex flex-col">
      {/* Top Navigation (Simplified for minimal look) */}
      <Header />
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
          <TimerDisplay minutes={minutes} seconds={seconds} />

          {/* Controls */}
          <Controls 
            isActive={isActive}
            onStart={start} 
            onPause={pause} 
            onReset={reset} 
          />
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

        {/* Right Pane: Activity List */}
        <ActivityList />
      </main>
    </div>
  );
}
