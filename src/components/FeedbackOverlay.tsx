import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DropResult } from '@/store/game-store';

interface FeedbackOverlayProps {
  feedback: DropResult | null;
  onComplete: () => void;
}

export function FeedbackOverlay({ feedback, onComplete }: FeedbackOverlayProps) {
  // Keep onComplete in a ref so the timeout closure never goes stale,
  // even as the parent re-renders every second (timer tick).
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => {
      onCompleteRef.current();
    }, 1500);
    return () => clearTimeout(timer);
    // Only re-run when `feedback` actually changes — NOT when onComplete changes.
  }, [feedback]);

  return (
    <AnimatePresence>
      {feedback && (
        <motion.div
          key={`${feedback.item.id}-feedback`}
          initial={{ opacity: 0, y: 30, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.9 }}
          transition={{ type: 'spring', damping: 15 }}
          className="absolute z-50 inset-0 pointer-events-none flex flex-col items-center justify-center px-4"
        >
          <div className={`
            flex flex-col items-center justify-center p-6 sm:p-8 rounded-3xl shadow-2xl backdrop-blur-md max-w-sm w-full text-center
            ${feedback.isCorrect ? 'bg-primary/95 border border-primary/50' : 'bg-destructive/95 border border-destructive/50'}
          `}>
            <div className="text-6xl mb-2 drop-shadow-lg">
              {feedback.isCorrect ? '✨' : '❌'}
            </div>
            <h3 className="font-display font-bold text-3xl text-white drop-shadow-md mb-2">
              {feedback.points > 0 ? `+${feedback.points}` : feedback.points}
            </h3>
            <p className="font-sans font-bold text-lg text-white/90">
              {feedback.isCorrect 
                ? feedback.item.funFact 
                : feedback.item.wrongReason || 'Oops! Try again next time.'}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
