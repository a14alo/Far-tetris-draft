'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import TetrisBoard from './TetrisBoard';
import MobileControls from './MobileControls';
import type { GameState, Tetromino } from '@/app/types/tetris';
import {
  createEmptyBoard,
  createRandomTetromino,
  rotateTetromino,
  checkCollision,
  mergePieceToBoard,
  clearLines,
  calculateScore,
  calculateLevel,
  getDropSpeed,
} from '@/lib/tetris';

export default function TetrisGame() {
  const [gameState, setGameState] = useState<GameState>({
    board: createEmptyBoard(),
    currentPiece: null,
    nextPiece: null,
    score: 0,
    level: 1,
    linesCleared: 0,
    gameOver: false,
    isPaused: false,
  });

  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const startGame = useCallback(() => {
    const firstPiece: Tetromino = createRandomTetromino();
    const secondPiece: Tetromino = createRandomTetromino();
    
    setGameState({
      board: createEmptyBoard(),
      currentPiece: firstPiece,
      nextPiece: secondPiece,
      score: 0,
      level: 1,
      linesCleared: 0,
      gameOver: false,
      isPaused: false,
    });
  }, []);

  const moveDown = useCallback(() => {
    setGameState((prev) => {
      if (!prev.currentPiece || prev.gameOver || prev.isPaused) return prev;

      if (!checkCollision(prev.board, prev.currentPiece, 0, 1)) {
        return {
          ...prev,
          currentPiece: {
            ...prev.currentPiece,
            position: { ...prev.currentPiece.position, y: prev.currentPiece.position.y + 1 },
          },
        };
      }

      const mergedBoard: (string | null)[][] = mergePieceToBoard(prev.board, prev.currentPiece);
      const { newBoard, linesCleared } = clearLines(mergedBoard);
      const newTotalLines: number = prev.linesCleared + linesCleared;
      const newLevel: number = calculateLevel(newTotalLines);
      const newScore: number = prev.score + calculateScore(linesCleared, prev.level);

      const nextPiece: Tetromino = prev.nextPiece || createRandomTetromino();
      const newNextPiece: Tetromino = createRandomTetromino();

      if (checkCollision(newBoard, nextPiece, 0, 0)) {
        return { ...prev, board: mergedBoard, gameOver: true };
      }

      return {
        ...prev,
        board: newBoard,
        currentPiece: nextPiece,
        nextPiece: newNextPiece,
        score: newScore,
        level: newLevel,
        linesCleared: newTotalLines,
      };
    });
  }, []);

  const moveLeft = useCallback(() => {
    setGameState((prev) => {
      if (!prev.currentPiece || prev.gameOver || prev.isPaused) return prev;
      if (!checkCollision(prev.board, prev.currentPiece, -1, 0)) {
        return {
          ...prev,
          currentPiece: {
            ...prev.currentPiece,
            position: { ...prev.currentPiece.position, x: prev.currentPiece.position.x - 1 },
          },
        };
      }
      return prev;
    });
  }, []);

  const moveRight = useCallback(() => {
    setGameState((prev) => {
      if (!prev.currentPiece || prev.gameOver || prev.isPaused) return prev;
      if (!checkCollision(prev.board, prev.currentPiece, 1, 0)) {
        return {
          ...prev,
          currentPiece: {
            ...prev.currentPiece,
            position: { ...prev.currentPiece.position, x: prev.currentPiece.position.x + 1 },
          },
        };
      }
      return prev;
    });
  }, []);

  const rotate = useCallback(() => {
    setGameState((prev) => {
      if (!prev.currentPiece || prev.gameOver || prev.isPaused) return prev;
      const rotated: Tetromino = rotateTetromino(prev.currentPiece);
      if (!checkCollision(prev.board, rotated, 0, 0)) {
        return { ...prev, currentPiece: rotated };
      }
      return prev;
    });
  }, []);

  const hardDrop = useCallback(() => {
    setGameState((prev) => {
      if (!prev.currentPiece || prev.gameOver || prev.isPaused) return prev;

      let dropDistance: number = 0;
      while (!checkCollision(prev.board, prev.currentPiece, 0, dropDistance + 1)) {
        dropDistance++;
      }

      const droppedPiece: Tetromino = {
        ...prev.currentPiece,
        position: { ...prev.currentPiece.position, y: prev.currentPiece.position.y + dropDistance },
      };

      const mergedBoard: (string | null)[][] = mergePieceToBoard(prev.board, droppedPiece);
      const { newBoard, linesCleared } = clearLines(mergedBoard);
      const newTotalLines: number = prev.linesCleared + linesCleared;
      const newLevel: number = calculateLevel(newTotalLines);
      const newScore: number = prev.score + calculateScore(linesCleared, prev.level) + dropDistance * 2;

      const nextPiece: Tetromino = prev.nextPiece || createRandomTetromino();
      const newNextPiece: Tetromino = createRandomTetromino();

      if (checkCollision(newBoard, nextPiece, 0, 0)) {
        return { ...prev, board: mergedBoard, gameOver: true };
      }

      return {
        ...prev,
        board: newBoard,
        currentPiece: nextPiece,
        nextPiece: newNextPiece,
        score: newScore,
        level: newLevel,
        linesCleared: newTotalLines,
      };
    });
  }, []);

  const togglePause = useCallback(() => {
    setGameState((prev) => {
      if (prev.gameOver) return prev;
      return { ...prev, isPaused: !prev.isPaused };
    });
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameState.gameOver) return;

      switch (e.key) {
        case 'ArrowLeft':
        case 'a':
        case 'A':
          e.preventDefault();
          moveLeft();
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          e.preventDefault();
          moveRight();
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          e.preventDefault();
          moveDown();
          break;
        case 'ArrowUp':
        case 'w':
        case 'W':
        case ' ':
          e.preventDefault();
          rotate();
          break;
        case 'Enter':
          e.preventDefault();
          hardDrop();
          break;
        case 'p':
        case 'P':
        case 'Escape':
          e.preventDefault();
          togglePause();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [moveLeft, moveRight, moveDown, rotate, hardDrop, togglePause, gameState.gameOver]);

  useEffect(() => {
    if (gameState.gameOver || gameState.isPaused || !gameState.currentPiece) return;

    const speed: number = getDropSpeed(gameState.level);
    gameLoopRef.current = setInterval(() => {
      moveDown();
    }, speed);

    return () => {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
      }
    };
  }, [gameState.level, gameState.gameOver, gameState.isPaused, gameState.currentPiece, moveDown]);

  return (
    <div className="flex flex-col md:flex-row items-start justify-center gap-8 p-4 md:p-8 pb-32 md:pb-8">
      <div className="flex flex-col items-center gap-4">
        <TetrisBoard board={gameState.board} currentPiece={gameState.currentPiece} />
        
        {!gameState.currentPiece && !gameState.gameOver && (
          <button
            onClick={startGame}
            className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold rounded-xl shadow-lg shadow-purple-500/50 transition-all transform hover:scale-105"
          >
            Start Game
          </button>
        )}

        {gameState.gameOver && (
          <div className="text-center space-y-4">
            <div className="text-3xl font-bold text-red-500 animate-pulse">Game Over!</div>
            <button
              onClick={startGame}
              className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold rounded-xl shadow-lg shadow-purple-500/50 transition-all transform hover:scale-105"
            >
              Play Again
            </button>
          </div>
        )}

        {gameState.isPaused && !gameState.gameOver && (
          <div className="text-2xl font-bold text-yellow-400 animate-pulse">Paused</div>
        )}
      </div>

      <div className="flex flex-col gap-4 w-full md:w-64">
        <div className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 p-6 rounded-2xl border-2 border-purple-500/30 shadow-xl">
          <h3 className="text-xl font-bold text-purple-300 mb-4">Stats</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-purple-400">Score:</span>
              <span className="text-white font-bold">{gameState.score}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-purple-400">Level:</span>
              <span className="text-white font-bold">{gameState.level}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-purple-400">Lines:</span>
              <span className="text-white font-bold">{gameState.linesCleared}</span>
            </div>
          </div>
        </div>

        {gameState.nextPiece && (
          <div className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 p-6 rounded-2xl border-2 border-purple-500/30 shadow-xl">
            <h3 className="text-xl font-bold text-purple-300 mb-4">Next</h3>
            <div className="flex justify-center">
              <div className="inline-block">
                {gameState.nextPiece.shape.map((row, y) => (
                  <div key={y} className="flex">
                    {row.map((cell, x) => (
                      <div
                        key={`${y}-${x}`}
                        className="w-6 h-6 border border-purple-900/30"
                        style={{
                          backgroundColor: cell ? gameState.nextPiece?.color : 'transparent',
                          boxShadow: cell ? `0 0 8px ${gameState.nextPiece?.color}` : 'none',
                        }}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="hidden md:block bg-gradient-to-br from-purple-900/40 to-blue-900/40 p-6 rounded-2xl border-2 border-purple-500/30 shadow-xl">
          <h3 className="text-xl font-bold text-purple-300 mb-4">Controls</h3>
          <div className="space-y-2 text-sm text-purple-300">
            <div className="flex justify-between">
              <span className="text-purple-400">Move:</span>
              <span className="text-white font-mono">← ↓ →</span>
            </div>
            <div className="flex justify-between">
              <span className="text-purple-400">Rotate:</span>
              <span className="text-white font-mono">↑ / Space</span>
            </div>
            <div className="flex justify-between">
              <span className="text-purple-400">Drop:</span>
              <span className="text-white font-mono">Enter</span>
            </div>
            <div className="flex justify-between">
              <span className="text-purple-400">Pause:</span>
              <span className="text-white font-mono">P / Esc</span>
            </div>
          </div>
        </div>
      </div>

      <MobileControls
        onMoveLeft={moveLeft}
        onMoveRight={moveRight}
        onMoveDown={moveDown}
        onRotate={rotate}
        onDrop={hardDrop}
        disabled={gameState.gameOver || gameState.isPaused || !gameState.currentPiece}
      />
    </div>
  );
}
