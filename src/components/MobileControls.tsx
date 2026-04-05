'use client';

import { useEffect, useState } from 'react';

interface MobileControlsProps {
  onMoveLeft: () => void;
  onMoveRight: () => void;
  onMoveDown: () => void;
  onRotate: () => void;
  onDrop: () => void;
  disabled: boolean;
}

export default function MobileControls({
  onMoveLeft,
  onMoveRight,
  onMoveDown,
  onRotate,
  onDrop,
  disabled,
}: MobileControlsProps) {
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (!isMobile) return null;

  const buttonClass = `
    flex items-center justify-center
    w-16 h-16 
    bg-gradient-to-br from-purple-600/80 to-blue-600/80 
    hover:from-purple-700/90 hover:to-blue-700/90
    border-2 border-purple-400/50
    rounded-xl
    text-white text-2xl font-bold
    shadow-lg shadow-purple-500/50
    active:scale-95
    transition-all duration-100
    disabled:opacity-30 disabled:cursor-not-allowed
  `;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/95 to-transparent p-4 pb-8">
      <div className="max-w-md mx-auto">
        <div className="flex justify-center gap-3 mb-3">
          <button
            onClick={onRotate}
            disabled={disabled}
            className={buttonClass}
            aria-label="Rotate"
          >
            ↻
          </button>
          <button
            onClick={onDrop}
            disabled={disabled}
            className={buttonClass}
            aria-label="Drop"
          >
            ↓↓
          </button>
        </div>
        
        <div className="flex justify-center gap-3">
          <button
            onClick={onMoveLeft}
            disabled={disabled}
            className={buttonClass}
            aria-label="Move Left"
          >
            ←
          </button>
          <button
            onClick={onMoveDown}
            disabled={disabled}
            className={buttonClass}
            aria-label="Move Down"
          >
            ↓
          </button>
          <button
            onClick={onMoveRight}
            disabled={disabled}
            className={buttonClass}
            aria-label="Move Right"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
