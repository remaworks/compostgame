import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { Leaf, Sprout, Droplets, Trash2 } from 'lucide-react';
import { useGame } from '@/store/game-store';

export default function Home() {
  const [, setLocation] = useLocation();
  const { playerName, setPlayerName, startGame } = useGame();
  const [error, setError] = useState('');

  const handlePlay = (e: React.FormEvent) => {
    e.preventDefault();
    if (!playerName.trim()) {
      setError('Please enter your name!');
      return;
    }
    startGame();
    setLocation('/play');
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 relative overflow-hidden bg-background">
      {/* Background with fallback color if image fails */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.15]"
        style={{ 
          backgroundImage: `url(${import.meta.env.BASE_URL}images/bg-earth.png)`, 
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
      
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, type: 'spring' }}
        className="glass-card max-w-xl w-full rounded-[2.5rem] p-8 sm:p-12 relative z-10 flex flex-col items-center"
      >
        <div className="relative w-32 h-32 mb-6 rounded-full bg-primary/10 flex items-center justify-center">
          <motion.div animate={{ rotate: [0, 5, -5, 0] }} transition={{ repeat: Infinity, duration: 4 }}>
            <img 
              src={`${import.meta.env.BASE_URL}images/compost-hero.png`} 
              alt="Cute Compost Bin" 
              className="w-24 h-24 object-contain drop-shadow-xl"
              onError={(e) => { e.currentTarget.src = ''; e.currentTarget.className = 'hidden'; }}
            />
          </motion.div>
          {/* Fallback icons if image missing */}
          <div className="absolute inset-0 flex items-center justify-center -z-10">
            <Sprout className="w-16 h-16 text-primary opacity-50" />
          </div>
        </div>

        <h1 className="font-display text-5xl sm:text-6xl text-center font-black text-secondary mb-2">
          Compost <span className="text-primary">Hero</span>
        </h1>
        
        <p className="text-muted-foreground text-center mb-8 text-lg font-medium leading-relaxed">
          Learn how to build the perfect compost pile! Sort items into the right layers to create rich, healthy soil. 🌱
        </p>

        <form onSubmit={handlePlay} className="w-full flex flex-col gap-5">
          <div>
            <input
              type="text"
              placeholder="Enter your name..."
              value={playerName}
              onChange={(e) => { setPlayerName(e.target.value); setError(''); }}
              className={`
                w-full px-6 py-4 rounded-2xl font-sans text-xl font-semibold
                bg-white border-4 
                ${error ? 'border-destructive/50 focus:border-destructive' : 'border-border focus:border-primary'}
                text-foreground placeholder:text-muted-foreground/60
                focus:outline-none focus:ring-4 focus:ring-primary/10
                transition-all duration-200
              `}
            />
            {error && <p className="text-destructive text-sm mt-2 font-bold px-2">{error}</p>}
          </div>

          <button
            type="submit"
            className="
              w-full py-4 rounded-2xl font-display font-bold text-3xl tracking-wide
              bg-primary text-white shadow-[0_6px_0_0_hsl(135,45%,30%)]
              hover:-translate-y-1 hover:shadow-[0_8px_0_0_hsl(135,45%,30%)] hover:brightness-110
              active:translate-y-2 active:shadow-[0_0px_0_0_hsl(135,45%,30%)]
              transition-all duration-150
            "
          >
            START GAME
          </button>
        </form>

        <div className="mt-10 flex gap-6 sm:gap-10 opacity-70">
          <div className="flex flex-col items-center gap-1"><Leaf className="text-secondary" /> <span className="text-xs font-bold uppercase">Browns</span></div>
          <div className="flex flex-col items-center gap-1"><Sprout className="text-primary" /> <span className="text-xs font-bold uppercase">Greens</span></div>
          <div className="flex flex-col items-center gap-1"><Droplets className="text-blue-500" /> <span className="text-xs font-bold uppercase">Water</span></div>
          <div className="flex flex-col items-center gap-1"><Trash2 className="text-destructive" /> <span className="text-xs font-bold uppercase">No!</span></div>
        </div>
      </motion.div>
    </div>
  );
}
