import { Router, Request, Response } from 'express';
import { GameModel } from '../models/GameModel.js';
import { SaveGameRequest, GetHighScoreRequest } from '../types/game.js';
import { asyncHandler, AppError } from '../middleware/errorHandler.js';
import { body } from 'express-validator';
import { validateRequest } from '../middleware/validator.js';

const router = Router();

/**
 * @route   POST /api/games
 * @desc    保存游戏记录
 * @access  Public
 */
router.post(
  '/',
  [
    body('playerName')
      .trim()
      .isLength({ min: 1, max: 50 })
      .withMessage('玩家名称必须在1-50个字符之间'),
    body('score')
      .isInt({ min: 0 })
      .withMessage('分数必须是非负整数'),
    body('level')
      .isIn(['easy', 'medium', 'hard'])
      .withMessage('难度必须是 easy, medium 或 hard'),
    body('duration')
      .isInt({ min: 0 })
      .withMessage('时长必须是非负整数'),
  ],
  validateRequest,
  asyncHandler(async (req: Request, res: Response) => {
    const data: SaveGameRequest = req.body;

    const gameRecord = {
      player_name: data.playerName,
      score: data.score,
      level: data.level,
      duration: data.duration,
    };

    const gameId = await GameModel.saveGameRecord(gameRecord);

    res.status(201).json({
      success: true,
      message: '游戏记录保存成功',
      data: {
        id: gameId,
        ...gameRecord,
      },
    });
  })
);

/**
 * @route   GET /api/games/highscore
 * @desc    获取玩家最高分
 * @access  Public
 */
router.get(
  '/highscore',
  asyncHandler(async (req: Request, res: Response) => {
    const { playerName } = req.query as unknown as GetHighScoreRequest;

    if (!playerName) {
      throw new AppError('缺少必需参数: playerName', 400);
    }

    const highScore = await GameModel.getHighScore(playerName);

    if (!highScore) {
      res.status(200).json({
        success: true,
        message: '未找到该玩家的游戏记录',
        data: null,
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: '获取最高分成功',
      data: highScore,
    });
  })
);

/**
 * @route   GET /api/games/history/:playerName
 * @desc    获取玩家历史记录
 * @access  Public
 */
router.get(
  '/history/:playerName',
  asyncHandler(async (req: Request, res: Response) => {
    const { playerName } = req.params;
    const limit = parseInt(req.query.limit as string) || 20;

    if (limit < 1 || limit > 100) {
      throw new AppError('limit参数必须在1-100之间', 400);
    }

    const history = await GameModel.getPlayerHistory(playerName, limit);

    res.status(200).json({
      success: true,
      message: '获取历史记录成功',
      data: history,
      count: history.length,
    });
  })
);

export { router as gameRoutes };
