<template>
  <div class="game-canvas-container">
    <div class="game-status-bar">
      <div class="status-item">
        <span class="status-label">状态:</span>
        <span :class="['status-value', gameStore.status]">{{ statusText }}</span>
      </div>
      <div class="status-item">
        <span class="status-label">难度:</span>
        <span class="status-value">{{ difficultyText }}</span>
      </div>
      <div class="status-item">
        <span class="status-label">时间:</span>
        <span class="status-value">{{ formatTime(gameStore.duration) }}</span>
      </div>
    </div>

    <canvas
      ref="canvasRef"
      class="game-canvas"
      :width="canvasSize"
      :height="canvasSize"
      @keydown.prevent="handleKeyDown"
      tabindex="0"
    ></canvas>

    <div v-if="gameStore.status === 'gameover'" class="game-over-overlay">
      <div class="game-over-content">
        <h2 class="game-over-title">游戏结束</h2>
        <div class="final-score">
          <p>最终分数: <span class="score">{{ gameStore.score }}</span></p>
          <p>游戏时长: <span class="time">{{ formatTime(gameStore.duration) }}</span></p>
        </div>
        <div class="game-over-buttons">
          <button @click="gameStore.restartGame" class="restart-btn">
            重新开始
          </button>
          <button @click="gameStore.quitGame" class="quit-btn">
            返回主页
          </button>
        </div>
      </div>
    </div>

    <div v-if="gameStore.status === 'paused'" class="pause-overlay">
      <div class="pause-content">
        <h2 class="pause-title">游戏暂停</h2>
        <p>按 P 键或点击继续按钮继续游戏</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue';
import { useGameStore } from '../stores/gameStore';
import type { GameConfig } from '../types/game';

const gameStore = useGameStore();
const canvasRef = ref<HTMLCanvasElement | null>(null);

const canvasSize = 400;
const gridSize = 20;
const cellCount = canvasSize / gridSize;

const gameConfig: GameConfig = {
  gridSize,
  initialSpeed: 150,
  speedMultiplier: {
    easy: 1.5,
    medium: 1.0,
    hard: 0.7,
  },
  pointsPerFood: 10,
};

const statusText = computed(() => {
  switch (gameStore.status) {
    case 'playing':
      return '游戏中';
    case 'paused':
      return '已暂停';
    case 'gameover':
      return '游戏结束';
    default:
      return '';
  }
});

const difficultyText = computed(() => {
  const difficultyMap = {
    easy: '简单',
    medium: '中等',
    hard: '困难',
  };
  return difficultyMap[gameStore.level];
});

const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

const getGameSpeed = () => {
  return gameConfig.initialSpeed * gameConfig.speedMultiplier[gameStore.level];
};

const drawCell = (ctx: CanvasRenderingContext2D, x: number, y: number, color: string) => {
  ctx.fillStyle = color;
  ctx.fillRect(x * gridSize, y * gridSize, gridSize - 1, gridSize - 1);
};

const drawSnake = (ctx: CanvasRenderingContext2D) => {
  gameStore.snake.body.forEach((segment, index) => {
    const isHead = index === 0;
    const color = isHead ? '#667eea' : '#764ba2';
    drawCell(ctx, segment.x, segment.y, color);

    // 绘制蛇头眼睛
    if (isHead) {
      ctx.fillStyle = '#fff';
      const eyeOffset = 4;
      const eyeSize = 3;

      let eye1X, eye1Y, eye2X, eye2Y;

      switch (gameStore.snake.direction) {
        case 'up':
          eye1X = segment.x * gridSize + eyeOffset;
          eye1Y = segment.y * gridSize + eyeOffset;
          eye2X = segment.x * gridSize + gridSize - eyeOffset - eyeSize;
          eye2Y = segment.y * gridSize + eyeOffset;
          break;
        case 'down':
          eye1X = segment.x * gridSize + eyeOffset;
          eye1Y = segment.y * gridSize + gridSize - eyeOffset - eyeSize;
          eye2X = segment.x * gridSize + gridSize - eyeOffset - eyeSize;
          eye2Y = segment.y * gridSize + gridSize - eyeOffset - eyeSize;
          break;
        case 'left':
          eye1X = segment.x * gridSize + eyeOffset;
          eye1Y = segment.y * gridSize + eyeOffset;
          eye2X = segment.x * gridSize + eyeOffset;
          eye2Y = segment.y * gridSize + gridSize - eyeOffset - eyeSize;
          break;
        case 'right':
          eye1X = segment.x * gridSize + gridSize - eyeOffset - eyeSize;
          eye1Y = segment.y * gridSize + eyeOffset;
          eye2X = segment.x * gridSize + gridSize - eyeOffset - eyeSize;
          eye2Y = segment.y * gridSize + gridSize - eyeOffset - eyeSize;
          break;
      }

      ctx.fillRect(eye1X, eye1Y, eyeSize, eyeSize);
      ctx.fillRect(eye2X, eye2Y, eyeSize, eyeSize);
    }
  });
};

