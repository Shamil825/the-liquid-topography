
import React from 'react';
import { Background } from './components/Background';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Landmarks } from './components/Landmarks';
import { Experiences } from './components/Experiences';
import { Contact } from './components/Contact';
import { Cursor } from './components/Cursor';

function App() {
  return (
    <div className="relative min-h-screen bg-topo-clay selection:bg-topo-cobalt selection:text-white">
      <Cursor />
      <Background />
      <Navigation />
      
      <main className="relative z-10">
        <Hero />
        <Landmarks />
        <Experiences />
        <Contact />
      </main>

      <footer className="p-12 border-t border-topo-slate flex flex-col md:flex-row justify-between items-center font-mono text-[10px] opacity-40 uppercase tracking-widest gap-8">
        <div className="flex gap-12">
          <span>AARON // CORE_V7</span>
          <span>LIQUID_TOPOGRAPHY</span>
        </div>
        <div className="flex gap-12">
          <a href="#" className="hover:text-topo-cobalt transition-colors">GitHub</a>
          <a href="#" className="hover:text-topo-cobalt transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-topo-cobalt transition-colors">Instagram</a>
        </div>
        <span>© 2025 ALL RIGHTS RESERVED</span>
      </footer>
    </div>
  );
}

export default App;
