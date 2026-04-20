import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Calendar, MapPin, ExternalLink, Trophy } from 'lucide-react';
import { RESUME_DATA } from '../data';

export const Experience: React.FC = () => {
  const [expanded, setExpanded] = useState<number | null>(0);

  return (
    <section id="experience" className="py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-4"
          >
            <span className="h-[1px] w-12 bg-white/30" />
            <h2 className="text-xs font-mono uppercase tracking-[0.4em] text-white/50">Experience</h2>
          </motion.div>
          <h3 className="text-4xl md:text-5xl font-display font-light">The Narrative</h3>
        </div>

        <div className="grid lg:grid-cols-[1fr_350px] gap-12">
          <div className="space-y-6">
            {RESUME_DATA.experience.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`glass-card transition-all duration-500 overflow-hidden ${
                  expanded === i ? 'bg-white/[0.08] ring-1 ring-white/10' : 'hover:bg-white/[0.05]'
                }`}
              >
                <button
                  onClick={() => setExpanded(expanded === i ? null : i)}
                  className="w-full p-8 text-left flex items-start justify-between group"
                >
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-2">
                      <span className="text-2xl font-display font-medium text-white group-hover:text-glow transition-all">
                        {exp.company}
                      </span>
                      <span className="text-white/40 font-mono text-[10px] hidden md:block">•</span>
                      <span className="text-white/60 font-light">{exp.role}</span>
                    </div>
                    <div className="flex flex-wrap gap-4 text-[11px] font-mono uppercase tracking-widest text-white/40">
                      <span className="flex items-center gap-1.5 whitespace-nowrap">
                        <Calendar className="w-3 h-3" />
                        {exp.dates}
                      </span>
                      <span className="flex items-center gap-1.5 whitespace-nowrap">
                        <MapPin className="w-3 h-3" />
                        {exp.location}
                      </span>
                    </div>
                  </div>
                  <div className={`mt-2 transition-transform duration-500 ${expanded === i ? 'rotate-180' : ''}`}>
                    <ChevronDown className="w-5 h-5 text-white/30" />
                  </div>
                </button>

                <AnimatePresence>
                  {expanded === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.43, 0.13, 0.23, 0.96] }}
                    >
                      <div className="px-8 pb-8 pt-0 space-y-6 border-t border-white/5">
                        <div className="mt-6">
                            {exp.bullets.length > 0 ? (
                                <ul className="space-y-4">
                                {exp.bullets.map((bullet, idx) => (
                                    <li key={idx} className="flex gap-4 text-white/60 leading-relaxed group/bullet">
                                    <span className="h-px w-3 bg-white/20 mt-3 group-hover/bullet:w-6 group-hover/bullet:bg-white/50 transition-all" />
                                    {bullet}
                                    </li>
                                ))}
                                </ul>
                            ) : (
                                <p className="text-white/40 italic text-sm">Role focused on foundational engineering and project execution.</p>
                            )}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <span className="px-3 py-1 bg-white/5 border border-white/10 text-[10px] uppercase font-mono tracking-wider text-white/70">
                            {exp.duration}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          <aside className="space-y-8">
            <div className="glass-card p-8 space-y-8">
              <div className="flex items-center gap-3">
                <Trophy className="w-5 h-5 text-cyan-400" />
                <h4 className="text-xs font-mono uppercase tracking-[0.2em] font-black text-white/40">Market Impact</h4>
              </div>
              <div className="space-y-8">
                {RESUME_DATA.achievements.map((item, i) => (
                  <div key={i} className="group cursor-default">
                    <div className="flex flex-col mb-2">
                       <span className="text-3xl font-black text-cyan-400 group-hover:text-glow transition-all">
                        {item.value}
                      </span>
                      <span className="text-[10px] uppercase font-mono tracking-widest text-white/40 mt-1">
                        {item.title}
                      </span>
                    </div>
                    <p className="text-sm text-white/60 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-8 group">
              <h4 className="text-xs font-mono uppercase tracking-[0.2em] font-black text-white/40 mb-6 group-hover:text-cyan-400 transition-colors">Certifications</h4>
              <div className="space-y-4">
                {RESUME_DATA.certifications.map((cert, i) => (
                  <div key={i} className="flex gap-3 text-white/60 text-sm">
                    <ExternalLink className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    {cert}
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
