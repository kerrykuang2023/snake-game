import { Request, Response, NextFunction } from 'express';
import gameService from '../services/gameService';
import { ValidationError } from '../middleware/errorHandler';
import type { CreateGameRequest, GetLeaderboardQuery, ApiResponse } from '../types';

export const gameController = {
  // 创建游戏记录
  async createGameRecord(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const gameData: CreateGameRequest = req.body;
      const result = await gameService.createGameRecord(gameData);

      const response: ApiResponse = {
        success: true,
        data: result
      };

      res.status(201).json(response);
    } catch (error) {
      next(error);
    }
  },

  // 获取排行榜
  async getLeaderboard(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const {
        limit = 10,
        level,
        playerName
      } = req.query as GetLeaderboardQuery;

      const limitNum = Math.min(Number(limit) || 10, 100); // 限制最多100条
      const result = await gameService.getLeaderboard(
        limitNum,
        level as string,
        playerName as string
      );

      const response: ApiResponse = {
        success: true,
        data: result
      };

      res.json(response);
    } catch (error) {
      next(error);
    }
  },

  // 获取玩家最高分
  async getPlayerHighScore(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const { playerName } = req.params;

      if (!playerName) {
        throw new ValidationError('玩家名称不能为空');
      }

      const result = await gameService.getPlayerHighScore(playerName);

      const response: ApiResponse = {
        success: true,
        data: result
      };

      res.json(response);
    } catch (error) {
      next(error);
    }
  },

  // 获取玩家游戏历史
  async getPlayerHistory(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const { playerName } = req.params;
      const { limit = 10 } = req.query;

      if (!playerName) {
        throw new ValidationError('玩家名称不能为空');
      }

      const limitNum = Math.min(Number(limit) || 10, 50);
      const result = await gameService.getPlayerHistory(playerName, limitNum);

      const response: ApiResponse = {
        success: true,
        data: result
      };

      res.json(response);
    } catch (error) {
      next(error);
    }
  },

  // 获取游戏统计
  async getGameStats(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const result = await gameService.getGameStats();

      const response: ApiResponse = {
        success: true,
        data: result
      };

      res.json(response);
    } catch (error) {
      next(error);
    }
  },

  // 删除游戏记录
  async deleteGameRecord(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const { id } = req.params;
      await gameService.deleteGameRecord(Number(id));

      const response: ApiResponse = {
        success: true,
        data: { message: '删除成功' }
      };

      res.json(response);
    } catch (error) {
      next(error);
    }
  }
};

export default gameController;
