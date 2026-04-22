import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Play, Pause, RotateCcw } from 'lucide-react';
import { Point, Direction, GameStatus, GameState } from '../types';
import { GAME_CONFIG } from '../constants';

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState<GameState>({
    snake: GAME_CONFIG.INITIAL_SNAKE,
    food: { x: 5, y: 5 },
    direction: Direction.UP,
    score: 0,
    status: GameStatus.IDLE,
    highScore: 0,
  });

  const [nextDirection, setNextDirection] = useState<Direction>(Direction.UP);

  const generateFood = useCallback((snake: Point[]): Point => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GAME_CONFIG.GRID_SIZE),
        y: Math.floor(Math.random() * GAME_CONFIG.GRID_SIZE),
      };
      if (!snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setGameState(prev => ({
      ...prev,
      snake: GAME_CONFIG.INITIAL_SNAKE,
      food: generateFood(GAME_CONFIG.INITIAL_SNAKE),
      direction: Direction.UP,
      score: 0,
      status: GameStatus.PLAYING,
    }));
    setNextDirection(Direction.UP);
  };

  const togglePause = () => {
    setGameState(prev => ({
      ...prev,
      status: prev.status === GameStatus.PLAYING ? GameStatus.PAUSED : GameStatus.PLAYING,
    }));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (gameState.direction !== Direction.DOWN) setNextDirection(Direction.UP);
          break;
        case 'ArrowDown':
          if (gameState.direction !== Direction.UP) setNextDirection(Direction.DOWN);
          break;
        case 'ArrowLeft':
          if (gameState.direction !== Direction.RIGHT) setNextDirection(Direction.LEFT);
          break;
        case 'ArrowRight':
          if (gameState.direction !== Direction.LEFT) setNextDirection(Direction.RIGHT);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState.direction]);

  useEffect(() => {
    if (gameState.status !== GameStatus.PLAYING) return;

    const moveSnake = () => {
      setGameState(prev => {
        const head = prev.snake[0];
        const newDirection = nextDirection;
        const newHead = { ...head };

        switch (newDirection) {
          case Direction.UP: newHead.y -= 1; break;
          case Direction.DOWN: newHead.y += 1; break;
          case Direction.LEFT: newHead.x -= 1; break;
          case Direction.RIGHT: newHead.x += 1; break;
        }

        // Collision Check
        if (
          newHead.x < 0 || newHead.x >= GAME_CONFIG.GRID_SIZE ||
          newHead.y < 0 || newHead.y >= GAME_CONFIG.GRID_SIZE ||
          prev.snake.some(s => s.x === newHead.x && s.y === newHead.y)
        ) {
          return {
            ...prev,
            status: GameStatus.GAME_OVER,
            highScore: Math.max(prev.highScore, prev.score),
          };
        }

        const newSnake = [newHead, ...prev.snake];
        let newScore = prev.score;
        let newFood = prev.food;

        // Food Check
        if (newHead.x === prev.food.x && newHead.y === prev.food.y) {
          newScore += 10;
          newFood = generateFood(newSnake);
        } else {
          newSnake.pop();
        }

        return {
          ...prev,
          snake: newSnake,
          food: newFood,
          score: newScore,
          direction: newDirection,
        };
      });
    };

    const interval = setInterval(moveSnake, GAME_CONFIG.SPEED);
    return () => clearInterval(interval);
  }, [gameState.status, nextDirection, generateFood]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = canvas.width / GAME_CONFIG.GRID_SIZE;

    // Clear
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Grid (Subtle)
    ctx.strokeStyle = '#1a1a1a';
    ctx.lineWidth = 0.5;
    for (let i = 0; i < GAME_CONFIG.GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * size, 0);
      ctx.lineTo(i * size, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * size);
      ctx.lineTo(canvas.width, i * size);
      ctx.stroke();
    }

    // Draw Food
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#ff4e00';
    ctx.fillStyle = '#ff4e00';
    ctx.beginPath();
    ctx.arc(
      gameState.food.x * size + size / 2,
      gameState.food.y * size + size / 2,
      size / 2.5,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // Draw Snake
    gameState.snake.forEach((segment, i) => {
      ctx.shadowBlur = i === 0 ? 20 : 10;
      ctx.shadowColor = '#39ff14';
      ctx.fillStyle = i === 0 ? '#39ff14' : 'rgba(57, 255, 20, 0.6)';
      
      const x = segment.x * size;
      const y = segment.y * size;
      const pad = 1;
      
      // Rounded snake
      ctx.beginPath();
      ctx.roundRect(x + pad, y + pad, size - pad * 2, size - pad * 2, 4);
      ctx.fill();
    });

    ctx.shadowBlur = 0;
  }, [gameState]);

  return (
    <div className="flex flex-col items-center gap-6 p-8 bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl neon-glow-lime/10">
      <div className="flex justify-between w-full max-w-[400px]">
        <div className="flex flex-col items-start">
          <span className="text-xs uppercase tracking-widest text-white/40 mb-1">Score</span>
          <span className="text-3xl font-bold font-mono text-neon-lime">{gameState.score}</span>
        </div>
        <div className="flex flex-col items-end text-right">
          <span className="text-xs uppercase tracking-widest text-white/40 mb-1">High Score</span>
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 text-neon-yellow" />
            <span className="text-2xl font-bold font-mono text-white/80">{gameState.highScore}</span>
          </div>
        </div>
      </div>

      <div className="relative group">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="rounded-xl ring-1 ring-white/10 shadow-2xl transition-all duration-500 group-hover:ring-neon-lime/30"
        />
        
        <AnimatePresence>
          {(gameState.status === GameStatus.IDLE || gameState.status === GameStatus.GAME_OVER) && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm rounded-xl z-10"
            >
              {gameState.status === GameStatus.GAME_OVER && (
                <motion.span
                  initial={{ y: -20 }}
                  animate={{ y: 0 }}
                  className="text-4xl font-black text-neon-pink mb-6 tracking-tighter"
                >
                  SYSTEM FAILURE
                </motion.span>
              )}
              <button
                onClick={resetGame}
                className="flex items-center gap-3 px-8 py-4 bg-neon-lime text-black font-bold rounded-full hover:scale-105 active:scale-95 transition-transform shadow-[0_0_20px_rgba(57,255,20,0.4)]"
              >
                <Play className="w-5 h-5 fill-current" />
                {gameState.status === GameStatus.GAME_OVER ? 'REBOOT' : 'INITIALIZE'}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex gap-4">
        {gameState.status === GameStatus.PLAYING || gameState.status === GameStatus.PAUSED ? (
          <>
            <button
              onClick={togglePause}
              className="p-4 rounded-full bg-white/5 hover:bg-white/10 ring-1 ring-white/10 transition-colors"
            >
              {gameState.status === GameStatus.PAUSED ? (
                <Play className="w-6 h-6 text-neon-cyan" />
              ) : (
                <Pause className="w-6 h-6 text-neon-pink" />
              )}
            </button>
            <button
              onClick={resetGame}
              className="p-4 rounded-full bg-white/5 hover:bg-white/10 ring-1 ring-white/10 transition-colors"
            >
              <RotateCcw className="w-6 h-6 text-white/60" />
            </button>
          </>
        ) : null}
      </div>
      
      <div className="text-[10px] uppercase tracking-widest text-white/20 font-mono">
        USE ARROW KEYS TO NAVIGATE
      </div>
    </div>
  );
}
