/**
 * 游戏记录类型
 */
export interface GameRecord {
  id?: number;
  player_name: string;
  score: number;
  level: 'easy' | 'medium' | 'hard';
  duration: number;
  created_at?: Date;
  updated_at?: Date;
}

/**
 * 游戏设置类型
 */
export interface GameSettings {
  id?: number;
  player_name: string;
  theme: string;
  sound_enabled: boolean;
  difficulty: string;
  game_speed: number;
  created_at?: Date;
  updated_at?: Date;
}

/**
 * 排行榜条目类型
 */
export interface LeaderboardEntry {
  rank: number;
  player_name: string;
  score: number;
  level: string;
  duration: number;
  created_at: Date;
}

/**
 * 保存游戏记录请求
 */
export interface SaveGameRequest {
  playerName: string;
  score: number;
  level: 'easy' | 'medium' | 'hard';
  duration: number;
}

/**
 * 获取排行榜请求
 */
export interface GetLeaderboardRequest {
  limit?: number;
  level?: 'easy' | 'medium' | 'hard';
}

/**
 * 获取最高分请求
 */
export interface GetHighScoreRequest {
  playerName: string;
}

/**
 * ���高分响应
 */
export interface HighScoreResponse {
  playerName: string;
  highScore: number;
  level: string;
}
