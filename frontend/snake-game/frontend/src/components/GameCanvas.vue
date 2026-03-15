<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { useGameState } from '../composables/useGameState'

interface Props {
  width?: number
  height?: number
}

const props = withDefaults(defineProps<Props>(), {
  width: 600,
  height: 600
})

const emit = defineEmits<{
  'game-over': [score: number]
  'score-change': [score: number]
}>()

const {
  gameState,
  updateDirection,
  startGame
} = useGameState()

const canvasRef = ref<HTMLCanvasElement | null>(null)
const ctx = ref<CanvasRenderingContext2D | null>(null)

// 颜色配置
const colors = {
  background: '#2c3e50',
  grid: '#34495e',
  snakeHead: '#27ae60',
  snakeBody: '#2ecc71',
  food: '#e74c3c',
  text: '#ecf0f1'
}

// 绘制背景
const drawBackground = () => {
  if (!ctx.value) return

  const { gridSize, cellCount } = gameState
  const { width, height } = props

  // 清空画布
  ctx.value.fillStyle = colors.background
  ctx.value.fillRect(0, 0, width, height)

  // 绘制网格
  ctx.value.strokeStyle = colors.grid
  ctx.value.lineWidth = 1

  for (let i = 0; i <= cellCount; i++) {
    // 垂直线
    ctx.value.beginPath()
    ctx.value.moveTo(i * gridSize, 0)
    ctx.value.lineTo(i * gridSize, height)
    ctx.value.stroke()

    // 水平线
    ctx.value.beginPath()
    ctx.value.moveTo(0, i * gridSize)
    ctx.value.lineTo(width, i * gridSize)
    ctx.value.stroke()
  }
}

// 绘制蛇
const drawSnake = () => {
  if (!ctx.value) return

  const { snake, gridSize } = gameState

  snake.body.forEach((segment, index) => {
    const x = segment.x * gridSize
    const y = segment.y * gridSize

    // 蛇头和蛇身使用不同颜色
    ctx.value.fillStyle = index === 0 ? colors.snakeHead : colors.snakeBody

    // 绘制蛇身段（带圆角）
    const padding = 2
    ctx.value.beginPath()
    ctx.value.roundRect(
      x + padding,
      y + padding,
      gridSize - padding * 2,
      gridSize - padding * 2,
      index === 0 ? 4 : 2
    )
    ctx.value.fill()

    // 蛇头添加眼睛
    if (index === 0) {
      ctx.value.fillStyle = '#fff'
      const eyeSize = 3
      const eyeOffset = 5

      // 根据方向绘制眼睛
      switch (snake.direction) {
        case 'right':
          ctx.value.fillRect(x + gridSize - eyeOffset - eyeSize, y + eyeOffset, eyeSize, eyeSize)
          ctx.value.fillRect(x + gridSize - eyeOffset - eyeSize, y + gridSize - eyeOffset - eyeSize, eyeSize, eyeSize)
          break
        case 'left':
          ctx.value.fillRect(x + eyeOffset, y + eyeOffset, eyeSize, eyeSize)
          ctx.value.fillRect(x + eyeOffset, y + gridSize - eyeOffset - eyeSize, eyeSize, eyeSize)
          break
        case 'up':
          ctx.value.fillRect(x + eyeOffset, y + eyeOffset, eyeSize, eyeSize)
          ctx.value.fillRect(x + gridSize - eyeOffset - eyeSize, y + eyeOffset, eyeSize, eyeSize)
          break
        case 'down':
          ctx.value.fillRect(x + eyeOffset, y + gridSize - eyeOffset - eyeSize, eyeSize, eyeSize)
          ctx.value.fillRect(x + gridSize - eyeOffset - eyeSize, y + gridSize - eyeOffset - eyeSize, eyeSize, eyeSize)
          break
      }
    }
  })
}

// 绘制食物
const drawFood = () => {
  if (!ctx.value) return

  const { food, gridSize } = gameState
  const x = food.x * gridSize
  const y = food.y * gridSize

  // 绘制食物（苹果形状）
  const centerX = x + gridSize / 2
  const centerY = y + gridSize / 2
  const radius = (gridSize - 4) / 2

  // 绘制苹果主体
  ctx.value.fillStyle = colors.food
  ctx.value.beginPath()
  ctx.value.arc(centerX, centerY + 2, radius, 0, Math.PI * 2)
  ctx.value.fill()

  // 绘制叶子
  ctx.value.fillStyle = '#27ae60'
  ctx.value.beginPath()
  ctx.value.ellipse(centerX + 2, centerY - radius + 2, 4, 2, Math.PI / 4, 0, Math.PI * 2)
  ctx.value.fill()

  // 添加高光效果
  ctx.value.fillStyle = 'rgba(255, 255, 255, 0.3)'
  ctx.value.beginPath()
  ctx.value.arc(centerX - 3, centerY - 1, 3, 0, Math.PI * 2)
  ctx.value.fill()
}

