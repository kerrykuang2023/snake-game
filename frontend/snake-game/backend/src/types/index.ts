// 游戏相关类型定义
export type GameDifficulty = 'easy' | 'medium' | 'hard';

export interface GameRecord {
  id?: number;
  playerName: string;
  score: number;
  level: GameDifficulty;
  duration: number;
  createdAt?: Date;
}

export interface LeaderboardRecord extends GameRecord {
  rank: number;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  code?: string;
}

export interface CreateGameRequest {
  playerName: string;
  score: number;
  level: GameDifficulty;
  duration: number;
}

export interface GetLeaderboardQuery {
  limit?: number;
  level?: GameDifficulty;
  playerName?: string;
}
