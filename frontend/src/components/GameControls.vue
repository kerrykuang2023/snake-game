<template>
  <div class="game-controls">
    <div class="control-buttons">
      <button
        v-if="gameStore.status === 'playing'"
        @click="handlePause"
        class="control-btn pause-btn"
        title="暂停游戏 (P)"
      >
        <span class="btn-icon">⏸️</span>
        <span class="btn-label">暂停</span>
      </button>

      <button
        v-if="gameStore.status === 'paused'"
        @click="handleResume"
        class="control-btn resume-btn"
        title="继续游戏 (P)"
      >
        <span class="btn-icon">▶️</span>
        <span class="btn-label">继续</span>
      </button>

      <button
        @click="handleRestart"
        class="control-btn restart-btn"
        title="重新开始"
      >
        <span class="btn-icon">🔄</span>
        <span class="btn-label">重新开始</span>
      </button>

      <button
        @click="handleQuit"
        class="control-btn quit-btn"
        title="退出游戏"
      >
        <span class="btn-icon">🏠</span>
        <span class="btn-label">退出</span>
      </button>
    </div>

    <div class="mobile-controls" v-if="isMobile">
      <div class="d-pad">
        <button
          @click="handleDirection('up')"
          class="d-pad-btn up-btn"
          :disabled="gameStore.status !== 'playing'"
        >
          ⬆️
        </button>
        <div class="d-pad-row">
          <button
            @click="handleDirection('left')"
            class="d-pad-btn left-btn"
            :disabled="gameStore.status !== 'playing'"
          >
            ⬅️
          </button>
          <button
            @click="handleDirection('down')"
            class="d-pad-btn down-btn"
            :disabled="gameStore.status !== 'playing'"
          >
            ⬇️
          </button>
          <button
            @click="handleDirection('right')"
            class="d-pad-btn right-btn"
            :disabled="gameStore.status !== 'playing'"
          >
            ➡️
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { useGameStore } from '../stores/gameStore';

const emit = defineEmits<{
  pause: [];
  resume: [];
  restart: [];
  quit: [];
}>();

const gameStore = useGameStore();

const isMobile = ref(window.innerWidth < 768);

const handlePause = () => {
  emit('pause');
};

const handleResume = () => {
  emit('resume');
};

const handleRestart = () => {
  emit('restart');
};

const handleQuit = () => {
  emit('quit');
};

const handleDirection = (direction: 'up' | 'down' | 'left' | 'right') => {
  gameStore.changeDirection(direction);
};

// 检测移动设备
let mediaQuery: MediaQueryList;

const updateMobileStatus = () => {
  if (mediaQuery.matches) {
    isMobile.value = true;
  } else {
    isMobile.value = false;
  }
};

onMounted(() => {
  mediaQuery = window.matchMedia('(max-width: 768px)');
  updateMobileStatus();
  mediaQuery.addEventListener('change', updateMobileStatus);
});

onUnmounted(() => {
  mediaQuery.removeEventListener('change', updateMobileStatus);
});
</script>

<style scoped>
.game-controls {
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: center;
  width: 100%;
  max-width: 400px;
  margin: 0 auto;
}

.control-buttons {
  display: flex;
  gap: 15px;
  justify-content: center;
  flex-wrap: wrap;
}

.control-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}

.control-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.control-btn:active:not(:disabled) {
  transform: translateY(0);
}

.control-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.pause-btn {
  background: linear-gradient(135deg, #ff9800 0%, #ffb74d 100%);
  color: white;
}

.resume-btn {
  background: linear-gradient(135deg, #4caf50 0%, #8bc34a 100%);
  color: white;
}

.restart-btn {
  background: linear-gradient(135deg, #2196f3 0%, #64b5f6 100%);
  color: white;
}

.quit-btn {
  background: linear-gradient(135deg, #f44336 0%, #e57373 100%);
  color: white;
}

.btn-icon {
  font-size: 1.2rem;
}

.btn-label {
  font-size: 0.9rem;
}

.mobile-controls {
  width: 100%;
  padding: 20px;
  background-color: var(--card-bg);
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.d-pad {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  max-width: 150px;
  margin: 0 auto;
}

.d-pad-row {
  display: flex;
  gap: 8px;
  align-items: center;
}

.d-pad-btn {
  width: 50px;
  height: 50px;
  font-size: 1.5rem;
  border: none;
  border-radius: 8px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.4);
}

.d-pad-btn:hover:not(:disabled) {
  transform: scale(1.1);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.6);
}

.d-pad-btn:active:not(:disabled) {
  transform: scale(0.95);
}

.d-pad-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}

.up-btn,
.down-btn {
  width: 50px;
}

.left-btn,
.right-btn {
  width: 50px;
}

@media (max-width: 768px) {
  .control-btn {
    padding: 10px 16px;
    font-size: 0.9rem;
  }

  .btn-icon {
    font-size: 1rem;
  }

  .btn-label {
    font-size: 0.8rem;
  }

  .mobile-controls {
    padding: 15px;
  }
}
</style>
