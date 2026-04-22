import { motion } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Activity } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-x-hidden font-sans selection:bg-neon-cyan/30">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-cyan/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-neon-pink/10 blur-[120px] rounded-full animate-pulse [animation-delay:2s]" />
        <div className="absolute top-[20%] right-[10%] w-[10%] h-[10%] bg-neon-lime/10 blur-[80px] rounded-full" />
        
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{ 
            backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
            backgroundSize: '40px 40px' 
          }} 
        />
      </div>

      {/* Main Layout */}
      <main className="relative z-10 container mx-auto px-4 py-8 min-h-screen flex flex-col items-center justify-center">
        
        {/* Header Section */}
        <header className="w-full max-w-6xl flex flex-col md:flex-row items-center justify-between mb-12 gap-8">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="flex items-center gap-3 mb-2"
            >
              <div className="p-2 bg-neon-cyan/10 rounded-lg border border-neon-cyan/20">
                <Activity className="w-6 h-6 text-neon-cyan" />
              </div>
              <h1 className="text-3xl md:text-4xl font-black tracking-tighter uppercase italic">
                Neon <span className="text-neon-cyan">Pulse</span>
              </h1>
            </motion.div>
            <motion.p 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-xs uppercase tracking-[0.4em] text-white/40 font-bold"
            >
              System.v2 // Neural.Interface
            </motion.p>
          </div>

          <div className="flex items-center gap-6 text-[10px] uppercase font-mono tracking-widest text-white/40">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-neon-lime animate-ping" />
              Connection: Stable
            </div>
            <div className="hidden sm:block">
              Uptime: 99.9%
            </div>
          </div>
        </header>

        {/* Content Grid */}
        <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-[1fr,400px] gap-8 items-start">
          
          {/* Game Section */}
          <motion.section 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center"
          >
            <SnakeGame />
          </motion.section>

          {/* Music Player Section */}
          <motion.section 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col items-center sticky top-8"
          >
            <MusicPlayer />
            
            {/* Additional info/stats below player */}
            <div className="w-full mt-6 grid grid-cols-2 gap-4">
              <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                <span className="block text-[8px] uppercase tracking-widest text-white/40 mb-1">Visualizer</span>
                <div className="flex items-end gap-1 h-8">
                  {[...Array(8)].map((_, i) => (
                    <motion.div 
                      key={i}
                      animate={{ height: [10, 30, 15, 25, 10] }}
                      transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1 }}
                      className="flex-1 bg-neon-cyan/40 rounded-full"
                    />
                  ))}
                </div>
              </div>
              <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                <span className="block text-[8px] uppercase tracking-widest text-white/40 mb-1">Bitrate</span>
                <span className="text-sm font-mono text-neon-lime">1411kbps</span>
                <div className="text-[10px] text-white/20">FLAC Lossless</div>
              </div>
            </div>
          </motion.section>
        </div>

        {/* Footer */}
        <footer className="mt-16 py-8 border-t border-white/5 w-full flex flex-col md:flex-row items-center justify-between gap-4 text-white/20 text-[10px] uppercase tracking-widest font-bold">
          <div>© 2026 Neon Pulse Entertainment</div>
          <div className="flex gap-6">
            <span className="hover:text-neon-cyan cursor-pointer transition-colors">Privacy</span>
            <span className="hover:text-neon-pink cursor-pointer transition-colors">Credits</span>
            <span className="hover:text-neon-lime cursor-pointer transition-colors">Support</span>
          </div>
        </footer>
      </main>
    </div>
  );
}

