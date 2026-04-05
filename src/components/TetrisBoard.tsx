'use client';

import type { Tetromino } from '@/app/types/tetris';

interface TetrisBoardProps {
  board: (string | null)[][];
  currentPiece: Tetromino | null;
}

export default function TetrisBoard({ board, currentPiece }: TetrisBoardProps) {
  const renderBoard = (): JSX.Element[] => {
    const displayBoard: (string | null)[][] = board.map(row => [...row]);

    if (currentPiece) {
      for (let y = 0; y < currentPiece.shape.length; y++) {
        for (let x = 0; x < currentPiece.shape[y].length; x++) {
          if (currentPiece.shape[y][x]) {
            const boardY: number = currentPiece.position.y + y;
            const boardX: number = currentPiece.position.x + x;
            if (boardY >= 0 && boardY < board.length && boardX >= 0 && boardX < board[0].length) {
              displayBoard[boardY][boardX] = currentPiece.color;
            }
          }
        }
      }
    }

    return displayBoard.map((row, y) => (
      <div key={y} className="flex">
        {row.map((cell, x) => (
          <div
            key={`${y}-${x}`}
            className={`
              w-7 h-7 border border-purple-900/30
              ${cell ? 'shadow-lg' : 'bg-black/40'}
              transition-all duration-100
            `}
            style={{
              backgroundColor: cell || 'transparent',
              boxShadow: cell ? `0 0 10px ${cell}, inset 0 0 5px rgba(255,255,255,0.2)` : 'none',
            }}
          />
        ))}
      </div>
    ));
  };

  return (
    <div className="inline-block bg-gradient-to-br from-purple-900/20 to-blue-900/20 p-4 rounded-2xl border-2 border-purple-500/30 shadow-2xl">
      {renderBoard()}
    </div>
  );
}
