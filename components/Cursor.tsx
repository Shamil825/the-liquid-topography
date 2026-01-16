
import React, { useEffect, useState } from 'react';

export const Cursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      
      const target = e.target as HTMLElement;
      setIsHovering(
          target.tagName === 'A' || 
          target.tagName === 'BUTTON' || 
          target.closest('a') !== null || 
          target.closest('button') !== null ||
          target.classList.contains('cursor-pointer')
      );
    };

    const handleScroll = () => {
        const winHeight = window.innerHeight;
        const docHeight = document.documentElement.scrollHeight - winHeight;
        setScroll(Math.round((window.scrollY / docHeight) * 100));
    };

    const interval = setInterval(() => {
        setRotation(prev => (prev + 1) % 360);
    }, 30);

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('scroll', handleScroll);
    return () => {
        window.removeEventListener('mousemove', handleMove);
        window.removeEventListener('scroll', handleScroll);
        clearInterval(interval);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[99999]">
        {/* Main Orbital System */}
        <div 
            className={`fixed top-0 left-0 transition-all duration-300 ease-out flex items-center justify-center`}
            style={{ 
                transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
            }}
        >
            {/* Center Core */}
            <div className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${isHovering ? 'bg-topo-cobalt scale-0' : 'bg-topo-obsidian'}`}></div>
            
            {/* Satellite Ring */}
            <div 
                className={`absolute rounded-full border border-topo-obsidian/10 transition-all duration-500
                    ${isHovering ? 'w-24 h-24 border-topo-cobalt bg-topo-cobalt/5' : 'w-12 h-12'}`}
                style={{ transform: `rotate(${rotation}deg)` }}
            >
                {/* Orbital Satellites */}
                {!isHovering && (
                    <>
                        {/* Satellite 1: Scroll % */}
                        <div className="absolute -top-1 -left-1 w-2 h-2 rounded-full bg-topo-cobalt shadow-lg">
                            <span className="absolute left-4 top-0 font-mono text-[7px] font-bold text-topo-cobalt">{scroll}%</span>
                        </div>
                        {/* Satellite 2: Dot */}
                        <div className="absolute -bottom-1 -right-1 w-1 h-1 rounded-full bg-topo-obsidian"></div>
                    </>
                )}
            </div>

            {/* Hover Indicator */}
            <div 
                className={`absolute w-3 h-3 border-2 border-topo-cobalt rounded-full transition-all duration-500
                    ${isHovering ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}
            ></div>
        </div>

        {/* Technical Coordinate Overlay (Only on hover) */}
        {isHovering && (
             <div 
                className="fixed font-mono text-[8px] font-bold text-topo-cobalt tracking-widest whitespace-nowrap"
                style={{ left: pos.x + 40, top: pos.y - 20 }}
            >
                [LINK_PROTOCOL_INIT]
            </div>
        )}
    </div>
  );
};
