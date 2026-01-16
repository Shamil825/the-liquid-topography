
import React, { useEffect, useState } from 'react';

export const Background: React.FC = () => {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setMouse({ 
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2
      });
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div className="fixed inset-0 -z-50 pointer-events-none overflow-hidden bg-topo-clay">
        {/* Layer 1: Soft Ambient Shadows */}
        <div 
            className="absolute top-0 left-0 w-full h-full opacity-30"
            style={{ 
                background: `radial-gradient(circle at ${50 + mouse.x * 5}% ${50 + mouse.y * 5}%, rgba(46, 91, 255, 0.05), transparent 70%)`
            }}
        ></div>

        {/* Layer 2: Deep Blur Bento Panes */}
        <div 
            className="absolute top-[10%] left-[5%] w-64 h-96 bento-glass rounded-[40px] opacity-20 blur-xl"
            style={{ transform: `translate(${mouse.x * -20}px, ${mouse.y * -20}px) rotate(${mouse.x * 2}deg)` }}
        ></div>
        
        <div 
            className="absolute bottom-[20%] right-[10%] w-80 h-80 bento-glass rounded-full opacity-20 blur-2xl"
            style={{ transform: `translate(${mouse.x * 30}px, ${mouse.y * 30}px)` }}
        ></div>

        {/* Layer 3: Mid-Depth Sharp Panes */}
        <div 
            className="absolute top-[40%] right-[5%] w-48 h-48 bento-glass rounded-3xl opacity-40 border-white/50"
            style={{ transform: `translate(${mouse.x * 10}px, ${mouse.y * 10}px)` }}
        ></div>

        {/* Noise overlay for tactile clay texture */}
        <div className="absolute inset-0 opacity-[0.4] mix-blend-soft-light pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
    </div>
  );
};
