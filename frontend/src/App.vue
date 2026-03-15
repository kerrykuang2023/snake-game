<template>
  <div id="app" :class="['app', gameStore.settings.theme]">
    <div class="container">
      <header class="header">
        <h1 class="title">🐍 贪吃蛇游戏</h1>
        <div class="score-display">
          <div class="score-item">
            <span class="label">当前分数</span>
            <span class="value">{{ gameStore.score }}</span>
          </div>
          <div class="score-item">
            <span class="label">最高分数</span>
            <span class="value">{{ gameStore.highScore }}</span>
          </div>
        </div>
      </header>

      <main class="main-content">
        <GameCanvas v-if="gameStore.status !== 'idle'" />
        <StartScreen v-else @start="handleGameStart" />

        <GameControls
          v-if="gameStore.status !== 'idle'"
          @pause="handlePause"
          @resume="handleResume"
          @restart="handleRestart"
          @quit="handleQuit"
        />
      </main>

      <footer class="footer">
        <p>使用方向键或WASD控制蛇的移动 | 按 P 键暂停/继续</p>
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue';
import { useGameStore } from './stores/gameStore';
import GameCanvas from './components/GameCanvas.vue';
import GameControls from './components/GameControls.vue';
import StartScreen from './components/StartScreen.vue';
import type { GameDifficulty } from './types/game';

const gameStore = useGameStore();

const handleGameStart = (playerName: string, difficulty: GameDifficulty) => {
  gameStore.updateSettings({ difficulty });
  gameStore.startGame(playerName);
};

const handlePause = () => {
  gameStore.pauseGame();
};

const handleResume = () => {
  gameStore.resumeGame();
};

const handleRestart = () => {
  gameStore.restartGame();
};

const handleQuit = () => {
  gameStore.quitGame();
};

// 键盘事件监听
const handleKeyDown = (event: KeyboardEvent) => {
  // 阻止方向键滚动页面
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(event.key)) {
    event.preventDefault();
  }

  // P键暂停/继续
  if (event.key.toLowerCase() === 'p' || event.key === ' ') {
    if (gameStore.status === 'playing') {
      gameStore.pauseGame();
    } else if (gameStore.status === 'paused') {
      gameStore.resumeGame();
    }
  }

  // 方向控制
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
  }
};

onMounted(() => {
  window.addEventListener('keydown', handleKeyDown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown);
  gameStore.cleanup();
});
</script>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
  transition: background-color 0.3s ease;
}

.app.dark {
  background-color: #1a1a2e;
  color: #eee;
}

.app.light {
  background-color: #f0f0f0;
  color: #333;
}

.container {
  max-width: 1200px;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  background-color: var(--card-bg);
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.title {
  font-size: 2.5rem;
  margin: 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.score-display {
  display: flex;
  gap: 30px;
}

.score-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.score-item .label {
  font-size: 0.875rem;
  opacity: 0.8;
  margin-bottom: 4px;
}

.score-item .value {
  font-size: 1.5rem;
  font-weight: bold;
  color: #667eea;
}

.main-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
  flex: 1;
}

.footer {
  text-align: center;
  padding: 15px;
  opacity: 0.7;
  font-size: 0.875rem;
}

:root {
  --card-bg: rgba(255, 255, 255, 0.1);
  --text-primary: #333;
  --text-secondary: #666;
}

.dark :root {
  --card-bg: rgba(255, 255, 255, 0.05);
  --text-primary: #eee;
  --text-secondary: #aaa;
}
</style>
