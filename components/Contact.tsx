
import React from 'react';
import { Mail, Send, Globe } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <section id="connect" className="py-32 px-12 bg-topo-obsidian text-topo-clay relative overflow-hidden">
        {/* Animated Background Atmosphere */}
        <div className="absolute top-1/4 left-1/4 w-[60vw] h-[60vw] bg-topo-cobalt/10 rounded-full blur-[150px] animate-pulse"></div>
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 relative z-10">
            <div>
                <div className="flex items-center gap-4 mb-12">
                    <Globe size={24} className="text-topo-cobalt" />
                    <span className="font-mono text-[10px] font-bold text-topo-cobalt uppercase tracking-[0.5em]">GLOBAL_HANDSHAKE</span>
                </div>
                <h2 className="font-serif italic text-7xl md:text-[10rem] leading-none mb-12">Start a<br/>Project.</h2>
                <p className="font-sans text-xl opacity-60 leading-relaxed max-w-sm mb-16">
                    Integrating logic into the fluid fabric of the digital world. Available for international collaboration.
                </p>
                <div className="space-y-8">
                    <a href="mailto:hello@aaron.iso" className="flex items-center gap-8 group">
                        <div className="w-16 h-16 rounded-full border border-topo-clay/20 flex items-center justify-center group-hover:bg-topo-cobalt group-hover:border-topo-cobalt transition-all">
                            <Mail size={24} />
                        </div>
                        <span className="font-sans font-black text-3xl md:text-5xl group-hover:text-topo-cobalt transition-colors">hello@aaron.iso</span>
                    </a>
                </div>
            </div>

            <div className="bento-glass p-12 rounded-[60px] border-white/10 bg-white/5">
                <form className="space-y-12">
                    <div className="group border-b border-topo-clay/10 focus-within:border-topo-cobalt transition-colors">
                        <label className="block font-mono text-[9px] uppercase opacity-40 mb-2 tracking-widest group-focus-within:text-topo-cobalt group-focus-within:opacity-100 transition-all">01 IDENTITY</label>
                        <input type="text" className="w-full bg-transparent py-4 font-serif italic text-3xl focus:outline-none placeholder-topo-clay/10" placeholder="Full Name or Entity" />
                    </div>
                    <div className="group border-b border-topo-clay/10 focus-within:border-topo-cobalt transition-colors">
                        <label className="block font-mono text-[9px] uppercase opacity-40 mb-2 tracking-widest group-focus-within:text-topo-cobalt group-focus-within:opacity-100 transition-all">02 FREQUENCY</label>
                        <input type="email" className="w-full bg-transparent py-4 font-serif italic text-3xl focus:outline-none placeholder-topo-clay/10" placeholder="Contact Channel" />
                    </div>
                    <div className="group border-b border-topo-clay/10 focus-within:border-topo-cobalt transition-colors">
                        <label className="block font-mono text-[9px] uppercase opacity-40 mb-2 tracking-widest group-focus-within:text-topo-cobalt group-focus-within:opacity-100 transition-all">03 PROTOCOL</label>
                        <textarea rows={2} className="w-full bg-transparent py-4 font-serif italic text-3xl focus:outline-none placeholder-topo-clay/10 resize-none" placeholder="Project Parameters"></textarea>
                    </div>
                    <button className="w-full h-24 bg-topo-cobalt rounded-full flex items-center justify-center gap-8 text-white font-sans font-black text-xl uppercase tracking-widest hover:bg-white hover:text-topo-obsidian transition-all group">
                        <span>Send Transmission</span>
                        <Send size={24} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
                    </button>
                </form>
            </div>
        </div>
    </section>
  );
};
