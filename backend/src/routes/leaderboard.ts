import { Router, Request, Response } from 'express';
import { GameModel } from '../models/GameModel.js';
import { asyncHandler, AppError } from '../middleware/errorHandler.js';

const router = Router();

/**
 * @route   GET /api/leaderboard
 * @desc    获取排行榜
 * @access  Public
 */
router.get(
  '/',
  asyncHandler(async (req: Request, res: Response) => {
    const level = req.query.level as string;
    const limit = parseInt(req.query.limit as string) || 10;

    // 验证level参数
    if (level && !['easy', 'medium', 'hard'].includes(level)) {
      throw new AppError('难度参数必须是 easy, medium 或 hard', 400);
    }

    // 验证limit参数
    if (limit < 1 || limit > 100) {
      throw new AppError('limit参数必须在1-100之间', 400);
    }

    const leaderboard = await GameModel.getLeaderboard(level, limit);

    res.status(200).json({
      success: true,
      message: '获取排行榜成功',
      data: leaderboard,
      count: leaderboard.length,
    });
  })
);

/**
 * @route   GET /api/leaderboard/top
 * @desc    获取排行榜前N名（简化接口）
 * @access  Public
 */
router.get(
  '/top',
  asyncHandler(async (req: Request, res: Response) => {
    const count = parseInt(req.query.count as string) || 10;

    if (count < 1 || count > 50) {
      throw new AppError('count参数必须在1-50之间', 400);
    }

    const leaderboard = await GameModel.getLeaderboard(undefined, count);

    res.status(200).json({
      success: true,
      message: '获取排行榜成功',
      data: leaderboard,
      count: leaderboard.length,
    });
  })
);

export { router as leaderboardRoutes };
