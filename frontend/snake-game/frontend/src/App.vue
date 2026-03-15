<script setup lang="ts">
import { ref, onMounted } from 'vue'
import GameCanvas from './components/GameCanvas.vue'
import ControlPanel from './components/ControlPanel.vue'
import ScoreBoard from './components/ScoreBoard.vue'
import { useGameState } from './composables/useGameState'

const {
  gameState,
  startGame,
  pauseGame,
  resumeGame,
  endGame,
  resetGame,
  setDifficulty
} = useGameState()

const appTitle = ref('贪吃蛇游戏')
const showControls = ref(true)

// 处理游戏开始
const handleStart = () => {
  startGame()
}

// 处理游戏暂停
const handlePause = () => {
  pauseGame()
}

// 处理游戏继续
const handleResume = () => {
  resumeGame()
}

// 处理游戏结束
const handleGameOver = (score: number) => {
  console.log('游戏结束，分数:', score)
  endGame()
}

// 处理难度改变
const handleDifficultyChange = (difficulty: string) => {
  setDifficulty(difficulty as any)
}

// 处理重新开始
const handleRestart = () => {
  resetGame()
  startGame()
}

onMounted(() => {
  console.log('贪吃蛇游戏启动成功')
})
</script>

<template>
  <div class="app-container">
    <header class="app-header">
      <h1 class="app-title">{{ appTitle }}</h1>
    </header>

    <main class="app-main">
      <div class="game-wrapper">
        <ScoreBoard
          :score="gameState.score"
          :status="gameState.status"
          :level="gameState.level"
        />

        <GameCanvas
          @game-over="handleGameOver"
          @score-change="(score) => gameState.score = score"
        />

        <ControlPanel
          :status="gameState.status"
          :level="gameState.level"
          @start="handleStart"
          @pause="handlePause"
          @resume="handleResume"
          @restart="handleRestart"
          @difficulty-change="handleDifficultyChange"
        />
      </div>
    </main>

    <footer class="app-footer">
      <p>使用方向键或 WASD 控制蛇的移动</p>
    </footer>
  </div>
</template>

<style scoped>
.app-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.app-header {
  padding: 20px;
  text-align: center;
  background: rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(10px);
}

.app-title {
  margin: 0;
  color: #fff;
  font-size: 2.5rem;
  font-weight: 700;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.app-main {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

.game-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  max-width: 800px;
  width: 100%;
}

.app-footer {
  padding: 15px;
  text-align: center;
  background: rgba(0, 0, 0, 0.2);
  color: #fff;
  font-size: 0.9rem;
}

@media (max-width: 768px) {
  .app-title {
    font-size: 1.8rem;
  }

  .game-wrapper {
    gap: 15px;
  }
}
</style>
