import React from 'react';
import { motion } from 'motion/react';
import { Cpu, Database, Layout, Bot } from 'lucide-react';
import { RESUME_DATA } from '../data';

const iconMap: Record<string, any> = {
  'Top Skills': Bot,
  'Core Technologies': Cpu,
  'Frameworks': Layout,
  'Default': Database
};

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 px-6 md:px-12 lg:px-24 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-4"
          >
            <span className="h-[1px] w-12 bg-white/30" />
            <h2 className="text-xs font-mono uppercase tracking-[0.4em] text-white/50">Tech Stack</h2>
          </motion.div>
          <h3 className="text-4xl md:text-5xl font-display font-light">The Arsenal</h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {RESUME_DATA.skills.map((group, i) => {
            const Icon = iconMap[group.category] || iconMap.Default;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-8 group hover:bg-white/[0.05] transition-all"
              >
                <div className="w-12 h-12 glass-card flex items-center justify-center mb-8 group-hover:bg-cyan-400 group-hover:text-black transition-all">
                  <Icon className="w-6 h-6" />
                </div>
                <h4 className="text-[10px] font-mono uppercase tracking-[0.3em] font-black mb-6 text-white/30">
                  {group.category}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill, si) => (
                    <span
                      key={si}
                      className="px-3 py-1.5 glass-card text-[10px] font-black uppercase tracking-wider text-white/50 group-hover:text-white group-hover:border-white/20 transition-all"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
