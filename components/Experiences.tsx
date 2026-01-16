
import React, { useState } from 'react';
import { Activity, Shield, Box, Wind } from 'lucide-react';

const SkillModule: React.FC<{
    title: string;
    icon: React.ReactNode;
    tags: string[];
    index: number;
}> = ({ title, icon, tags, index }) => {
    const [hover, setHover] = useState(false);

    return (
        <div 
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            className="group relative p-12 bento-glass rounded-[60px] overflow-hidden transition-all duration-700 hover:border-topo-cobalt"
        >
            <div className={`absolute inset-0 bg-topo-cobalt opacity-0 group-hover:opacity-[0.02] transition-opacity duration-700`}></div>
            
            <div className="flex flex-col h-full justify-between relative z-10">
                <div className="flex justify-between items-start mb-24">
                    <div className="w-16 h-16 rounded-[20px] bg-topo-obsidian flex items-center justify-center text-white group-hover:bg-topo-cobalt transition-all duration-500 group-hover:rotate-12 group-hover:scale-110 shadow-lg">
                        {icon}
                    </div>
                    <span className="font-mono text-[10px] font-bold opacity-20 uppercase tracking-widest">LAYER_0{index + 1}</span>
                </div>

                <div>
                    <h3 className="font-serif italic text-5xl mb-8 group-hover:text-topo-cobalt transition-colors">{title}</h3>
                    <div className="flex flex-wrap gap-3">
                        {tags.map((t, i) => (
                            <span 
                                key={i} 
                                className="font-mono text-[9px] font-bold uppercase tracking-widest border border-topo-obsidian/10 px-4 py-2 rounded-full group-hover:border-topo-cobalt/30 transition-all"
                            >
                                {t}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Background Aesthetic Number */}
            <span className="absolute bottom-[-10%] right-[-5%] font-sans font-black text-[12rem] text-topo-obsidian opacity-[0.03] group-hover:opacity-[0.07] transition-all pointer-events-none group-hover:-translate-y-8">
                {index + 1}
            </span>
        </div>
    );
};

export const Experiences: React.FC = () => {
  return (
    <section id="experiences" className="py-32 px-12 bg-topo-slate/30">
        <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="lg:col-span-2 flex flex-col justify-center pr-12">
                    <span className="font-mono text-[10px] text-topo-cobalt font-bold uppercase tracking-[0.5em] mb-8 block">CORE_ARCHITECTURE</span>
                    <h2 className="font-serif italic text-6xl md:text-[8rem] leading-[0.9] text-topo-obsidian mb-12">The Skill<br/>Topology.</h2>
                    <p className="font-sans text-lg text-topo-obsidian/60 leading-relaxed max-w-md">
                        Deconstructing digital complexity into liquid modules. We build systems that adapt, evolve, and breathe across every viewport.
                    </p>
                </div>
                
                <SkillModule 
                    index={0}
                    icon={<Activity size={24} />}
                    title="Dynamics"
                    tags={["React", "Motion", "Canvas"]}
                />
                <SkillModule 
                    index={1}
                    icon={<Shield size={24} />}
                    title="Structure"
                    tags={["Logic", "TypeSafe", "CI/CD"]}
                />
                <SkillModule 
                    index={2}
                    icon={<Box size={24} />}
                    title="Volume"
                    tags={["Three.js", "WebGL", "Spatial"]}
                />
                <SkillModule 
                    index={3}
                    icon={<Wind size={24} />}
                    title="Flow"
                    tags={["Latency", "Performance", "SEO"]}
                />
            </div>
        </div>
    </section>
  );
};
