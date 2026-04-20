import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Mail, Linkedin, Download } from 'lucide-react';
import { RESUME_DATA } from '../data';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 pt-20">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="badge-cyan">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
              Available for AI Innovation
            </div>
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-white/40 hidden md:block">
              {RESUME_DATA.basics.location}
            </span>
          </div>

          <h1 className="hero-title mb-8">
            {RESUME_DATA.basics.name.toUpperCase().split(' ').map((name, i) => (
              <React.Fragment key={i}>
                <span className="block">{name}</span>
              </React.Fragment>
            ))}
          </h1>

          <div className="flex flex-col md:flex-row md:items-start justify-between gap-12">
            <div className="max-w-md">
              <p className="text-xl text-white/70 font-medium leading-relaxed mb-8">
                {RESUME_DATA.basics.summary}
              </p>
              
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })}
                  className="btn-primary"
                >
                  View Experience
                </button>
                <a
                  href={`mailto:${RESUME_DATA.basics.email}`}
                  className="btn-outline"
                >
                  Get in touch
                </a>
              </div>
            </div>

            <div className="flex md:flex-col gap-6 md:pb-2">
              {RESUME_DATA.basics.links.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/40 hover:text-white transition-colors flex items-center gap-2 group"
                >
                  <span className="text-[10px] uppercase font-mono tracking-widest hidden md:block opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0">
                    {link.name}
                  </span>
                  <Linkedin className="w-5 h-5" />
                </a>
              ))}
              <a
                href="#"
                className="text-white/40 hover:text-white transition-colors flex items-center gap-2 group"
              >
                <span className="text-[10px] uppercase font-mono tracking-widest hidden md:block opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0">
                  Resume
                </span>
                <Download className="w-5 h-5" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:block"
      >
        <div className="flex flex-col items-center gap-4">
          <span className="text-[10px] uppercase font-mono tracking-[0.3em] text-white/30 rotate-90 mb-8 mt-8">Scroll</span>
          <div className="w-[1px] h-24 bg-gradient-to-b from-white/30 to-transparent" />
        </div>
      </motion.div>
    </section>
  );
};
