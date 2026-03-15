import { describe, it, expect, beforeEach, vi } from 'vitest';
import { useGameState } from '../composables/useGameState';
import { ref, reactive } from 'vue';

// Mock Vue的响应式系统
vi.mock('vue', async () => {
  const actual = await vi.importActual<typeof import('vue')>('vue');
  return {
    ...actual,
    ref: vi.fn((val) => ({ value: val, __v_isRef: true })),
    reactive: vi.fn((obj) => obj),
    computed: vi.fn((fn) => ({ value: fn() })),
    onUnmounted: vi.fn()
  };
});

describe('useGameState', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('初始状态', () => {
    it('应该初始化为空闲状态', () => {
      const { gameState } = useGameState();

      expect(gameState.status).toBe('idle');
      expect(gameState.score).toBe(0);
      expect(gameState.level).toBe('medium');
    });

    it('应该有正确的初始蛇的位置', () => {
      const { gameState } = useGameState();

      expect(gameState.snake.body).toHaveLength(3);
      expect(gameState.snake.direction).toBe('right');
      expect(gameState.snake.nextDirection).toBe('right');
    });

    it('应该有正确的初始食物位置', () => {
      const { gameState } = useGameState();

      expect(gameState.food).toHaveProperty('x');
      expect(gameState.food).toHaveProperty('y');
      expect(gameState.food.x).toBeGreaterThanOrEqual(0);
      expect(gameState.food.x).toBeLessThan(gameState.cellCount);
    });
  });

  describe('游戏控制', () => {
    it('应该能够开始游戏', () => {
      const { gameState, startGame } = useGameState();

      startGame();

      expect(gameState.status).toBe('playing');
    });

    it('应该能够暂停游戏', () => {
      const { gameState, startGame, pauseGame } = useGameState();

      startGame();
      pauseGame();

      expect(gameState.status).toBe('paused');
    });

    it('应该能够继续游戏', () => {
      const { gameState, startGame, pauseGame, resumeGame } = useGameState();

      startGame();
      pauseGame();
      resumeGame();

      expect(gameState.status).toBe('playing');
    });

    it('应该能够结束游戏', () => {
      const { gameState, startGame, endGame } = useGameState();

      startGame();
      endGame();

      expect(gameState.status).toBe('gameover');
    });

    it('应该能够重置游戏', () => {
      const { gameState, startGame, resetGame } = useGameState();

      startGame();
      gameState.score = 100;
      resetGame();

      expect(gameState.status).toBe('idle');
      expect(gameState.score).toBe(0);
    });
  });

  describe('难度设置', () => {
    it('应该能够设置简单难度', () => {
      const { gameState, setDifficulty } = useGameState();

      setDifficulty('easy');

      expect(gameState.level).toBe('easy');
      expect(gameState.gameSpeed).toBeGreaterThan(gameState.gameSpeed);
    });

    it('应该能够设置中等难度', () => {
      const { gameState, setDifficulty } = useGameState();

      setDifficulty('medium');

      expect(gameState.level).toBe('medium');
    });

    it('应该能够设置困难难度', () => {
      const { gameState, setDifficulty } = useGameState();

      setDifficulty('hard');

      expect(gameState.level).toBe('hard');
      expect(gameState.gameSpeed).toBeLessThan(150);
    });
  });

  describe('方向控制', () => {
    it('应该能够更新蛇的方向', () => {
      const { gameState, updateDirection } = useGameState();

      updateDirection('up');

      expect(gameState.snake.nextDirection).toBe('up');
    });

    it('应该防止蛇掉头', () => {
      const { gameState, updateDirection } = useGameState();

      gameState.snake.direction = 'right';
      updateDirection('left');

      expect(gameState.snake.nextDirection).not.toBe('left');
    });

    it('应该支持WASD控制', () => {
      const { gameState, updateDirection } = useGameState();

      updateDirection('w');
      expect(gameState.snake.nextDirection).toBe('up');

      updateDirection('s');
      expect(gameState.snake.nextDirection).toBe('down');

      updateDirection('a');
      expect(gameState.snake.nextDirection).toBe('left');

      updateDirection('d');
      expect(gameState.snake.nextDirection).toBe('right');
    });
  });

  describe('食物生成', () => {
    it('应该在网格范围内生成食物', () => {
      const { gameState, generateFood } = useGameState();

      for (let i = 0; i < 100; i++) {
        const food = generateFood();

        expect(food.x).toBeGreaterThanOrEqual(0);
        expect(food.x).toBeLessThan(gameState.cellCount);
        expect(food.y).toBeGreaterThanOrEqual(0);
        expect(food.y).toBeLessThan(gameState.cellCount);
      }
    });

    it('应该生成不与蛇身重叠的食物', () => {
      const { gameState, generateFood } = useGameState();

      // 创建一个特定的蛇身
      gameState.snake.body = [
        { x: 10, y: 10 },
        { x: 9, y: 10 },
        { x: 8, y: 10 }
      ];

      const food = generateFood();

      const hasOverlap = gameState.snake.body.some(segment =>
        segment.x === food.x && segment.y === food.y
      );

      expect(hasOverlap).toBe(false);
    });
  });

  describe('计算属性', () => {
    it('shouldCanStart在空闲或结束时为true', () => {
      const { gameState, canStart } = useGameState();

      gameState.status = 'idle';
      expect(canStart.value).toBe(true);

      gameState.status = 'gameover';
      expect(canStart.value).toBe(true);

      gameState.status = 'playing';
      expect(canStart.value).toBe(false);
    });

    it('canPause在游戏进行中为true', () => {
      const { gameState, canPause } = useGameState();

      gameState.status = 'playing';
      expect(canPause.value).toBe(true);

      gameState.status = 'paused';
      expect(canPause.value).toBe(false);
    });

    it('canResume在暂停状态为true', () => {
      const { gameState, canResume } = useGameState();

      gameState.status = 'paused';
      expect(canResume.value).toBe(true);

      gameState.status = 'playing';
      expect(canResume.value).toBe(false);
    });
  });
});
