import { GameRecord, LeaderboardRecord } from '../types';
import { query, insert } from '../models/database';
import { ValidationError, NotFoundError } from '../middleware/errorHandler';

export class GameService {
  // 创建游戏记录
  async createGameRecord(gameData: GameRecord): Promise<GameRecord> {
    // 验证数据
    this.validateGameRecord(gameData);

    const sql = `
      INSERT INTO games (player_name, score, level, duration)
      VALUES (?, ?, ?, ?)
    `;

    const result = await insert<any>(sql, [
      gameData.playerName,
      gameData.score,
      gameData.level,
      gameData.duration
    ]);

    return {
      ...gameData,
      id: result.insertId
    };
  }

  // 获取排行榜
  async getLeaderboard(
    limit: number = 10,
    level?: string,
    playerName?: string
  ): Promise<LeaderboardRecord[]> {
    let sql = `
      SELECT
        id,
        player_name as playerName,
        score,
        level,
        duration,
        created_at as createdAt,
        RANK() OVER (ORDER BY score DESC) as rank
      FROM games
      WHERE 1=1
    `;

    const params: any[] = [];

    if (level) {
      sql += ' AND level = ?';
      params.push(level);
    }

    if (playerName) {
      sql += ' AND player_name = ?';
      params.push(playerName);
    }

    sql += ' ORDER BY score DESC LIMIT ?';
    params.push(limit);

    const results = await query<LeaderboardRecord>(sql, params);
    return results;
  }

  // 获取玩家最高分
  async getPlayerHighScore(playerName: string): Promise<{ highScore: number; gamesPlayed: number }> {
    const sql = `
      SELECT
        MAX(score) as highScore,
        COUNT(*) as gamesPlayed
      FROM games
      WHERE player_name = ?
    `;

    const results = await query<any>(sql, [playerName]);

    if (results.length === 0) {
      return {
        highScore: 0,
        gamesPlayed: 0
      };
    }

    return {
      highScore: results[0].highScore || 0,
      gamesPlayed: results[0].gamesPlayed || 0
    };
  }

  // 获取玩家游戏历史
  async getPlayerHistory(playerName: string, limit: number = 10): Promise<GameRecord[]> {
    const sql = `
      SELECT
        id,
        player_name as playerName,
        score,
        level,
        duration,
        created_at as createdAt
      FROM games
      WHERE player_name = ?
      ORDER BY created_at DESC
      LIMIT ?
    `;

    return await query<GameRecord>(sql, [playerName, limit]);
  }

  // 删除游戏记录
  async deleteGameRecord(id: number): Promise<boolean> {
    const sql = 'DELETE FROM games WHERE id = ?';
    const result = await insert<any>(sql, [id]);

    if (result.affectedRows === 0) {
      throw new NotFoundError('游戏记录不存在');
    }

    return true;
  }

  // 验证游戏记录
  private validateGameRecord(gameData: GameRecord): void {
    if (!gameData.playerName || gameData.playerName.trim().length < 2) {
      throw new ValidationError('玩家名称至少需要2个字符');
    }

    if (gameData.playerName.trim().length > 50) {
      throw new ValidationError('玩家名称不能超过50个字符');
    }

    if (gameData.score < 0) {
      throw new ValidationError('分数不能为负数');
    }

    if (gameData.duration <= 0) {
      throw new ValidationError('游戏时长必须大于0');
    }

    const validLevels = ['easy', 'medium', 'hard'];
    if (!validLevels.includes(gameData.level)) {
      throw new ValidationError('无效的游戏难度');
    }

    // 验证玩家名称格式
    const nameRegex = /^[a-zA-Z0-9_\u4e00-\u9fa5]+$/;
    if (!nameRegex.test(gameData.playerName.trim())) {
      throw new ValidationError('玩家名称只能包含字母、数字、下划线和中文字符');
    }
  }

  // 获取游戏统计
  async getGameStats(): Promise<{
    totalGames: number;
    totalPlayers: number;
    averageScore: number;
    highestScore: number;
  }> {
    const sql = `
      SELECT
        COUNT(*) as totalGames,
        COUNT(DISTINCT player_name) as totalPlayers,
        AVG(score) as averageScore,
        MAX(score) as highestScore
      FROM games
    `;

    const results = await query<any>(sql);

    return {
      totalGames: results[0]?.totalGames || 0,
      totalPlayers: results[0]?.totalPlayers || 0,
      averageScore: Math.round(results[0]?.averageScore || 0),
      highestScore: results[0]?.highestScore || 0
    };
  }
}

export default new GameService();
