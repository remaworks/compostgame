import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useLocation } from 'wouter';
import { 
  DndContext, 
  DragEndEvent, 
  MouseSensor, 
  TouchSensor, 
  useSensor, 
  useSensors 
} from '@dnd-kit/core';
import { motion, AnimatePresence } from 'framer-motion';
import { Timer, Star, Layers, Play } from 'lucide-react';
import { useGame, DropResult, ZoneType } from '@/store/game-store';
import { DroppableZone } from '@/components/DroppableZone';
import { DraggableCard } from '@/components/DraggableCard';
import { FeedbackOverlay } from '@/components/FeedbackOverlay';

export default function Game() {
  const [, setLocation] = useLocation();
  const { 
    status, 
    currentLevel, 
    score, 
    timeLeft, 
    items, 
    currentItemIndex, 
    handleDrop,
    nextLevel
  } = useGame();

  const [feedback, setFeedback] = useState<DropResult | null>(null);
  // Use a ref to guard against stale-closure double-drops — state checks can lag behind
  const isProcessingRef = useRef(false);

  useEffect(() => {
    if (status === 'idle') setLocation('/');
    if (status === 'finished') setLocation('/results');
  }, [status, setLocation]);

  // Reset processing guard whenever feedback clears
  const handleFeedbackComplete = useCallback(() => {
    setFeedback(null);
    isProcessingRef.current = false;
  }, []);

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 150, tolerance: 10 } })
  );

  const onDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    // Ref-based guard is synchronous and can't be stale
    if (isProcessingRef.current) return;
    
    if (over && over.id) {
      const droppedZone = over.id as ZoneType;
      const item = active.data.current;
      
      if (item) {
        isProcessingRef.current = true;
        const result = handleDrop(item as any, droppedZone);
        setFeedback(result);
      }
    }
  };

  if (status === 'idle' || status === 'finished') return null;

  if (status === 'level_complete') {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-background p-4 relative">
        <div className="absolute inset-0 bg-[url('/images/bg-earth.png')] bg-cover opacity-10" />
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="glass-card max-w-md w-full rounded-3xl p-8 sm:p-12 text-center z-10"
        >
          <h2 className="font-display text-4xl font-black text-primary mb-2">Level {currentLevel} Complete!</h2>
          <p className="text-muted-foreground font-bold text-lg mb-8">Ready for the next challenge?</p>
          
          <button
            onClick={nextLevel}
            className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl font-display font-bold text-2xl bg-secondary text-white shadow-[0_6px_0_0_hsl(30,50%,30%)] hover:-translate-y-1 hover:shadow-[0_8px_0_0_hsl(30,50%,30%)] active:translate-y-2 active:shadow-none transition-all"
          >
            Next Level <Play className="fill-current" />
          </button>
        </motion.div>
      </div>
    );
  }

  const currentItem = items[currentItemIndex];
  const isTimeLow = timeLeft <= 10;
  
  return (
    <div className="min-h-screen w-full flex flex-col relative overflow-hidden bg-background">
      <div 
        className="absolute inset-0 z-0 opacity-[0.15] pointer-events-none"
        style={{ backgroundImage: `url(${import.meta.env.BASE_URL}images/bg-earth.png)`, backgroundSize: 'cover' }}
      />

      {/* Header HUD */}
      <header className="w-full px-4 pt-4 pb-2 sm:px-6 flex justify-between items-center z-10 shrink-0">
        <div className="flex items-center gap-3 bg-white/80 backdrop-blur px-5 py-2 rounded-2xl border-2 border-border shadow-sm">
          <div className="bg-accent text-accent-foreground p-1.5 rounded-lg"><Star className="w-5 h-5 fill-current" /></div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest leading-none">Score</span>
            <span className="font-display font-black text-2xl text-foreground leading-none">{score}</span>
          </div>
        </div>

        <div className="flex flex-col items-center">
          <span className="font-display font-black text-secondary text-lg uppercase tracking-wide bg-white/50 px-4 py-1 rounded-full">
            Level {currentLevel}
          </span>
          <span className="text-sm font-bold text-muted-foreground">
            {currentItemIndex + 1} / {items.length}
          </span>
        </div>

        <div className={`flex items-center gap-3 px-5 py-2 rounded-2xl border-2 shadow-sm transition-colors ${isTimeLow ? 'border-destructive bg-destructive/10 animate-pulse' : 'border-border bg-white/80 backdrop-blur'}`}>
          <Timer className={`w-5 h-5 ${isTimeLow ? 'text-destructive' : 'text-primary'}`} />
          <span className={`font-display font-black text-3xl w-10 text-center leading-none ${isTimeLow ? 'text-destructive' : 'text-foreground'}`}>
            {timeLeft}
          </span>
        </div>
      </header>

      {/* Game Area */}
      <main className="flex-1 flex flex-col items-center justify-between p-4 sm:p-6 z-10 max-w-6xl mx-auto w-full">
        
        {/* Title Hint */}
        <div className="text-center mb-4 shrink-0">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-secondary drop-shadow-sm">
            {currentLevel === 1 ? 'What goes in the compost?' : 
             currentLevel === 2 ? 'Build the perfect layers!' : 
             'Master Composter Challenge!'}
          </h2>
        </div>

        <DndContext sensors={sensors} onDragEnd={onDragEnd}>
          {/* Drop Zone for Item */}
          <div className="flex-1 flex items-center justify-center w-full relative min-h-[220px]">
            <FeedbackOverlay feedback={feedback} onComplete={handleFeedbackComplete} />
            
            <AnimatePresence mode="wait">
              {currentItem && !feedback && (
                <motion.div
                  key={currentItem.id}
                  initial={{ scale: 0, y: -50, rotate: -10 }}
                  animate={{ scale: 1, y: 0, rotate: 0 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                  className="z-40"
                >
                  <DraggableCard item={currentItem} />
                </motion.div>
              )}
            </AnimatePresence>

            {!currentItem && !feedback && (
              <div className="text-2xl font-display font-bold text-muted-foreground text-center">
                Processing... 🌱
              </div>
            )}
          </div>

          {/* Bins / Layers Layout depending on Level */}
          <div className="w-full shrink-0 mt-8 mb-4">
            
            {currentLevel === 1 && (
              <div className="grid grid-cols-2 gap-4 sm:gap-8 h-48 sm:h-64">
                <DroppableZone id="compost" label="COMPOST IT!" icon="♻️" colorClass="bg-[var(--color-layer-compost)]" />
                <DroppableZone id="trash" label="TRASH / RECYCLE" icon="🚫" colorClass="bg-[var(--color-layer-trash)]" />
              </div>
            )}

            {currentLevel === 2 && (
              <div className="flex flex-col gap-3 sm:gap-4 max-w-2xl mx-auto">
                <div className="flex items-center gap-4">
                  <DroppableZone id="moisture" label="Moisture (Top)" icon="💧" colorClass="bg-[var(--color-layer-moisture)]" orientation="horizontal" className="flex-1 h-24" />
                </div>
                <div className="flex items-center gap-4">
                  <DroppableZone id="green" label="Greens (Middle)" icon="🌿" colorClass="bg-[var(--color-layer-green)]" orientation="horizontal" className="flex-1 h-28" />
                </div>
                <div className="flex items-center gap-4">
                  <DroppableZone id="brown" label="Browns (Bottom)" icon="🍂" colorClass="bg-[var(--color-layer-brown)]" orientation="horizontal" className="flex-1 h-32" />
                </div>
              </div>
            )}

            {currentLevel === 3 && (
              <div className="flex flex-col md:flex-row gap-4 sm:gap-8 max-w-4xl mx-auto h-[400px] md:h-[350px]">
                <div className="flex-1 flex flex-col gap-3">
                  <div className="text-center font-display font-bold text-secondary mb-1">COMPOST BIN</div>
                  <DroppableZone id="moisture" label="Moisture" icon="💧" colorClass="bg-[var(--color-layer-moisture)]" orientation="horizontal" className="flex-1" />
                  <DroppableZone id="green" label="Greens" icon="🌿" colorClass="bg-[var(--color-layer-green)]" orientation="horizontal" className="flex-1" />
                  <DroppableZone id="brown" label="Browns" icon="🍂" colorClass="bg-[var(--color-layer-brown)]" orientation="horizontal" className="flex-1" />
                </div>
                <div className="md:w-1/3 flex flex-col">
                  <div className="text-center font-display font-bold text-destructive mb-1">DO NOT COMPOST</div>
                  <DroppableZone id="trash" label="Trash / Other" icon="🚫" colorClass="bg-[var(--color-layer-trash)]" className="flex-1" />
                </div>
              </div>
            )}

          </div>
        </DndContext>
      </main>
    </div>
  );
}
