import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { CompostItem } from '@/data/compost-data';

interface DraggableCardProps {
  item: CompostItem;
}

export function DraggableCard({ item }: DraggableCardProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: item.id,
    data: item,
  });

  const style = {
    transform: CSS.Translate.toString(transform),
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`
        touch-none cursor-grab active:cursor-grabbing
        flex flex-col items-center justify-center
        w-36 h-36 sm:w-44 sm:h-44
        bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border-4 border-primary/20
        transition-shadow duration-200
        ${isDragging ? 'shadow-2xl ring-8 ring-primary/20 rotate-6 z-50 opacity-95 scale-110' : 'hover:-translate-y-2 hover:shadow-[0_15px_40px_rgb(0,0,0,0.15)]'}
      `}
    >
      <span className="text-6xl sm:text-7xl drop-shadow-md mb-2 pointer-events-none">
        {item.emoji}
      </span>
      <span className="font-display font-bold text-base sm:text-lg text-foreground text-center px-2 pointer-events-none leading-tight">
        {item.name}
      </span>
    </div>
  );
}
