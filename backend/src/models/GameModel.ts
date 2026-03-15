import { query } from '../config/database.js';
import { GameRecord, HighScoreResponse } from '../types/game.js';
import { logger } from '../config/logger.js';

/**
 * 游戏记录模型
 */
export class GameModel {
  /**
   * 保存游戏记录
   */
  static async saveGameRecord(game: GameRecord): Promise<number> {
    try {
      const sql = `
        INSERT INTO games (player_name, score, level, duration)
        VALUES (?, ?, ?, ?)
      `;

      const result = await query<any>(
        sql,
        [game.player_name, game.score, game.level, game.duration]
      );

      logger.info('Game record saved', { gameId: result.insertId, playerName: game.player_name });
      return result.insertId;
    } catch (error) {
      logger.error('Failed to save game record:', error);
      throw error;
    }
  }

  /**
   * 获取排行榜
   */
  static async getLeaderboard(level?: string, limit: number = 10): Promise<any[]> {
    try {
      let sql = `
        SELECT
          player_name,
          score,
          level,
          duration,
          created_at,
          RANK() OVER (ORDER BY score DESC) as rank
        FROM games
      `;

      const params: any[] = [];

      if (level) {
        sql += ' WHERE level = ?';
        params.push(level);
      }

      sql += ' ORDER BY score DESC LIMIT ?';
      params.push(limit);

      const results = await query<any>(sql, params);
      logger.info('Leaderboard fetched', { count: results.length, level });
      return results;
    } catch (error) {
      logger.error('Failed to fetch leaderboard:', error);
      throw error;
    }
  }

  /**
   * 获取玩家最高分
   */
  static async getHighScore(playerName: string): Promise<HighScoreResponse | null> {
    try {
      const sql = `
        SELECT
          player_name,
          MAX(score) as highScore,
          level
        FROM games
        WHERE player_name = ?
        GROUP BY player_name, level
        ORDER BY highScore DESC
        LIMIT 1
      `;

      const results = await query<any>(sql, [playerName]);

      if (results.length === 0) {
        return null;
      }

      return {
        playerName: results[0].player_name,
        highScore: results[0].highScore,
        level: results[0].level,
      };
    } catch (error) {
      logger.error('Failed to get high score:', error);
      throw error;
    }
  }

  /**
   * 获取玩家历史记录
   */
  static async getPlayerHistory(playerName: string, limit: number = 20): Promise<GameRecord[]> {
    try {
      const sql = `
        SELECT * FROM games
        WHERE player_name = ?
        ORDER BY created_at DESC
        LIMIT ?
      `;

      const results = await query<GameRecord>(sql, [playerName, limit]);
      logger.info('Player history fetched', { playerName, count: results.length });
      return results;
    } catch (error) {
      logger.error('Failed to get player history:', error);
      throw error;
    }
  }

  /**
   * 删除游戏记录（测试用）
   */
  static async deleteGameRecord(id: number): Promise<boolean> {
    try {
      const sql = 'DELETE FROM games WHERE id = ?';
      await query(sql, [id]);
      logger.info('Game record deleted', { id });
      return true;
    } catch (error) {
      logger.error('Failed to delete game record:', error);
      throw error;
    }
  }
}
