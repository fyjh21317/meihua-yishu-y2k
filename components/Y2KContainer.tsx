import React from "react";

export default function Y2KContainer({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen w-full flex flex-col items-center p-4 md:p-8 z-10 relative">
      <header className="w-full max-w-4xl mb-8 flex flex-col md:flex-row justify-between items-center border-b-2 border-[#39ff14] pb-4">
        <h1 className="text-4xl md:text-6xl font-bold tracking-widest text-neon-green glitch-effect">
          MEIHUA_Y2K
        </h1>
        <div className="text-right mt-2 md:mt-0">
          <p className="text-[#ff00ff] animate-pulse">SYSTEM_ONLINE</p>
          <p className="text-xs text-[#00ffff]">v1.0.0-beta</p>
        </div>
      </header>

      <main className="w-full max-w-4xl flex-grow flex flex-col gap-8">
        {children}
      </main>

      <footer className="w-full max-w-4xl mt-12 border-t border-[#003300] pt-4 text-center text-xs text-gray-500">
        <p>&copy; 2000-2026 CYBER_DIVINATION_CORP. ALL RIGHTS RESERVED.</p>
        <p className="mt-1">WARNING: PREDICTIVE ALGORITHMS MAY CAUSE TEMPORAL DISPLACEMENT.</p>
      </footer>
    </div>
  );
}
