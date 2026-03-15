// 游戏状态类型
export type GameStatus = 'idle' | 'playing' | 'paused' | 'gameover';

// 游戏难度类型
export type GameDifficulty = 'easy' | 'medium' | 'hard';

// 方向类型
export type Direction = 'up' | 'down' | 'left' | 'right';

// 坐标类型
export interface Position {
  x: number;
  y: number;
}

// 蛇身段类型
export interface SnakeSegment extends Position {}

// 蛇类型
export interface Snake {
  body: SnakeSegment[];
  direction: Direction;
  nextDirection: Direction;
}

// 食物类型
export interface Food extends Position {}

// 游戏状态类型
export interface GameState {
  status: GameStatus;
  score: number;
  level: GameDifficulty;
  snake: Snake;
  food: Food;
  gridSize: number;
  cellCount: number;
  gameSpeed: number;
}

// 游戏记录类型
export interface GameRecord {
  id?: number;
  playerName: string;
  score: number;
  level: GameDifficulty;
  duration: number;
  createdAt?: string;
}

// 排行榜记录类型
export interface LeaderboardRecord extends GameRecord {
  rank: number;
}

// 游戏���置类型
export interface GameSettings {
  theme: 'dark' | 'light';
  soundEnabled: boolean;
  difficulty: GameDifficulty;
  gameSpeed: number;
}

// API响应类型
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// 游戏配置类型
export interface GameConfig {
  gridSize: number;
  initialSpeed: number;
  speedMultiplier: Record<GameDifficulty, number>;
  pointsPerFood: number;
}

// 游戏事件类型
export interface GameEvent {
  type: 'score' | 'gameover' | 'pause' | 'resume' | 'start';
  data?: any;
}
