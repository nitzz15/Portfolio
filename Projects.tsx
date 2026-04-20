/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Splash } from './components/Splash';
import { Navbar } from './components/Navbar';
import { AnimatedBackground } from './components/AnimatedBackground';
import { RESUME_DATA } from './data';
import { Mail, Linkedin, Github } from 'lucide-react';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <div className="relative selection:bg-white/20 selection:text-white">
      <AnimatePresence>
        {showSplash && (
          <Splash onComplete={() => setShowSplash(false)} />
        )}
      </AnimatePresence>

      {!showSplash && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="relative z-10"
        >
          <AnimatedBackground />
          <Navbar />
          
          <Hero />
          
          <div className="relative">
            {/* Large background decorative text */}
            <div className="absolute top-0 right-0 pointer-events-none opacity-[0.02] select-none text-[20vw] font-display font-black leading-none tracking-tighter translate-x-1/4 -translate-y-1/2">
              BUILDER
            </div>
            
            <Experience />
            
            <Projects />
            
            <div className="absolute middle right-0 pointer-events-none opacity-[0.02] select-none text-[20vw] font-display font-black leading-none tracking-tighter -translate-x-1/4">
              AI-FIRST
            </div>
            
            <Skills />
            <Education />
            
            <section className="py-32 px-6 md:px-12 lg:px-24">
              <div className="max-w-7xl mx-auto text-center">
                 <div className="mb-12">
                   <h2 className="text-sm font-mono uppercase tracking-[0.5em] text-white/30 mb-4 text-center">Final Words</h2>
                   <h3 className="text-5xl md:text-7xl lg:text-8xl font-display font-light gradient-text">Available globally<span className="text-white/20">.</span></h3>
                 </div>
                 
                 <div className="flex flex-col items-center gap-8">
                   <p className="text-white/50 max-w-lg mx-auto font-light leading-relaxed">
                     Passionate about leveraging AI to enhance user experiences, streamline workflows, and drive smarter decision-making.
                   </p>
                   
                   <div className="flex gap-12">
                     <a href={`mailto:${RESUME_DATA.basics.email}`} className="group flex flex-col items-center gap-3">
                        <div className="w-16 h-16 glass-card flex items-center justify-center rounded-full group-hover:bg-cyan-400 group-hover:text-black transition-all group-hover:scale-110">
                          <Mail className="w-6 h-6" />
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Email</span>
                     </a>
                     <a href={RESUME_DATA.basics.links[0].url} target="_blank" className="group flex flex-col items-center gap-3">
                        <div className="w-16 h-16 glass-card flex items-center justify-center rounded-full group-hover:bg-cyan-400 group-hover:text-black transition-all group-hover:scale-110">
                          <Linkedin className="w-6 h-6" />
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-white/40">LinkedIn</span>
                     </a>
                   </div>
                 </div>
              </div>
            </section>

            <footer className="py-12 border-t border-white/5 mx-6 md:mx-12 lg:mx-24">
               <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-black uppercase tracking-[0.2em] text-white/30">
                 <div>
                   © 2026 {RESUME_DATA.basics.name} — AI Systems Designer
                 </div>
                 <div className="flex gap-8">
                   <span className="hover:text-cyan-400 cursor-pointer">Twitter</span>
                   <span className="hover:text-cyan-400 cursor-pointer">LinkedIn</span>
                   <span className="hover:text-cyan-400 cursor-pointer">GitHub</span>
                 </div>
               </div>
            </footer>
          </div>
        </motion.main>
      )}
    </div>
  );
}
