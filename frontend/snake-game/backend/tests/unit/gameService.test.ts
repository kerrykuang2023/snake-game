import { describe, it, expect, beforeEach, afterEach } from '@jest/globals';
import { GameService } from '../../src/services/gameService';
import { pool } from '../../src/models/database';

// Mock数据库
jest.mock('../../src/models/database', () => ({
  pool: {
    execute: jest.fn()
  },
  query: jest.fn(),
  insert: jest.fn(),
  update: jest.fn(),
  remove: jest.fn(),
  testConnection: jest.fn()
}));

describe('GameService', () => {
  let gameService: GameService;
  const mockedQuery = jest.mocked(query);
  const mockedInsert = jest.mocked(insert);

  beforeEach(() => {
    gameService = new GameService();
    jest.clearAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('createGameRecord', () => {
    it('应该成功创建游戏记录', async () => {
      const gameData = {
        playerName: 'TestPlayer',
        score: 100,
        level: 'medium' as const,
        duration: 120
      };

      const mockResult = { insertId: 1, affectedRows: 1 };
      (insert as jest.Mock).mockResolvedValue(mockResult);

      const result = await gameService.createGameRecord(gameData);

      expect(insert).toHaveBeenCalledWith(
        expect.stringContaining('INSERT INTO games'),
        [gameData.playerName, gameData.score, gameData.level, gameData.duration]
      );
      expect(result).toEqual({
        ...gameData,
        id: mockResult.insertId
      });
    });

    it('应该拒绝玩家名称太短的游戏记录', async () => {
      const gameData = {
        playerName: 'A',
        score: 100,
        level: 'medium' as const,
        duration: 120
      };

      await expect(gameService.createGameRecord(gameData)).rejects.toThrow('玩家名称至少需要2个字符');
    });

    it('应该拒绝玩家名称太长的游戏记录', async () => {
      const gameData = {
        playerName: 'A'.repeat(51),
        score: 100,
        level: 'medium' as const,
        duration: 120
      };

      await expect(gameService.createGameRecord(gameData)).rejects.toThrow('玩家名称不能超过50个字符');
    });

    it('应该拒绝负分数的游戏记录', async () => {
      const gameData = {
        playerName: 'TestPlayer',
        score: -100,
        level: 'medium' as const,
        duration: 120
      };

      await expect(gameService.createGameRecord(gameData)).rejects.toThrow('分数不能为负数');
    });

    it('应该拒绝无效难度的游戏记录', async () => {
      const gameData = {
        playerName: 'TestPlayer',
        score: 100,
        level: 'invalid' as any,
        duration: 120
      };

      await expect(gameService.createGameRecord(gameData)).rejects.toThrow('无效的游戏难度');
    });

    it('应该拒绝包含特殊字符的玩家名称', async () => {
      const gameData = {
        playerName: 'Test@Player',
        score: 100,
        level: 'medium' as const,
        duration: 120
      };

      await expect(gameService.createGameRecord(gameData)).rejects.toThrow('玩家名称只能包含字母、数字、下划线和中文字符');
    });

    it('应该接受包含中文字符的玩家名称', async () => {
      const gameData = {
        playerName: '测试玩家',
        score: 100,
        level: 'medium' as const,
        duration: 120
      };

      const mockResult = { insertId: 1, affectedRows: 1 };
      (insert as jest.Mock).mockResolvedValue(mockResult);

      const result = await gameService.createGameRecord(gameData);

      expect(result.playerName).toBe('测试玩家');
    });
  });

  describe('getLeaderboard', () => {
    it('应该成功获取排行榜', async () => {
      const mockRecords = [
        { id: 1, playerName: 'Player1', score: 500, level: 'medium', duration: 300, rank: 1 },
        { id: 2, playerName: 'Player2', score: 400, level: 'medium', duration: 250, rank: 2 }
      ];

      (query as jest.Mock).mockResolvedValue(mockRecords);

      const result = await gameService.getLeaderboard(10);

      expect(query).toHaveBeenCalledWith(
        expect.stringContaining('SELECT'),
        expect.arrayContaining([10])
      );
      expect(result).toEqual(mockRecords);
    });

    it('应该支持按难度筛选排行榜', async () => {
      const mockRecords = [
        { id: 1, playerName: 'Player1', score: 500, level: 'hard', duration: 300, rank: 1 }
      ];

      (query as jest.Mock).mockResolvedValue(mockRecords);

      await gameService.getLeaderboard(10, 'hard');

      expect(query).toHaveBeenCalledWith(
        expect.stringContaining('level = ?'),
        expect.arrayContaining(['hard', 10])
      );
    });

    it('应该支持按玩家名称筛选排行榜', async () => {
      const mockRecords = [
        { id: 1, playerName: 'TestPlayer', score: 500, level: 'medium', duration: 300, rank: 1 }
      ];

      (query as jest.Mock).mockResolvedValue(mockRecords);

      await gameService.getLeaderboard(10, undefined, 'TestPlayer');

      expect(query).toHaveBeenCalledWith(
        expect.stringContaining('player_name = ?'),
        expect.arrayContaining(['TestPlayer', 10])
      );
    });
  });

  describe('getPlayerHighScore', () => {
    it('应该成功获取玩家最高分', async () => {
      const mockResult = [
        { highScore: 500, gamesPlayed: 10 }
      ];

      (query as jest.Mock).mockResolvedValue(mockResult);

      const result = await gameService.getPlayerHighScore('TestPlayer');

      expect(result).toEqual({
        highScore: 500,
        gamesPlayed: 10
      });
    });

    it('应该为新玩家返回0分', async () => {
      (query as jest.Mock).mockResolvedValue([]);

      const result = await gameService.getPlayerHighScore('NewPlayer');

      expect(result).toEqual({
        highScore: 0,
        gamesPlayed: 0
      });
    });
  });

  describe('getPlayerHistory', () => {
    it('应该成功获取玩家游戏历史', async () => {
      const mockHistory = [
        {
          id: 1,
          playerName: 'TestPlayer',
          score: 100,
          level: 'medium',
          duration: 120,
          createdAt: new Date('2024-03-14')
        }
      ];

      (query as jest.Mock).mockResolvedValue(mockHistory);

      const result = await gameService.getPlayerHistory('TestPlayer', 10);

      expect(query).toHaveBeenCalledWith(
        expect.stringContaining('SELECT'),
        expect.arrayContaining(['TestPlayer', 10])
      );
      expect(result).toEqual(mockHistory);
    });
  });

  describe('deleteGameRecord', () => {
    it('应该成功删除游戏记录', async () => {
      const mockResult = { affectedRows: 1 };
      (insert as jest.Mock).mockResolvedValue(mockResult);

      const result = await gameService.deleteGameRecord(1);

      expect(result).toBe(true);
      expect(insert).toHaveBeenCalledWith(
        expect.stringContaining('DELETE FROM games'),
        [1]
      );
    });

    it('应该拒绝删除不存在的记录', async () => {
      const mockResult = { affectedRows: 0 };
      (insert as jest.Mock).mockResolvedValue(mockResult);

      await expect(gameService.deleteGameRecord(999)).rejects.toThrow('游戏记录不存在');
    });
  });

  describe('getGameStats', () => {
    it('应该成功获取游戏统计信息', async () => {
      const mockStats = [
        {
          totalGames: 100,
          totalPlayers: 50,
          averageScore: 250.5,
          highestScore: 500
        }
      ];

      (query as jest.Mock).mockResolvedValue(mockStats);

      const result = await gameService.getGameStats();

      expect(result).toEqual({
        totalGames: 100,
        totalPlayers: 50,
        averageScore: 251,
        highestScore: 500
      });
    });

    it('应该处理空数据库的统计信���', async () => {
      const mockStats = [
        {
          totalGames: null,
          totalPlayers: null,
          averageScore: null,
          highestScore: null
        }
      ];

      (query as jest.Mock).mockResolvedValue(mockStats);

      const result = await gameService.getGameStats();

      expect(result).toEqual({
        totalGames: 0,
        totalPlayers: 0,
        averageScore: 0,
        highestScore: 0
      });
    });
  });
});
