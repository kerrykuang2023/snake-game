<script setup lang="ts">
import type { GameStatus, GameDifficulty } from '../types/game'

interface Props {
  status: GameStatus
  level: GameDifficulty
}

const props = defineProps<Props>()

const emit = defineEmits<{
  start: []
  pause: []
  resume: []
  restart: []
  'difficulty-change': [level: GameDifficulty]
}>()

const difficulties: Array<{ value: GameDifficulty; label: string; color: string }> = [
  { value: 'easy', label: '简单', color: '#2ecc71' },
  { value: 'medium', label: '中等', color: '#3498db' },
  { value: 'hard', label: '困难', color: '#e74c3c' }
]

const handleDifficultyChange = (level: GameDifficulty) => {
  emit('difficulty-change', level)
}

const isPlaying = props.status === 'playing'
const isPaused = props.status === 'paused'
const isIdleOrGameOver = props.status === 'idle' || props.status === 'gameover'
</script>

<template>
  <div class="control-panel">
    <!-- 游戏控制按钮 -->
    <div class="game-controls">
      <button
        v-if="isIdleOrGameOver"
        @click="$emit('start')"
        class="btn btn-primary"
      >
        开始游戏
      </button>

      <template v-else-if="isPlaying">
        <button
          @click="$emit('pause')"
          class="btn btn-warning"
        >
          暂停
        </button>
        <button
          @click="$emit('restart')"
          class="btn btn-danger"
        >
          重新开始
        </button>
      </template>

      <template v-else-if="isPaused">
        <button
          @click="$emit('resume')"
          class="btn btn-success"
        >
          继续
        </button>
        <button
          @click="$emit('restart')"
          class="btn btn-danger"
        >
          重新开始
        </button>
      </template>
    </div>

    <!-- 难度选择 -->
    <div class="difficulty-selector">
      <div class="selector-label">游戏难度</div>
      <div class="difficulty-buttons">
        <button
          v-for="diff in difficulties"
          :key="diff.value"
          @click="handleDifficultyChange(diff.value)"
          :class="[
            'difficulty-btn',
            { active: level === diff.value }
          ]"
          :style="{
            '--difficulty-color': diff.color
          }"
        >
          {{ diff.label }}
        </button>
      </div>
    </div>

    <!-- 操作提示 -->
    <div class="game-tips">
      <div class="tip-item">
        <span class="tip-key">空格</span>
        <span class="tip-text">开始/暂停</span>
      </div>
      <div class="tip-item">
        <span class="tip-key">↑↓←→</span>
        <span class="tip-text">移动方向</span>
      </div>
      <div class="tip-item">
        <span class="tip-key">WASD</span>
        <span class="tip-text">移动方向</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.control-panel {
  width: 100%;
  max-width: 600px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
}

.game-controls {
  display: flex;
  gap: 15px;
  margin-bottom: 20px;
  justify-content: center;
}

.btn {
  padding: 12px 32px;
  border: none;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 1px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.2);
}

.btn:active {
  transform: translateY(0);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.btn-success {
  background: linear-gradient(135deg, #2ecc71 0%, #27ae60 100%);
  color: white;
}

.btn-warning {
  background: linear-gradient(135deg, #f39c12 0%, #d68910 100%);
  color: white;
}

.btn-danger {
  background: linear-gradient(135deg, #e74c3c 0%, #c0392b 100%);
  color: white;
}

.difficulty-selector {
  margin-bottom: 20px;
}

.selector-label {
  color: white;
  font-size: 0.9rem;
  font-weight: 500;
  margin-bottom: 10px;
  text-align: center;
}

.difficulty-buttons {
  display: flex;
  gap: 10px;
  justify-content: center;
}

.difficulty-btn {
  flex: 1;
  padding: 10px 20px;
  border: 2px solid transparent;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.1);
  color: white;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.difficulty-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: var(--difficulty-color);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.difficulty-btn:hover::before {
  opacity: 0.3;
}

.difficulty-btn.active {
  border-color: var(--difficulty-color);
  background: var(--difficulty-color);
  box-shadow: 0 0 15px var(--difficulty-color);
}

.game-tips {
  display: flex;
  justify-content: space-around;
  padding-top: 15px;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
}

.tip-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
}

.tip-key {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 0.85rem;
  font-weight: 600;
  min-width: 60px;
  text-align: center;
}

.tip-text {
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.8rem;
}

@media (max-width: 768px) {
  .control-panel {
    padding: 15px;
  }

  .game-controls {
    flex-direction: column;
    gap: 10px;
  }

  .btn {
    padding: 10px 24px;
    font-size: 1rem;
  }

  .difficulty-buttons {
    flex-direction: column;
  }

  .game-tips {
    flex-direction: column;
    gap: 10px;
  }

  .tip-item {
    flex-direction: row;
    gap: 10px;
  }
}
</style>