const drawFood = (ctx: CanvasRenderingContext2D) => {
  const { x, y } = gameStore.food;

  // 绘制食物背景
  ctx.fillStyle = 'rgba(255, 87, 87, 0.3)';
  ctx.beginPath();
  ctx.arc(
    x * gridSize + gridSize / 2,
    y * gridSize + gridSize / 2,
    gridSize / 2 - 2,
    0,
    Math.PI * 2
  );
  ctx.fill();

  // 绘制食物核心
  ctx.fillStyle = '#ff5757';
  ctx.beginPath();
  ctx.arc(
    x * gridSize + gridSize / 2,
    y * gridSize + gridSize / 2,
    gridSize / 3,
    0,
    Math.PI * 2
  );
  ctx.fill();
};

const drawGrid = (ctx: CanvasRenderingContext2D) => {
  ctx.strokeStyle = 'rgba(102, 126, 234, 0.1)';
  ctx.lineWidth = 1;

  for (let i = 0; i <= cellCount; i++) {
    ctx.beginPath();
    ctx.moveTo(i * gridSize, 0);
    ctx.lineTo(i * gridSize, canvasSize);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, i * gridSize);
    ctx.lineTo(canvasSize, i * gridSize);
    ctx.stroke();
  }
};

const render = () => {
  const canvas = canvasRef.value;
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // 清空画布
  ctx.fillStyle = gameStore.settings.theme === 'dark' ? '#1a1a2e' : '#f0f0f0';
  ctx.fillRect(0, 0, canvasSize, canvasSize);

  // 绘制网格
  drawGrid(ctx);

  // 绘制食物
  drawFood(ctx);

  // 绘制蛇
  drawSnake(ctx);
};

let animationFrameId: number | null = null;

const renderLoop = () => {
  render();
  if (gameStore.status === 'playing') {
    animationFrameId = requestAnimationFrame(renderLoop);
  }
};

const startRenderLoop = () => {
  if (animationFrameId !== null) {
    cancelAnimationFrame(animationFrameId);
  }
  animationFrameId = requestAnimationFrame(renderLoop);
};

const stopRenderLoop = () => {
  if (animationFrameId !== null) {
    cancelAnimationFrame(animationFrameId);
    animationFrameId = null;
  }
};

const handleKeyDown = (event: KeyboardEvent) => {
  event.preventDefault();
  switch (event.key) {
    case 'ArrowUp':
    case 'w':
    case 'W':
      gameStore.changeDirection('up');
      break;
    case 'ArrowDown':
    case 's':
    case 'S':
      gameStore.changeDirection('down');
      break;
    case 'ArrowLeft':
    case 'a':
    case 'A':
      gameStore.changeDirection('left');
      break;
    case 'ArrowRight':
    case 'd':
    case 'D':
      gameStore.changeDirection('right');
      break;
    case 'p':
    case 'P':
    case ' ':
      if (gameStore.status === 'playing') {
        gameStore.pauseGame();
      } else if (gameStore.status === 'paused') {
        gameStore.resumeGame();
      }
      break;
  }
};

watch(() => gameStore.status, (newStatus) => {
  if (newStatus === 'playing') {
    startRenderLoop();
  } else {
    stopRenderLoop();
    render();
  }
});

onMounted(() => {
  gameStore.initGame(canvasSize, gridSize, getGameSpeed());
  render();

  if (gameStore.status === 'playing') {
    startRenderLoop();
  }

  canvasRef.value?.focus();
});

onUnmounted(() => {
  stopRenderLoop();
});
</script>

<style scoped>
.game-canvas-container {
  display: flex;
  flex-direction: column;
  gap: 15px;
  align-items: center;
}

.game-status-bar {
  display: flex;
  justify-content: center;
  gap: 30px;
  padding: 12px 20px;
  background-color: var(--card-bg);
  border-radius: 8px;
  width: 100%;
  max-width: 400px;
}

.status-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.status-label {
  font-size: 0.875rem;
  opacity: 0.8;
}

.status-value {
  font-weight: 600;
  font-size: 1rem;
}

.status-value.playing {
  color: #4caf50;
}

.status-value.paused {
  color: #ff9800;
}

.status-value.gameover {
  color: #f44336;
}

.game-canvas {
  border: 3px solid #667eea;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
  cursor: pointer;
  outline: none;
}

.game-canvas:focus {
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.3), 0 4px 12px rgba(102, 126, 234, 0.3);
}

.game-over-overlay,
.pause-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 8px;
  backdrop-filter: blur(4px);
}

.game-over-content,
.pause-content {
  background-color: var(--card-bg);
  padding: 30px;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  max-width: 350px;
  width: 90%;
}

.game-over-title,
.pause-title {
  font-size: 2rem;
  margin: 0 0 20px 0;
  background: linear-gradient(135deg, #f44336 0%, #ff9800 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.final-score {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 25px;
}

.final-score p {
  margin: 0;
  font-size: 1.1rem;
}

.final-score .score,
.final-score .time {
  font-size: 1.5rem;
  font-weight: bold;
  color: #667eea;
}

.game-over-buttons {
  display: flex;
  gap: 15px;
}

.restart-btn,
.quit-btn {
  flex: 1;
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.restart-btn {
  background: linear-gradient(135deg, #4caf50 0%, #8bc34a 100%);
  color: white;
}

.restart-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(76, 175, 80, 0.4);
}

.quit-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.quit-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.pause-content p {
  margin: 0;
  font-size: 1.1rem;
  opacity: 0.9;
}
</style>
