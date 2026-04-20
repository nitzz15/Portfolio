import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Award } from 'lucide-react';
import { RESUME_DATA } from '../data';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-24">
          <div>
            <div className="mb-12">
              <div className="flex items-center gap-4 mb-4">
                <span className="h-[1px] w-12 bg-white/30" />
                <h2 className="text-xs font-mono uppercase tracking-[0.4em] text-white/50">Formation</h2>
              </div>
              <h3 className="text-4xl md:text-5xl font-display font-light">Education</h3>
            </div>
            
            <div className="space-y-12">
              {RESUME_DATA.education.map((edu, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="relative pl-8 border-l border-white/10 group"
                >
                  <div className="absolute top-0 left-[-5px] w-[9px] h-[9px] rounded-full bg-white/20 group-hover:bg-white group-hover:scale-125 transition-all" />
                  <div className="text-white/40 font-mono text-[10px] uppercase tracking-widest mb-2">
                    {edu.dates || 'Academic Focus'}
                  </div>
                  <h4 className="text-xl font-display font-medium text-white mb-2">
                    {edu.institution}
                  </h4>
                  <p className="text-white/60 font-light italic">
                    {edu.degree}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-12">
              <div className="flex items-center gap-4 mb-4">
                <span className="h-[1px] w-12 bg-white/30" />
                <h2 className="text-xs font-mono uppercase tracking-[0.4em] text-white/50">Foundations</h2>
              </div>
              <h3 className="text-4xl md:text-5xl font-display font-light">Philosophy</h3>
            </div>

            <div className="glass-card p-12 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 text-white/5">
                <Award className="w-32 h-32 rotate-12" />
              </div>
              <div className="relative z-10 space-y-8">
                {RESUME_DATA.extra.map((line, i) => (
                  <p key={i} className="text-xl text-white/80 font-light leading-relaxed">
                    "{line}"
                  </p>
                ))}
                <div className="pt-8">
                   <div className="flex items-center gap-6">
                      <GraduationCap className="w-8 h-8 text-white/30" />
                      <div>
                        <div className="text-xs font-mono uppercase tracking-widest text-white/40 mb-1">Status</div>
                        <div className="text-sm text-white/80 font-medium tracking-tight">Committed to continuous growth.</div>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
