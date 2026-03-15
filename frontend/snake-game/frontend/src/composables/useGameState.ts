import { ref, reactive, computed, onUnmounted } from 'vue'
import type { GameState, GameStatus, GameDifficulty, Direction, Position } from '../types/game'

const GAME_CONFIG = {
  gridSize: 20,
  canvasSize: 600,
  initialSpeed: 150,
  speedMultiplier: {
    easy: 1.5,
    medium: 1.0,
    hard: 0.7
  },
  pointsPerFood: 10
}

export function useGameState() {
  // 游戏状态
  const gameState = reactive<GameState>({
    status: 'idle' as GameStatus,
    score: 0,
    level: 'medium' as GameDifficulty,
    snake: {
      body: [{ x: 5, y: 10 }, { x: 4, y: 10 }, { x: 3, y: 10 }],
      direction: 'right' as Direction,
      nextDirection: 'right' as Direction
    },
    food: { x: 10, y: 10 },
    gridSize: GAME_CONFIG.gridSize,
    cellCount: GAME_CONFIG.canvasSize / GAME_CONFIG.gridSize,
    gameSpeed: GAME_CONFIG.initialSpeed
  })

  // 游戏循环引用
  let gameLoopId: number | null = null
  let lastRenderTime = 0

  // 是否可以开始新游戏
  const canStart = computed(() => gameState.status === 'idle' || gameState.status === 'gameover')

  // 是否可以暂停
  const canPause = computed(() => gameState.status === 'playing')

  // 是否可以继续
  const canResume = computed(() => gameState.status === 'paused')

  // 开始游戏
  const startGame = () => {
    if (!canStart.value) return

    // 重置游戏状态
    gameState.status = 'playing'
    gameState.score = 0
    gameState.snake = {
      body: [{ x: 5, y: 10 }, { x: 4, y: 10 }, { x: 3, y: 10 }],
      direction: 'right',
      nextDirection: 'right'
    }
    gameState.food = generateFood()

    // 根据难度设置速度
    updateGameSpeed()

    // 开始游戏循环
    lastRenderTime = performance.now()
    gameLoop()
  }

  // 暂停游戏
  const pauseGame = () => {
    if (!canPause.value) return
    gameState.status = 'paused'

    if (gameLoopId) {
      cancelAnimationFrame(gameLoopId)
      gameLoopId = null
    }
  }

  // 继续游戏
  const resumeGame = () => {
    if (!canResume.value) return
    gameState.status = 'playing'

    lastRenderTime = performance.now()
    gameLoop()
  }

  // 结束游戏
  const endGame = () => {
    gameState.status = 'gameover'

    if (gameLoopId) {
      cancelAnimationFrame(gameLoopId)
      gameLoopId = null
    }
  }

  // 重置游戏
  const resetGame = () => {
    endGame()
    gameState.status = 'idle'
    gameState.score = 0
    gameState.snake = {
      body: [{ x: 5, y: 10 }, { x: 4, y: 10 }, { x: 3, y: 10 }],
      direction: 'right',
      nextDirection: 'right'
    }
    gameState.food = generateFood()
  }

  // 设置难度
  const setDifficulty = (difficulty: GameDifficulty) => {
    gameState.level = difficulty
    updateGameSpeed()
  }

  // 更新游戏速度
  const updateGameSpeed = () => {
    gameState.gameSpeed = GAME_CONFIG.initialSpeed * GAME_CONFIG.speedMultiplier[gameState.level]
  }

  // 生成食物
  const generateFood = (): Position => {
    const { body } = gameState.snake
    const { cellCount } = gameState

    let newFood: Position
    let isValidPosition = false

    while (!isValidPosition) {
      newFood = {
        x: Math.floor(Math.random() * cellCount),
        y: Math.floor(Math.random() * cellCount)
      }

      // 检查是否与蛇身重叠
      isValidPosition = !body.some(segment => segment.x === newFood.x && segment.y === newFood.y)
    }

    return newFood!
  }

  // 更新蛇的方向
  const updateDirection = (direction: Direction) => {
    const { direction: currentDirection } = gameState.snake

    // 防止蛇掉头
    const oppositeDirections: Record<Direction, Direction> = {
      up: 'down',
      down: 'up',
      left: 'right',
      right: 'left'
    }

    if (oppositeDirections[currentDirection] !== direction) {
      gameState.snake.nextDirection = direction
    }
  }

  // 更新蛇的位置
  const updateSnakePosition = () => {
    const { body, direction, nextDirection } = gameState.snake
    const newDirection = nextDirection

    // 更新当前方向
    gameState.snake.direction = newDirection

    // 计算新的蛇头位置
    const head = body[0]
    let newHead: Position

    switch (newDirection) {
      case 'up':
        newHead = { x: head.x, y: head.y - 1 }
        break
      case 'down':
        newHead = { x: head.x, y: head.y + 1 }
        break
      case 'left':
        newHead = { x: head.x - 1, y: head.y }
        break
      case 'right':
        newHead = { x: head.x + 1, y: head.y }
        break
    }

    // 检查碰撞
    if (checkCollision(newHead)) {
      endGame()
      return false
    }

    // 检查是否吃到食物
    const ateFood = checkFoodCollision(newHead)

    // 更新蛇身
    const newBody = [newHead, ...body]
    if (!ateFood) {
      newBody.pop() // 没有吃到食物，移除尾部
    } else {
      gameState.score += GAME_CONFIG.pointsPerFood
      gameState.food = generateFood()
    }

    gameState.snake.body = newBody
    return true
  }

  // 检查碰撞
  const checkCollision = (head: Position): boolean => {
    const { body } = gameState.snake
    const { cellCount } = gameState

    // 检查墙壁碰撞
    if (head.x < 0 || head.x >= cellCount || head.y < 0 || head.y >= cellCount) {
      return true
    }

    // 检查自身碰撞
    return body.some(segment => segment.x === head.x && segment.y === head.y)
  }

  // 检查食物碰撞
  const checkFoodCollision = (head: Position): boolean => {
    const { food } = gameState
    return head.x === food.x && head.y === food.y
  }

  // 游戏循环
  const gameLoop = (currentTime = 0) => {
    if (gameState.status !== 'playing') return

    const timeSinceLastRender = currentTime - lastRenderTime

    if (timeSinceLastRender < gameState.gameSpeed) {
      gameLoopId = requestAnimationFrame(gameLoop)
      return
    }

    lastRenderTime = currentTime

    // 更新游戏状态
    const canContinue = updateSnakePosition()

    if (canContinue && gameState.status === 'playing') {
      gameLoopId = requestAnimationFrame(gameLoop)
    }
  }

  // 清理
  onUnmounted(() => {
    if (gameLoopId) {
      cancelAnimationFrame(gameLoopId)
    }
  })

  return {
    gameState,
    canStart,
    canPause,
    canResume,
    startGame,
    pauseGame,
    resumeGame,
    endGame,
    resetGame,
    setDifficulty,
    updateDirection,
    generateFood
  }
}
