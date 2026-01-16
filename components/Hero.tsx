
import React, { useEffect, useState } from 'react';

export const Hero: React.FC = () => {
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScroll(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const stretchFactor = 1 + (scroll * 0.002);

  return (
    <section className="relative min-h-screen flex items-center justify-center p-12 overflow-hidden">
        {/* Side Metadata HUD */}
        <div className="absolute left-12 h-full flex flex-col justify-center gap-24 font-mono text-[9px] uppercase tracking-[0.4em] opacity-30 pointer-events-none">
            <div className="text-vertical">COORDINATE_SYSTEM_7.0</div>
            <div className="w-[1px] h-32 bg-topo-obsidian"></div>
            <div className="text-vertical">AESTHETIC_PRECISION</div>
        </div>

        {/* Main Fluid Letters */}
        <div className="relative flex flex-col items-center">
            <div className="flex gap-4 md:gap-8 items-center">
                <span className="font-serif italic text-[20vw] leading-none text-topo-cobalt opacity-10 absolute -top-[20%] -left-[10%] pointer-events-none">01</span>
                <h1 
                    className="font-sans font-black text-[25vw] leading-[0.8] tracking-tighter uppercase text-topo-obsidian transition-all duration-100 ease-out"
                    style={{ 
                        transform: `scaleY(${stretchFactor}) translateY(${scroll * -0.1}px)`,
                        fontVariationSettings: `"wght" ${Math.min(900, 400 + scroll * 0.5)}`
                    }}
                >
                    AARON
                </h1>
            </div>
            
            <div className="mt-24 max-w-lg text-center">
                <p className="font-serif italic text-3xl md:text-5xl text-topo-obsidian/80 mb-8">
                    Architecting the fluid bridge between logic and aesthetics.
                </p>
                <div className="flex justify-center gap-12 items-center">
                    <div className="h-[1px] w-12 bg-topo-cobalt"></div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-topo-cobalt">V.07 LIQUID_TOPOGRAPHY</span>
                    <div className="h-[1px] w-12 bg-topo-cobalt"></div>
                </div>
            </div>
        </div>

        {/* Floating Detail */}
        <div 
            className="absolute bottom-12 right-12 w-32 h-32 border border-topo-obsidian/10 rounded-full flex items-center justify-center animate-slow-orbit"
            style={{ transform: `translateY(${scroll * 0.2}px)` }}
        >
            <div className="w-1 h-1 bg-topo-cobalt rounded-full"></div>
            <span className="absolute font-mono text-[7px] uppercase tracking-widest text-topo-obsidian/40">SCROLL_FOR_DEPTH</span>
        </div>
    </section>
  );
};
