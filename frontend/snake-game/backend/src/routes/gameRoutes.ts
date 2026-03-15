import { Router } from 'express';
import gameController from '../controllers/gameController';

const router = Router();

// 创建游戏记录
router.post('/', gameController.createGameRecord);

// 获取排行榜
router.get('/leaderboard', gameController.getLeaderboard);

// 获取玩家最高分
router.get('/highscore/:playerName', gameController.getPlayerHighScore);

// 获取玩家游戏历史
router.get('/history/:playerName', gameController.getPlayerHistory);

// 获取游戏统计
router.get('/stats', gameController.getGameStats);

// 删除游戏记录
router.delete('/:id', gameController.deleteGameRecord);

export default router;
