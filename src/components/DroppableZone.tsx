import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { motion } from 'framer-motion';
import { ZoneType } from '@/store/game-store';

interface DroppableZoneProps {
  id: ZoneType;
  label: string;
  colorClass: string;
  icon: string;
  orientation?: 'vertical' | 'horizontal';
  className?: string;
}

export function DroppableZone({ id, label, colorClass, icon, orientation = 'vertical', className = '' }: DroppableZoneProps) {
  const { isOver, setNodeRef } = useDroppable({
    id,
  });

  return (
    <motion.div
      ref={setNodeRef}
      animate={{
        scale: isOver ? 1.02 : 1,
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`
        relative overflow-hidden rounded-3xl border-4 transition-all duration-200
        flex items-center justify-center gap-3 p-4
        ${orientation === 'vertical' ? 'flex-col' : 'flex-row'}
        ${isOver ? `brightness-110 shadow-xl border-white ring-4 ring-black/10` : 'border-transparent shadow-inner'}
        ${colorClass}
        ${className}
      `}
    >
      <div className="absolute inset-0 compost-pattern opacity-10 pointer-events-none mix-blend-overlay" />
      
      {isOver && (
        <div className="absolute inset-0 bg-white/20 pointer-events-none animate-pulse" />
      )}

      <span className="text-4xl sm:text-5xl drop-shadow-md z-10">{icon}</span>
      <span className="font-display font-bold text-xl sm:text-2xl text-white tracking-wide text-center drop-shadow-md z-10 leading-tight">
        {label}
      </span>
    </motion.div>
  );
}
