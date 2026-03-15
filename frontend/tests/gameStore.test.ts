import { describe, it, expect, beforeEach } from 'vitest';
import { setActivePinia, createPinia } from 'pinia';
import { useGameStore } from '../src/stores/gameStore';

describe('Game Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  describe('Game Initialization', () => {
    it('should initialize with default values', () => {
      const store = useGameStore();

      expect(store.status).toBe('idle');
      expect(store.score).toBe(0);
      expect(store.highScore).toBe(0);
      expect(store.level).toBe('medium');
      expect(store.snake.body).toHaveLength(0);
    });

    it('should initialize game canvas correctly', () => {
      const store = useGameStore();
      store.initGame(400, 20, 150);

      expect(store.gridSize).toBe(20);
      expect(store.cellCount).toBe(20);
      expect(store.gameSpeed).toBe(150);
    });
  });

  describe('Game Start', () => {
    it('should start game with player name', () => {
      const store = useGameStore();
      store.initGame(400, 20, 150);

      store.startGame('TestPlayer');

      expect(store.status).toBe('playing');
      expect(store.playerName).toBe('TestPlayer');
      expect(store.score).toBe(0);
      expect(store.duration).toBe(0);
      expect(store.snake.body.length).toBeGreaterThan(0);
    });
  });

  describe('Direction Change', () => {
    beforeEach(() => {
      const store = useGameStore();
      store.initGame(400, 20, 150);
      store.startGame('TestPlayer');
    });

    it('should change direction to up', () => {
      const store = useGameStore();
      store.changeDirection('up');

      expect(store.snake.nextDirection).toBe('up');
    });

    it('should prevent 180 degree turns', () => {
      const store = useGameStore();
      store.snake.direction = 'right';

      store.changeDirection('left');

      expect(store.snake.nextDirection).toBe('right');
    });

    it('should allow perpendicular direction changes', () => {
      const store = useGameStore();
      store.snake.direction = 'right';

      store.changeDirection('up');

      expect(store.snake.nextDirection).toBe('up');
    });
  });

  describe('Game Pause and Resume', () => {
    beforeEach(() => {
      const store = useGameStore();
      store.initGame(400, 20, 150);
      store.startGame('TestPlayer');
    });

    it('should pause the game', () => {
      const store = useGameStore();
      store.pauseGame();

      expect(store.status).toBe('paused');
    });

    it('should resume the game', () => {
      const store = useGameStore();
      store.pauseGame();
      store.resumeGame();

      expect(store.status).toBe('playing');
    });

    it('should not pause game if not playing', () => {
      const store = useGameStore();
      store.quitGame();
      store.pauseGame();

      expect(store.status).toBe('idle');
    });
  });

  describe('Game Restart', () => {
    beforeEach(() => {
      const store = useGameStore();
      store.initGame(400, 20, 150);
      store.startGame('TestPlayer');
    });

    it('should restart game with same player', () => {
      const store = useGameStore();

      // 增加一些分数
      store.score = 100;
      store.duration = 30;

      store.restartGame();

      expect(store.status).toBe('playing');
      expect(store.score).toBe(0);
      expect(store.duration).toBe(0);
      expect(store.playerName).toBe('TestPlayer');
    });
  });

  describe('Game Quit', () => {
    beforeEach(() => {
      const store = useGameStore();
      store.initGame(400, 20, 150);
      store.startGame('TestPlayer');
    });

    it('should quit game and reset state', () => {
      const store = useGameStore();

      store.score = 100;
      store.duration = 30;

      store.quitGame();

      expect(store.status).toBe('idle');
      expect(store.score).toBe(0);
      expect(store.duration).toBe(0);
    });
  });

  describe('Settings', () => {
    it('should update settings', () => {
      const store = useGameStore();

      store.updateSettings({
        theme: 'light',
        soundEnabled: false,
      });

      expect(store.settings.theme).toBe('light');
      expect(store.settings.soundEnabled).toBe(false);
      expect(store.settings.difficulty).toBe('medium'); // 保持原有值
    });
  });

  describe('Cleanup', () => {
    it('should cleanup game intervals', () => {
      const store = useGameStore();
      store.initGame(400, 20, 150);
      store.startGame('TestPlayer');

      store.cleanup();

      expect(store.status).toBe('idle');
    });
  });
});
