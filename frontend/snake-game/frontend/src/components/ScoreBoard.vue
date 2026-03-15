<script setup lang="ts">
import { computed } from 'vue'
import type { GameStatus, GameDifficulty } from '../types/game'

interface Props {
  score: number
  status: GameStatus
  level: GameDifficulty
}

const props = defineProps<Props>()

// 获取状态文本
const statusText = computed(() => {
  const statusMap: Record<GameStatus, string> = {
    idle: '等待开始',
    playing: '游戏中',
    paused: '已暂停',
    gameover: '游戏结束'
  }
  return statusMap[props.status]
})

// 获取状态颜色
const statusColor = computed(() => {
  const colorMap: Record<GameStatus, string> = {
    idle: '#95a5a6',
    playing: '#2ecc71',
    paused: '#f39c12',
    gameover: '#e74c3c'
  }
  return colorMap[props.status]
})

// 获取难度文本
const levelText = computed(() => {
  const levelMap: Record<GameDifficulty, string> = {
    easy: '简单',
    medium: '中等',
    hard: '困难'
  }
  return levelMap[props.level]
})

// 获取难度颜色
const levelColor = computed(() => {
  const colorMap: Record<GameDifficulty, string> = {
    easy: '#2ecc71',
    medium: '#3498db',
    hard: '#e74c3c'
  }
  return colorMap[props.level]
})
</script>

<template>
  <div class="score-board">
    <div class="score-card">
      <div class="score-label">分数</div>
      <div class="score-value">{{ score }}</div>
    </div>

    <div class="status-card">
      <div class="status-label">状态</div>
      <div
        class="status-value"
        :style="{ color: statusColor }"
      >
        {{ statusText }}
      </div>
    </div>

    <div class="level-card">
      <div class="level-label">难度</div>
      <div
        class="level-value"
        :style="{ backgroundColor: levelColor }"
      >
        {{ levelText }}
      </div>
    </div>
  </div>
</template>

<style scoped>
.score-board {
  display: flex;
  gap: 20px;
  width: 100%;
  max-width: 600px;
}

.score-card,
.status-card,
.level-card {
  flex: 1;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 15px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease;
}

.score-card:hover,
.status-card:hover,
.level-card:hover {
  transform: translateY(-2px);
}

.score-label,
.status-label,
.level-label {
  font-size: 0.9rem;
  color: #fff;
  margin-bottom: 5px;
  font-weight: 500;
}

.score-value {
  font-size: 2.5rem;
  font-weight: 700;
  color: #fff;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.status-value {
  font-size: 1.5rem;
  font-weight: 600;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
}

.level-value {
  padding: 8px 20px;
  border-radius: 20px;
  color: #fff;
  font-weight: 600;
  font-size: 1.1rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

@media (max-width: 768px) {
  .score-board {
    flex-direction: column;
    gap: 10px;
  }

  .score-card,
  .status-card,
  .level-card {
    padding: 10px;
  }

  .score-value {
    font-size: 2rem;
  }

  .status-value {
    font-size: 1.2rem;
  }

  .level-value {
    font-size: 1rem;
    padding: 6px 16px;
  }
}
</style>
