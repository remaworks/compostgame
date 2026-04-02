import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { CompostItem, Category, generateLevelPool } from '../data/compost-data';

export type GameStatus = 'idle' | 'playing' | 'level_complete' | 'finished';
export type Level = 1 | 2 | 3;
export type ZoneType = 'compost' | 'trash' | 'brown' | 'green' | 'moisture';

export interface DropResult {
  item: CompostItem;
  zone: ZoneType;
  isCorrect: boolean;
  points: number;
}

interface GameContextType {
  playerName: string;
  setPlayerName: (name: string) => void;
  status: GameStatus;
  currentLevel: Level;
  score: number;
  timeLeft: number;
  items: CompostItem[];
  currentItemIndex: number;
  history: DropResult[];
  startGame: () => void;
  nextLevel: () => void;
  handleDrop: (item: CompostItem, zone: ZoneType) => DropResult;
  resetGame: () => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

const LEVEL_CONFIG = {
  1: { time: 60 },
  2: { time: 50 },
  3: { time: 45 },
};

export function GameProvider({ children }: { children: ReactNode }) {
  const [playerName, setPlayerName] = useState('');
  const [status, setStatus] = useState<GameStatus>('idle');
  const [currentLevel, setCurrentLevel] = useState<Level>(1);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [items, setItems] = useState<CompostItem[]>([]);
  const [currentItemIndex, setCurrentItemIndex] = useState(0);
  const [history, setHistory] = useState<DropResult[]>([]);
  // Ref-based guard: tracks the last item index that was actually processed.
  // This prevents double-scoring if handleDrop is somehow called twice for the same item.
  const lastProcessedIndexRef = React.useRef(-1);

  useEffect(() => {
    let timer: number;
    if (status === 'playing' && timeLeft > 0) {
      timer = window.setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    } else if (timeLeft === 0 && status === 'playing') {
      endLevel();
    }
    return () => clearInterval(timer);
  }, [status, timeLeft]);

  const initLevel = (level: Level) => {
    lastProcessedIndexRef.current = -1;
    setCurrentLevel(level);
    setItems(generateLevelPool(level));
    setCurrentItemIndex(0);
    setTimeLeft(LEVEL_CONFIG[level].time);
    setStatus('playing');
  };

  const startGame = () => {
    setScore(0);
    setHistory([]);
    initLevel(1);
  };

  const nextLevel = () => {
    if (currentLevel < 3) {
      initLevel((currentLevel + 1) as Level);
    } else {
      setStatus('finished');
    }
  };

  const endLevel = () => {
    if (currentLevel === 3) {
      setStatus('finished');
    } else {
      setStatus('level_complete');
    }
  };

  const isCorrectDrop = (item: CompostItem, zone: ZoneType, level: Level): boolean => {
    if (level === 1) {
      // Level 1: Just Compost vs Trash
      if (zone === 'compost') return item.category !== 'trash';
      if (zone === 'trash') return item.category === 'trash';
      return false;
    } else if (level === 2) {
      // Level 2: Strict layer matching (brown, green, moisture)
      return item.category === zone;
    } else {
      // Level 3: Strict layer matching + trash
      return item.category === zone;
    }
  };

  const handleDrop = (item: CompostItem, zone: ZoneType): DropResult => {
    // Guard: if this index was already processed, ignore the call entirely
    if (lastProcessedIndexRef.current === currentItemIndex) {
      return { item, zone, isCorrect: false, points: 0 };
    }
    lastProcessedIndexRef.current = currentItemIndex;

    const isCorrect = isCorrectDrop(item, zone, currentLevel);
    const points = isCorrect ? 10 : -5;
    
    setScore((prev) => Math.max(0, prev + points));
    
    const result = { item, zone, isCorrect, points };
    setHistory((prev) => [...prev, result]);

    if (currentItemIndex < items.length - 1) {
      setCurrentItemIndex((prev) => prev + 1);
    } else {
      endLevel();
    }

    return result;
  };

  const resetGame = () => {
    setStatus('idle');
    setScore(0);
    setHistory([]);
    setCurrentLevel(1);
  };

  return (
    <GameContext.Provider
      value={{
        playerName,
        setPlayerName,
        status,
        currentLevel,
        score,
        timeLeft,
        items,
        currentItemIndex,
        history,
        startGame,
        nextLevel,
        handleDrop,
        resetGame,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}
