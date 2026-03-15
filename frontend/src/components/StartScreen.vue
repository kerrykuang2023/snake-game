<template>
  <div class="start-screen">
    <div class="start-content">
      <div class="logo">
        <span class="snake-icon">🐍</span>
        <h2 class="welcome-title">欢迎来到贪吃蛇游戏</h2>
      </div>

      <div class="game-info">
        <p class="instructions">
          控制蛇吃食物，避免撞墙或撞到自己
        </p>
        <div class="features">
          <div class="feature">🎯 多种难度选择</div>
          <div class="feature">🏆 实时排行榜</div>
          <div class="feature">⚡ 流畅的游戏体验</div>
        </div>
      </div>

      <form class="start-form" @submit.prevent="handleSubmit">
        <div class="form-group">
          <label for="playerName">玩家名称</label>
          <input
            id="playerName"
            v-model="playerName"
            type="text"
            placeholder="输入你的名字"
            maxlength="20"
            required
            @input="validateName"
          />
          <span class="error" v-if="nameError">{{ nameError }}</span>
        </div>

        <div class="form-group">
          <label>游戏难度</label>
          <div class="difficulty-selector">
            <button
              v-for="difficulty in difficulties"
              :key="difficulty.value"
              type="button"
              :class="['difficulty-btn', { active: selectedDifficulty === difficulty.value }]"
              @click="selectedDifficulty = difficulty.value"
            >
              <span class="difficulty-emoji">{{ difficulty.emoji }}</span>
              <span class="difficulty-label">{{ difficulty.label }}</span>
            </button>
          </div>
        </div>

        <button type="submit" class="start-btn" :disabled="!isValid">
          <span v-if="isValid">开始游戏</span>
          <span v-else>请输入有��的玩家名称</span>
        </button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { GameDifficulty } from '../types/game';

const emit = defineEmits<{
  start: [playerName: string, difficulty: GameDifficulty];
}>();

const playerName = ref('');
const selectedDifficulty = ref<GameDifficulty>('medium');
const nameError = ref('');

const difficulties = [
  { value: 'easy' as GameDifficulty, label: '简单', emoji: '🌱' },
  { value: 'medium' as GameDifficulty, label: '中等', emoji: '🔥' },
  { value: 'hard' as GameDifficulty, label: '困难', emoji: '💀' },
];

const isValid = computed(() => {
  return playerName.value.trim().length >= 1 && playerName.value.trim().length <= 20;
});

const validateName = () => {
  if (playerName.value.trim().length === 0) {
    nameError.value = '玩家名称不能为空';
  } else if (playerName.value.trim().length > 20) {
    nameError.value = '玩家名称不能超过20个字符';
  } else {
    nameError.value = '';
  }
};

const handleSubmit = () => {
  if (isValid.value) {
    emit('start', playerName.value.trim(), selectedDifficulty.value);
  }
};
</script>

<style scoped>
.start-screen {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
  padding: 40px;
  background-color: var(--card-bg);
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

.start-content {
  max-width: 500px;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 30px;
  text-align: center;
}

.logo {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
}

.snake-icon {
  font-size: 4rem;
  animation: bounce 2s infinite;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.welcome-title {
  font-size: 2rem;
  margin: 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.game-info {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.instructions {
  font-size: 1.1rem;
  opacity: 0.9;
  margin: 0;
}

.features {
  display: flex;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;
}

.feature {
  padding: 8px 16px;
  background-color: rgba(102, 126, 234, 0.1);
  border-radius: 20px;
  font-size: 0.9rem;
}

.start-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
  text-align: left;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  font-weight: 600;
  font-size: 0.9rem;
}

.form-group input {
  padding: 12px 16px;
  border: 2px solid rgba(102, 126, 234, 0.3);
  border-radius: 8px;
  font-size: 1rem;
  background-color: rgba(255, 255, 255, 0.1);
  color: inherit;
  transition: all 0.3s ease;
}

.form-group input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.form-group .error {
  color: #f56565;
  font-size: 0.875rem;
}

.difficulty-selector {
  display: flex;
  gap: 10px;
}

.difficulty-btn {
  flex: 1;
  padding: 12px;
  border: 2px solid rgba(102, 126, 234, 0.3);
  border-radius: 8px;
  background-color: rgba(255, 255, 255, 0.05);
  color: inherit;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
}

.difficulty-btn:hover {
  border-color: rgba(102, 126, 234, 0.6);
  background-color: rgba(102, 126, 234, 0.1);
}

.difficulty-btn.active {
  border-color: #667eea;
  background-color: rgba(102, 126, 234, 0.2);
}

.difficulty-emoji {
  font-size: 1.5rem;
}

.difficulty-label {
  font-size: 0.875rem;
  font-weight: 600;
}

.start-btn {
  padding: 16px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.start-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(102, 126, 234, 0.6);
}

.start-btn:active:not(:disabled) {
  transform: translateY(0);
}

.start-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
