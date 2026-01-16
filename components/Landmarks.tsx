
import React from 'react';
import { ArrowUpRight, Share2, Target } from 'lucide-react';

const Island: React.FC<{
    title: string;
    category: string;
    image: string;
    index: number;
    size: 'sm' | 'md' | 'lg';
}> = ({ title, category, image, index, size }) => {
    const sizeClasses = {
        sm: 'w-full md:w-[25vw] mt-24',
        md: 'w-full md:w-[35vw] mt-0',
        lg: 'w-full md:w-[45vw] mt-12'
    };

    return (
        <div className={`${sizeClasses[size]} group relative p-8 bento-glass rounded-[60px] transition-all duration-1000 hover:-translate-y-8 hover:shadow-2xl`}>
            {/* Hidden Wireframe Base */}
            <div className="absolute inset-4 wireframe-reveal rounded-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10"></div>
            
            <div className="relative aspect-[4/5] rounded-[40px] overflow-hidden mb-8 border border-white/40">
                <img 
                    src={image} 
                    alt={title} 
                    className="w-full h-full object-cover grayscale brightness-110 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-topo-cobalt/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>

            <div className="flex justify-between items-end">
                <div>
                    <span className="font-mono text-[10px] text-topo-cobalt font-bold uppercase tracking-widest mb-2 block">/ OBJECT.0{index + 1}</span>
                    <h3 className="font-serif italic text-5xl text-topo-obsidian leading-none mb-4 group-hover:text-topo-cobalt transition-colors">{title}</h3>
                    <p className="font-sans text-[11px] font-bold uppercase tracking-widest opacity-40">{category}</p>
                </div>
                <div className="w-16 h-16 rounded-full border border-topo-obsidian/10 flex items-center justify-center group-hover:bg-topo-cobalt group-hover:text-white transition-all duration-500">
                    <ArrowUpRight size={24} />
                </div>
            </div>

            {/* Decorative Corner Metric */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bento-glass rounded-full flex flex-col items-center justify-center scale-0 group-hover:scale-100 transition-transform duration-700 delay-100">
                <Target size={14} className="text-topo-cobalt mb-1" />
                <span className="font-mono text-[8px] font-bold">SCAN_OK</span>
            </div>
        </div>
    );
};

export const Landmarks: React.FC = () => {
    const projects = [
        { title: "Kinetix", category: "Motion Engine / React", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200", size: 'md' as const },
        { title: "Oasis", category: "Digital Ecology / Web3", image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1200", size: 'sm' as const },
        { title: "Vault", category: "Security Protocol", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200", size: 'lg' as const },
        { title: "Aura", category: "Ambient Intelligence", image: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1200", size: 'md' as const },
    ];

    return (
        <section id="landmarks" className="py-32 px-12">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end mb-32">
                <div className="max-w-xl">
                    <span className="font-mono text-[10px] text-topo-cobalt font-bold uppercase tracking-[0.5em] mb-8 block">SYSTEMS_OUTPUT</span>
                    <h2 className="font-serif italic text-7xl md:text-9xl leading-none text-topo-obsidian">Digital<br/>Islands.</h2>
                </div>
                <div className="text-right hidden md:block">
                    <p className="font-mono text-[10px] uppercase tracking-widest opacity-40 leading-loose">
                        Architecting high-fidelity<br/>digital ecosystems that<br/>survive the transition from<br/>static to liquid.
                    </p>
                </div>
            </div>

            <div className="flex flex-wrap justify-center gap-12 md:gap-24 relative">
                {/* Visual Connection Lines */}
                <div className="absolute top-1/2 left-0 w-full h-[1px] bg-topo-obsidian/5 -z-20"></div>
                <div className="absolute left-1/2 top-0 h-full w-[1px] bg-topo-obsidian/5 -z-20"></div>

                {projects.map((p, i) => (
                    <Island key={i} {...p} index={i} />
                ))}
            </div>
        </section>
    );
};
