import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type {
  GameState,
  GameStatus,
  GameDifficulty,
  Direction,
  Snake,
  Food,
  GameSettings,
  Position,
} from '../types/game';

export const useGameStore = defineStore('game', () => {
  // 游戏状态
  const status = ref<GameStatus>('idle');
  const score = ref(0);
  const highScore = ref(0);
  const level = ref<GameDifficulty>('medium');
  const snake = ref<Snake>({
    body: [],
    direction: 'right',
    nextDirection: 'right',
  });
  const food = ref<Food>({ x: 0, y: 0 });
  const gridSize = ref(20);
  const cellCount = ref(20);
  const baseGameSpeed = 150;
  const gameSpeed = ref(150);
  const duration = ref(0);
  const playerName = ref('');
  const settings = ref<GameSettings>({
    theme: 'dark',
    soundEnabled: true,
    difficulty: 'medium',
    gameSpeed: 1.0,
  });

  const speedMultiplier: Record<GameDifficulty, number> = {
    easy: 1.5,
    medium: 1.0,
    hard: 0.7,
  };

  // 内部状态
  let gameInterval: number | null = null;
  let timerInterval: number | null = null;

  /**
   * 初始化游戏
   */
  const initGame = (canvasSize: number, size: number, speed: number) => {
    gridSize.value = size;
    cellCount.value = canvasSize / size;
    gameSpeed.value = speed;

    // 初始化蛇
    resetSnake();

    // 生成第一个食物
    generateFood();
  };

  /**
   * 重置蛇
   */
  const resetSnake = () => {
    const startX = Math.floor(cellCount.value / 4);
    const startY = Math.floor(cellCount.value / 2);

    snake.value = {
      body: [
        { x: startX, y: startY },
        { x: startX - 1, y: startY },
        { x: startX - 2, y: startY },
      ],
      direction: 'right',
      nextDirection: 'right',
    };
  };

  /**
   * 生成食物
   */
  const generateFood = () => {
    let newPosition: Position;
    let isValidPosition = false;

    // 确保食物不生成在蛇身上
    while (!isValidPosition) {
      newPosition = {
        x: Math.floor(Math.random() * cellCount.value),
        y: Math.floor(Math.random() * cellCount.value),
      };

      isValidPosition = !snake.value.body.some(
        segment => segment.x === newPosition!.x && segment.y === newPosition!.y
      );
    }

    food.value = newPosition;
  };

  /**
   * 开始游戏
   */
  const startGame = (name: string) => {
    playerName.value = name;
    score.value = 0;
    duration.value = 0;
    status.value = 'playing';
    level.value = settings.value.difficulty;
    
    gameSpeed.value = baseGameSpeed * speedMultiplier[settings.value.difficulty];

    resetSnake();
    generateFood();

    highScore.value = 0;

    startGameLoop();
    startTimer();
  };

  /**
   * 开始游戏循环
   */
  const startGameLoop = () => {
    if (gameInterval !== null) {
      clearInterval(gameInterval);
    }

    gameInterval = window.setInterval(() => {
      gameLoop();
    }, gameSpeed.value);
  };

  /**
   * 开始计时器
   */
  const startTimer = () => {
    if (timerInterval !== null) {
      clearInterval(timerInterval);
    }

    timerInterval = window.setInterval(() => {
      duration.value++;
    }, 1000);
  };

  /**
   * 游戏主循环
   */
  const gameLoop = () => {
    if (status.value !== 'playing') {
      return;
    }

    // 更新方向
    snake.value.direction = snake.value.nextDirection;

    // 计算新蛇头位置
    const head = snake.value.body[0];
    const newHead: Position = { ...head };

    switch (snake.value.direction) {
      case 'up':
        newHead.y--;
        break;
      case 'down':
        newHead.y++;
        break;
      case 'left':
        newHead.x--;
        break;
      case 'right':
        newHead.x++;
        break;
    }

    // 检查碰撞
    if (checkCollision(newHead)) {
      gameOver();
      return;
    }

    // 移动蛇
    snake.value.body.unshift(newHead);

    // 检查是否吃到食物
    if (newHead.x === food.value.x && newHead.y === food.value.y) {
      // 吃到食物
      score.value += 10;
      generateFood();
    } else {
      // 没吃到食物，移除蛇尾
      snake.value.body.pop();
    }
  };

  /**
   * 检查碰撞
   */
  const checkCollision = (position: Position): boolean => {
    // 检查墙壁碰撞
    if (
      position.x < 0 ||
      position.x >= cellCount.value ||
      position.y < 0 ||
      position.y >= cellCount.value
    ) {
      return true;
    }

    // 检查自身碰撞
    return snake.value.body.some(
      segment => segment.x === position.x && segment.y === position.y
    );
  };

  /**
   * 改变方向
   */
  const changeDirection = (newDirection: Direction) => {
    const currentDirection = snake.value.direction;

    // 防止反向移动
    const oppositeDirections: Record<Direction, Direction> = {
      up: 'down',
      down: 'up',
      left: 'right',
      right: 'left',
    };

    if (oppositeDirections[currentDirection] === newDirection) {
      return;
    }

    snake.value.nextDirection = newDirection;
  };

  /**
   * 暂停游戏
   */
  const pauseGame = () => {
    if (status.value === 'playing') {
      status.value = 'paused';
      stopGameLoop();
      stopTimer();
    }
  };

  /**
   * 继续游戏
   */
  const resumeGame = () => {
    if (status.value === 'paused') {
      status.value = 'playing';
      startGameLoop();
      startTimer();
    }
  };

  /**
   * 游戏结束
   */
  const gameOver = () => {
    status.value = 'gameover';
    stopGameLoop();
    stopTimer();

    // 更新最高分
    if (score.value > highScore.value) {
      highScore.value = score.value;
    }

    // TODO: 保存游戏记录到后端
    saveGameRecord();
  };

  /**
   * 保存游戏记录
   */
  const saveGameRecord = async () => {
    // 这里简化处理，实际应该调用后端API
    try {
      // const response = await fetch('/api/games', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({
      //     playerName: playerName.value,
      //     score: score.value,
      //     level: level.value,
      //     duration: duration.value,
      //   }),
      // });

      // if (response.ok) {
      //   const data = await response.json();
      //   console.log('Game record saved:', data);
      // }
      console.log('Game record would be saved here');
    } catch (error) {
      console.error('Failed to save game record:', error);
    }
  };

  /**
   * 重新开始游戏
   */
  const restartGame = () => {
    if (playerName.value) {
      startGame(playerName.value);
    }
  };

  /**
   * 退出游戏
   */
  const quitGame = () => {
    stopGameLoop();
    stopTimer();
    status.value = 'idle';
    score.value = 0;
    duration.value = 0;
  };

  /**
   * 停止游戏循环
   */
  const stopGameLoop = () => {
    if (gameInterval !== null) {
      clearInterval(gameInterval);
      gameInterval = null;
    }
  };

  /**
   * 停止计时器
   */
  const stopTimer = () => {
    if (timerInterval !== null) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  };

  /**
   * 清理资源
   */
  const cleanup = () => {
    stopGameLoop();
    stopTimer();
  };

  /**
   * 更新设置
   */
  const updateSettings = (newSettings: Partial<GameSettings>) => {
    settings.value = { ...settings.value, ...newSettings };
  };

  return {
    // 状态
    status,
    score,
    highScore,
    level,
    snake,
    food,
    gridSize,
    cellCount,
    gameSpeed,
    duration,
    playerName,
    settings,

    // 方法
    initGame,
    startGame,
    pauseGame,
    resumeGame,
    gameOver,
    restartGame,
    quitGame,
    changeDirection,
    gameLoop,
    cleanup,
    updateSettings,
  };
});