// 绘制游戏状态文字
const drawGameStatus = () => {
  if (!ctx.value) return

  const { width, height } = props

  if (gameState.status === 'idle') {
    drawCenteredText('按空格键开始游戏', height / 2, '#fff', 24)
  } else if (gameState.status === 'paused') {
    drawCenteredText('游戏暂停', height / 2, '#f39c12', 32)
    drawCenteredText('按空格键继续', height / 2 + 40, '#fff', 18)
  } else if (gameState.status === 'gameover') {
    drawCenteredText('游戏结束', height / 2 - 20, '#e74c3c', 32)
    drawCenteredText(`最终得分: ${gameState.score}`, height / 2 + 30, '#fff', 24)
    drawCenteredText('按空格键重新开始', height / 2 + 70, '#fff', 18)
  }
}

// 绘制居中文字
const drawCenteredText = (text: string, y: number, color: string, fontSize: number) => {
  if (!ctx.value) return

  const { width } = props

  ctx.value.fillStyle = color
  ctx.value.font = `bold ${fontSize}px Arial, sans-serif`
  ctx.value.textAlign = 'center'
  ctx.value.textBaseline = 'middle'

  // 添加文字阴影
  ctx.value.shadowColor = 'rgba(0, 0, 0, 0.5)'
  ctx.value.shadowBlur = 4
  ctx.value.shadowOffsetX = 2
  ctx.value.shadowOffsetY = 2

  ctx.value.fillText(text, width / 2, y)

  // 重置阴影
  ctx.value.shadowColor = 'transparent'
  ctx.value.shadowBlur = 0
  ctx.value.shadowOffsetX = 0
  ctx.value.shadowOffsetY = 0
}

// 渲染游戏
const render = () => {
  drawBackground()
  drawFood()
  drawSnake()
  drawGameStatus()
}

// 监听游戏状态变化，触发重新渲染
watch(
  () => gameState,
  () => {
    render()
  },
  { deep: true }
)

// 监听游戏结束事件
watch(
  () => gameState.status,
  (newStatus, oldStatus) => {
    if (oldStatus === 'playing' && newStatus === 'gameover') {
      emit('game-over', gameState.score)
    }
  }
)

// 监听分数变化
watch(
  () => gameState.score,
  (newScore) => {
    emit('score-change', newScore)
  }
)

// 键盘事件处理
const handleKeyDown = (event: KeyboardEvent) => {
  // 阻止默认滚动行为
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(event.key)) {
    event.preventDefault()
  }

  // 空格键控制游戏开始/暂停
  if (event.key === ' ') {
    if (gameState.status === 'idle' || gameState.status === 'gameover') {
      startGame()
    } else if (gameState.status === 'playing') {
      // 这里需要从父组件传递 pauseGame 函数
    } else if (gameState.status === 'paused') {
      // 这里需要从父组件传递 resumeGame 函数
    }
    return
  }

  // 方向键控制蛇的移动
  const keyMap: Record<string, any> = {
    'ArrowUp': 'up',
    'ArrowDown': 'down',
    'ArrowLeft': 'left',
    'ArrowRight': 'right',
    'w': 'up',
    's': 'down',
    'a': 'left',
    'd': 'right',
    'W': 'up',
    'S': 'down',
    'A': 'left',
    'D': 'right'
  }

  const direction = keyMap[event.key]
  if (direction) {
    updateDirection(direction)
  }
}

onMounted(() => {
  if (canvasRef.value) {
    ctx.value = canvasRef.value.getContext('2d')
    render()
    window.addEventListener('keydown', handleKeyDown)
  }
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown)
})

// 暴露更新方向的方法供父组件使用
defineExpose({
  updateDirection
})
</script>

<template>
  <div class="game-canvas-wrapper">
    <canvas
      ref="canvasRef"
      :width="width"
      :height="height"
      class="game-canvas"
    />
  </div>
</template>

<style scoped>
.game-canvas-wrapper {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.game-canvas {
  display: block;
  background: #2c3e50;
  border-radius: 12px;
}

@media (max-width: 768px) {
  .game-canvas {
    max-width: 100%;
    height: auto;
  }
}
</style>
