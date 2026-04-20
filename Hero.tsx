@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;900&family=JetBrains+Mono:wght@400;500&family=Outfit:wght@300;400;500;600;700;900&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Outfit", sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;
}

:root {
  --bg: #050505;
  --accent: #22d3ee;
  --accent-secondary: #8b5cf6;
  --glass: rgba(255, 255, 255, 0.03);
  --border: rgba(255, 255, 255, 0.1);
}

@layer base {
  body {
    @apply bg-[#050505] text-white selection:bg-cyan-500/20 selection:text-cyan-400 antialiased overflow-x-hidden;
  }
}

@layer utilities {
  .mesh-bg {
    background: 
      radial-gradient(circle at 80% 20%, rgba(34, 211, 238, 0.15) 0%, transparent 40%), 
      radial-gradient(circle at 20% 80%, rgba(139, 92, 246, 0.15) 0%, transparent 40%);
  }
  
  .grid-overlay {
    background-image: 
      linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), 
      linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
    background-size: 40px 40px;
  }

  .glass-card {
    @apply backdrop-blur-[12px] bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] rounded-[16px];
    box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.3);
  }
  
  .hero-title {
    @apply font-black tracking-tighter;
    font-size: clamp(4rem, 15vw, 10rem);
    line-height: 0.85;
    background: linear-gradient(to bottom, #fff 40%, rgba(255,255,255,0.4));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  
  .text-glow {
    text-shadow: 0 0 20px rgba(34, 211, 238, 0.3);
  }
  
  .nav-dot {
    @apply w-2 h-2 rounded-full bg-white/20 transition-all;
  }
  .nav-dot.active {
    @apply bg-cyan-400;
    box-shadow: 0 0 10px #22d3ee;
  }

  .btn-primary {
    @apply px-8 py-4 bg-white text-black font-black rounded-full hover:bg-cyan-400 transition-colors uppercase text-[10px] tracking-[0.2em];
  }
  
  .btn-outline {
    @apply px-8 py-4 border border-white/20 rounded-full hover:bg-white/5 transition-colors uppercase text-[10px] tracking-[0.2em] font-bold;
  }

  .badge-cyan {
    @apply inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-[10px] font-black uppercase tracking-widest;
  }
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
}
::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.2);
}
