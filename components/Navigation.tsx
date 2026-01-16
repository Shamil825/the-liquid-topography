
import React, { useState, useEffect } from 'react';
import { LayoutGrid, Fingerprint, Layers, Mail } from 'lucide-react';

export const Navigation: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'System', icon: <LayoutGrid size={16} />, href: '#landmarks' },
    { label: 'Core', icon: <Fingerprint size={16} />, href: '#experiences' },
    { label: 'Layer', icon: <Layers size={16} />, href: '#' },
    { label: 'Connect', icon: <Mail size={16} />, href: '#connect' }
  ];

  return (
    <nav className="fixed top-8 left-0 w-full z-[100] flex justify-center pointer-events-none px-6">
        <div className={`
            flex items-center gap-2 p-2 bento-glass rounded-full pointer-events-auto transition-all duration-700
            ${scrolled ? 'px-6 shadow-xl' : 'px-4 shadow-none border-transparent bg-transparent'}
        `}>
            <div className="mr-6 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-topo-obsidian flex items-center justify-center text-white">
                    <span className="font-sans font-black text-xs">A</span>
                </div>
                {!scrolled && <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-topo-obsidian/40">AARON.ISO</span>}
            </div>

            <div className="flex items-center gap-1">
                {navItems.map((item) => (
                    <a 
                        key={item.label} 
                        href={item.href}
                        className="flex items-center gap-3 px-4 py-3 rounded-full hover:bg-topo-cobalt hover:text-white transition-all duration-300 group"
                    >
                        <span className="group-hover:scale-110 transition-transform">{item.icon}</span>
                        <span className="font-sans text-[11px] font-bold uppercase tracking-widest hidden md:block">
                            {item.label}
                        </span>
                    </a>
                ))}
            </div>
        </div>
    </nav>
  );
};
