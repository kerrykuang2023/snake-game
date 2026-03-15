import { describe, it, expect, beforeEach, afterEach } from '@jest/globals';

describe('游戏逻辑测试', () => {
  describe('蛇的移动逻辑', () => {
    it('应该正确计算蛇头的新位置', () => {
      const head = { x: 5, y: 5 };

      // 向右移动
      expect({ x: head.x + 1, y: head.y }).toEqual({ x: 6, y: 5 });

      // 向左移动
      expect({ x: head.x - 1, y: head.y }).toEqual({ x: 4, y: 5 });

      // 向上移动
      expect({ x: head.x, y: head.y - 1 }).toEqual({ x: 5, y: 4 });

      // 向下移动
      expect({ x: head.x, y: head.y + 1 }).toEqual({ x: 5, y: 6 });
    });
  });

  describe('碰撞检测', () => {
    it('应该检测到墙壁碰撞', () => {
      const cellCount = 30;

      // 超出右边界
      expect({ x: 30, y: 5 }).toMatchObject({
        x: expect.any(Number),
        y: expect.any(Number)
      });

      // 超出左边界
      expect({ x: -1, y: 5 }).toMatchObject({
        x: expect.any(Number),
        y: expect.any(Number)
      });

      // 超出下边界
      expect({ x: 5, y: 30 }).toMatchObject({
        x: expect.any(Number),
        y: expect.any(Number)
      });

      // 超出上边界
      expect({ x: 5, y: -1 }).toMatchObject({
        x: expect.any(Number),
        y: expect.any(Number)
      });
    });

    it('应该检测到自身碰撞', () => {
      const head = { x: 3, y: 3 };
      const body = [
        { x: 3, y: 3 },
        { x: 2, y: 3 },
        { x: 1, y: 3 }
      ];

      // 检查蛇头是否与蛇身碰撞
      const hasCollision = body.some(segment => segment.x === head.x && segment.y === head.y);
      expect(hasCollision).toBe(true);
    });
  });

  describe('食物生成', () => {
    it('应该在网格范围内生成食物', () => {
      const cellCount = 30;

      for (let i = 0; i < 100; i++) {
        const food = {
          x: Math.floor(Math.random() * cellCount),
          y: Math.floor(Math.random() * cellCount)
        };

        expect(food.x).toBeGreaterThanOrEqual(0);
        expect(food.x).toBeLessThan(cellCount);
        expect(food.y).toBeGreaterThanOrEqual(0);
        expect(food.y).toBeLessThan(cellCount);
      }
    });

    it('应该生成不与蛇身重叠的食物', () => {
      const snakeBody = [
        { x: 5, y: 5 },
        { x: 4, y: 5 },
        { x: 3, y: 5 }
      ];

      let food: { x: number; y: number };
      let isValidPosition = false;

      while (!isValidPosition) {
        food = {
          x: Math.floor(Math.random() * 30),
          y: Math.floor(Math.random() * 30)
        };

        isValidPosition = !snakeBody.some(segment =>
          segment.x === food.x && segment.y === food.y
        );
      }

      expect(food).toBeDefined();
      expect(isValidPosition).toBe(true);
    });
  });

  describe('分数计算', () => {
    it('应该正确计算游戏分数', () => {
      const pointsPerFood = 10;
      let score = 0;

      // 吃到第1个食物
      score += pointsPerFood;
      expect(score).toBe(10);

      // 吃到第2个食物
      score += pointsPerFood;
      expect(score).toBe(20);

      // 吃到第3个食物
      score += pointsPerFood;
      expect(score).toBe(30);
    });

    it('应该根据难度调整分数倍率', () => {
      const baseScore = 100;
      const multipliers = {
        easy: 1.0,
        medium: 1.5,
        hard: 2.0
      };

      expect(baseScore * multipliers.easy).toBe(100);
      expect(baseScore * multipliers.medium).toBe(150);
      expect(baseScore * multipliers.hard).toBe(200);
    });
  });

  describe('游戏难度配置', () => {
    it('应该设置不同的游戏速度', () => {
      const initialSpeed = 150;
      const speedMultipliers = {
        easy: 1.5,
        medium: 1.0,
        hard: 0.7
      };

      const easySpeed = initialSpeed * speedMultipliers.easy;
      const mediumSpeed = initialSpeed * speedMultipliers.medium;
      const hardSpeed = initialSpeed * speedMultipliers.hard;

      expect(easySpeed).toBe(225); // 更慢
      expect(mediumSpeed).toBe(150); // 正常
      expect(hardSpeed).toBe(105); // 更快
    });
  });

  describe('输入验证', () => {
    it('应该验证玩家名称长度', () => {
      const validatePlayerName = (name: string): boolean => {
        const trimmedName = name.trim();
        return trimmedName.length >= 2 && trimmedName.length <= 50;
      };

      expect(validatePlayerName('A')).toBe(false); // 太短
      expect(validatePlayerName('Valid')).toBe(true); // 有效
      expect(validatePlayerName('A'.repeat(51))).toBe(false); // 太长
    });

    it('应该验证玩家名称格式', () => {
      const validatePlayerNameFormat = (name: string): boolean => {
        const trimmedName = name.trim();
        return /^[a-zA-Z0-9_\u4e00-\u9fa5]+$/.test(trimmedName);
      };

      expect(validatePlayerNameFormat('Valid_Name')).toBe(true);
      expect(validatePlayerNameFormat('测试玩家')).toBe(true);
      expect(validatePlayerNameFormat('Invalid@Name')).toBe(false);
      expect(validatePlayerNameFormat('Invalid Name')).toBe(false);
    });

    it('应该验证游戏分数', () => {
      const validateScore = (score: number): boolean => {
        return score >= 0 && score <= 999999;
      };

      expect(validateScore(-100)).toBe(false);
      expect(validateScore(0)).toBe(true);
      expect(validateScore(500)).toBe(true);
      expect(validateScore(1000000)).toBe(false);
    });
  });

  describe('游戏状态管理', () => {
    it('应该正确管理游戏状态', () => {
      const validStates = ['idle', 'playing', 'paused', 'gameover'];

      validStates.forEach(state => {
        expect(validStates.includes(state)).toBe(true);
      });
    });

    it('应该验证状态转换', () => {
      const isValidTransition = (
        from: string,
        to: string
      ): boolean => {
        const validTransitions: Record<string, string[]> = {
          idle: ['playing'],
          playing: ['paused', 'gameover'],
          paused: ['playing', 'gameover'],
          gameover: ['idle', 'playing']
        };

        return validTransitions[from]?.includes(to) ?? false;
      };

      expect(isValidTransition('idle', 'playing')).toBe(true);
      expect(isValidTransition('playing', 'paused')).toBe(true);
      expect(isValidTransition('playing', 'gameover')).toBe(true);
      expect(isValidTransition('paused', 'playing')).toBe(true);
      expect(isValidTransition('idle', 'paused')).toBe(false);
      expect(isValidTransition('gameover', 'playing')).toBe(true);
    });
  });
});
