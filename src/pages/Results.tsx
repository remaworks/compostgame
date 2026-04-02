import React, { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { useGame } from '@/store/game-store';
import { RotateCcw, Share2, CheckCircle2, XCircle, Code, Info } from 'lucide-react';

export default function Results() {
  const [, setLocation] = useLocation();
  const { playerName, score, history, status, resetGame } = useGame();
  const [showEmbed, setShowEmbed] = useState(false);

  useEffect(() => {
    if (status !== 'finished') {
      setLocation('/');
      return;
    }

    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#4CAF50', '#8B5A2B', '#FFC107']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#4CAF50', '#8B5A2B', '#FFC107']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, [status, setLocation]);

  const handlePlayAgain = () => {
    resetGame();
    setLocation('/');
  };

  const correctCount = history.filter(h => h.isCorrect).length;
  const totalItems = history.length;
  const percentage = totalItems > 0 ? (correctCount / totalItems) * 100 : 0;
  
  let title = "Composting Curious 🌱";
  if (percentage >= 81) title = "Master Composter 🏆";
  else if (percentage >= 61) title = "Eco Champion ♻️";
  else if (percentage >= 41) title = "Green Gardener 🌿";

  const embedCode = `<iframe src="${window.location.origin}${import.meta.env.BASE_URL}" width="100%" height="800px" style="border:none; border-radius: 24px; box-shadow: 0 10px 30px rgba(0,0,0,0.1);"></iframe>`;

  const copyEmbed = () => {
    navigator.clipboard.writeText(embedCode);
    alert('Embed code copied to clipboard!');
  };

  if (status !== 'finished') return null;

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 bg-background relative overflow-y-auto">
      <div 
        className="fixed inset-0 z-0 opacity-[0.15] pointer-events-none"
        style={{ backgroundImage: `url(${import.meta.env.BASE_URL}images/bg-earth.png)`, backgroundSize: 'cover' }}
      />

      <div className="max-w-4xl w-full z-10 py-8">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-[2.5rem] p-6 sm:p-10 flex flex-col items-center"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-muted-foreground mb-2">Great job, {playerName}!</h2>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-black text-primary mb-2 text-center">
            {title}
          </h1>
          
          <div className="flex flex-col items-center justify-center bg-white/60 backdrop-blur w-full rounded-3xl p-8 my-8 border-2 border-border shadow-inner">
            <span className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-2">Final Score</span>
            <span className="font-display text-7xl sm:text-8xl font-black text-secondary drop-shadow-sm">{score}</span>
            <div className="flex flex-wrap justify-center gap-4 mt-6 w-full max-w-sm">
              <div className="flex-1 flex items-center justify-center gap-2 bg-green-100 text-green-800 px-4 py-3 rounded-2xl font-bold border-2 border-green-200">
                <CheckCircle2 className="w-6 h-6" /> {correctCount} Correct
              </div>
              <div className="flex-1 flex items-center justify-center gap-2 bg-red-100 text-red-800 px-4 py-3 rounded-2xl font-bold border-2 border-red-200">
                <XCircle className="w-6 h-6" /> {totalItems - correctCount} Missed
              </div>
            </div>
          </div>

          <div className="w-full flex flex-col sm:flex-row gap-4 mb-10">
            <button
              onClick={handlePlayAgain}
              className="flex-1 flex items-center justify-center gap-3 py-5 rounded-2xl font-display font-bold text-2xl bg-primary text-white hover:bg-primary/90 transition-all shadow-[0_6px_0_0_hsl(135,45%,30%)] hover:translate-y-1 hover:shadow-[0_4px_0_0_hsl(135,45%,30%)] active:translate-y-2 active:shadow-none"
            >
              <RotateCcw className="w-6 h-6" /> Play Again
            </button>
            <button
              onClick={() => setShowEmbed(!showEmbed)}
              className="flex-1 flex items-center justify-center gap-3 py-5 rounded-2xl font-display font-bold text-2xl bg-white text-secondary hover:bg-gray-50 transition-all border-4 border-border shadow-sm"
            >
              <Share2 className="w-6 h-6" /> Embed Game
            </button>
          </div>

          <AnimatePresence>
            {showEmbed && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="w-full mb-10 overflow-hidden"
              >
                <div className="bg-[#1e1e1e] rounded-3xl p-5 relative">
                  <div className="flex items-center gap-2 text-gray-400 mb-3 text-sm font-bold uppercase tracking-wider">
                    <Code className="w-4 h-4" /> Embed Code
                  </div>
                  <pre className="text-green-400 font-mono text-sm overflow-x-auto p-4 bg-black/50 rounded-2xl border border-white/10">
                    {embedCode}
                  </pre>
                  <button 
                    onClick={copyEmbed}
                    className="mt-4 w-full bg-white/10 text-white hover:bg-white/20 py-3 rounded-xl font-bold transition-colors"
                  >
                    Copy to Clipboard
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* History Breakdown */}
          <div className="w-full">
            <h3 className="font-display text-3xl font-bold text-secondary mb-6 border-b-2 border-border pb-2">Your Composting Review</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[500px] overflow-y-auto pr-3 custom-scrollbar">
              {history.map((h, i) => (
                <div key={i} className={`flex gap-4 p-4 rounded-2xl border-2 ${h.isCorrect ? 'bg-white border-green-200' : 'bg-red-50/50 border-red-200'}`}>
                  <div className="text-5xl flex items-center justify-center w-16 h-16 bg-white rounded-xl shadow-sm border border-border shrink-0">
                    {h.item.emoji}
                  </div>
                  <div className="flex flex-col flex-1 min-w-0 justify-center">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-display font-bold text-lg text-foreground truncate">{h.item.name}</span>
                      {h.isCorrect ? 
                        <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0" /> : 
                        <XCircle className="w-6 h-6 text-red-500 shrink-0" />
                      }
                    </div>
                    <div className="flex items-start gap-1.5 text-sm text-muted-foreground mt-1">
                      <Info className="w-4 h-4 shrink-0 mt-0.5" />
                      <span className="leading-snug">
                        {h.item.funFact || h.item.wrongReason}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </motion.div>
      </div>
    </div>
  );
}
