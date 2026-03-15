# 贪吃蛇游戏项目代码规范

## TypeScript代码规范

### 基本规范
1. **严格模式**：必须启用TypeScript严格模式
2. **类型安全**：所有变量必须明确指定类型，避免使用`any`
3. **命名规范**：
   - 类名：PascalCase (如 `GameController`)
   - 接口名：PascalCase，以I开头 (如 `IGameService`)
   - 函数/方法：camelCase (如 `startGame`)
   - 常量：UPPER_SNAKE_CASE (如 `MAX_SCORE`)
   - 私有成员：以下划线开头 (如 `_privateMethod`)

### 类型定义
```typescript
// ✅ 正确：明确的接口定义
interface GameState {
  score: number;
  level: 'easy' | 'medium' | 'hard';
  isPlaying: boolean;
  isPaused: boolean;
}

// ❌ 错误：使用any
const data: any = {};

// ✅ 正确：使用泛型
function createArray<T>(item: T, count: number): T[] {
  return Array(count).fill(item);
}
```

### 函数规范
```typescript
// ✅ 正确：明确的参数类型和返回类型
function calculateScore(basePoints: number, multiplier: number): number {
  return basePoints * multiplier;
}

// ✅ 正确：使用可选参数
function startGame(playerName: string, level?: string): void {
  // 实现
}

// ✅ 正确：使用默认参数
function setGameSpeed(speed: number = 1.0): void {
  // 实现
}
```

### 异步处理
```typescript
// ✅ 正确：使用async/await
async function saveGameRecord(gameData: GameRecord): Promise<void> {
  try {
    await database.save(gameData);
  } catch (error) {
    logger.error('保存游戏记录失败', error);
    throw error;
  }
}

// ❌ 错误：使用Promise链
function saveGameRecord(gameData: GameRecord): Promise<void> {
  return database.save(gameData)
    .then(() => { /* ... */ })
    .catch(error => { /* ... */ });
}
```

### 错误处理
```typescript
// ✅ 正确：明确的错误类型
class GameError extends Error {
  constructor(
    message: string,
    public code: string,
    public statusCode: number = 500
  ) {
    super(message);
    this.name = 'GameError';
  }
}

// ✅ 正确：错误处理中间件
function errorHandler(error: Error, req: Request, res: Response, next: NextFunction) {
  if (error instanceof GameError) {
    res.status(error.statusCode).json({
      success: false,
      error: error.message,
      code: error.code
    });
  } else {
    res.status(500).json({
      success: false,
      error: '服务器内部错误'
    });
  }
}
```

## Vue.js代码规范

### 组件结构
```vue
<script setup lang="ts">
// 1. 导入
import { ref, computed, onMounted } from 'vue';
import { useGameState } from '@/composables/useGameState';

// 2. 接口定义
interface Props {
  initialScore?: number;
  gameLevel?: 'easy' | 'medium' | 'hard';
}

// 3. Props定义
const props = withDefaults(defineProps<Props>(), {
  initialScore: 0,
  gameLevel: 'medium'
});

// 4. Emits定义
const emit = defineEmits<{
  (e: 'game-over', score: number): void;
  (e: 'score-change', newScore: number): void;
}>();

// 5. 组合式函数
const { gameState, startGame, pauseGame } = useGameState();

// 6. 响应式数据
const currentScore = ref(props.initialScore);
const isGameRunning = ref(false);

// 7. 计算属性
const displayScore = computed(() => {
  return currentScore.value.toLocaleString();
});

// 8. 方法
const handleGameOver = () => {
  emit('game-over', currentScore.value);
};

// 9. 生命周期
onMounted(() => {
  // 初始化逻辑
});
</script>

<template>
  <!-- 10. 模板 -->
  <div class="game-container">
    <div class="score-display">{{ displayScore }}</div>
  </div>
</template>

<style scoped>
/* 11. 样式 */
.game-container {
  padding: 20px;
}
</style>
```

### 组合式函数规范
```typescript
// ✅ 正确：组合式函数模式
import { ref, computed, watch } from 'vue';

export function useGameState() {
  // 状态
  const state = ref<GameState>({
    score: 0,
    level: 'medium',
    isPlaying: false,
    isPaused: false
  });

  // 计算属性
  const canPause = computed(() => state.value.isPlaying && !state.value.isPaused);

  // 方法
  const startGame = () => {
    state.value.isPlaying = true;
    state.value.isPaused = false;
    state.value.score = 0;
  };

  const pauseGame = () => {
    if (canPause.value) {
      state.value.isPaused = true;
    }
  };

  const resumeGame = () => {
    state.value.isPaused = false;
  };

  const endGame = () => {
    state.value.isPlaying = false;
    state.value.isPaused = false;
  };

  return {
    state,
    canPause,
    startGame,
    pauseGame,
    resumeGame,
    endGame
  };
}
```

## 数据库SQL规范

### 表命名规范
- 表名：小写+下划线 (如 `game_records`)
- 字段名：小写+下划线 (如 `player_name`)
- 主键：`id`
- 外键：`table_id` 格式 (如 `player_id`)

### SQL编写规范
```sql
-- ✅ 正确：清晰的表结构和注释
CREATE TABLE game_records (
    id INT PRIMARY KEY AUTO_INCREMENT COMMENT '记录ID',
    player_name VARCHAR(50) NOT NULL COMMENT '玩家名称',
    score INT NOT NULL COMMENT '游戏分数',
    level ENUM('easy', 'medium', 'hard') NOT NULL DEFAULT 'medium' COMMENT '游戏难度',
    duration INT NOT NULL COMMENT '游戏时长(秒)',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',

    INDEX idx_score (score DESC),
    INDEX idx_player (player_name),
    INDEX idx_created (created_at DESC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='游戏记录表';

-- ✅ 正确：使用参数化查询（在应用代码中）
-- ❌ 错误：字符串拼接SQL
```

## 测试代码规范

### 单元测试
```typescript
import { describe, it, expect, beforeEach } from 'vitest';
import { GameService } from '@/services/GameService';

describe('GameService', () => {
  let gameService: GameService;

  beforeEach(() => {
    gameService = new GameService();
  });

  describe('calculateScore', () => {
    it('应该正确计算基础分数', () => {
      const score = gameService.calculateScore(10, 2);
      expect(score).toBe(20);
    });

    it('应该处理零分数', () => {
      const score = gameService.calculateScore(0, 5);
      expect(score).toBe(0);
    });

    it('应该抛出错误当乘数为负数', () => {
      expect(() => {
        gameService.calculateScore(10, -1);
      }).toThrow('乘数不能为负数');
    });
  });
});
```

### 集成测试
```typescript
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import { app } from '@/app';

describe('Game API Integration Tests', () => {
  beforeAll(async () => {
    // 设置测试数据库
  });

  afterAll(async () => {
    // 清理测试数据
  });

  it('POST /api/games 应该保存游戏记录', async () => {
    const response = await request(app)
      .post('/api/games')
      .send({
        playerName: 'TestPlayer',
        score: 100,
        level: 'medium',
        duration: 120
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.score).toBe(100);
  });
});
```

### E2E测试
```typescript
import { test, expect } from '@playwright/test';

test('完整游戏流程测试', async ({ page }) => {
  await page.goto('http://localhost:3000');

  // 点击开始游戏
  await page.click('[data-testid="start-button"]');

  // 等待游戏开始
  await expect(page.locator('[data-testid="game-status"]')).toHaveText('游戏中');

  // 模拟键盘控制
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowDown');

  // 验证分数增加
  const score = await page.locator('[data-testid="score-display"]').textContent();
  expect(parseInt(score || '0')).toBeGreaterThan(0);
});
```

## Git提交规范

### 提交信息格式
```
<type>(<scope>): <subject>

<body>

<footer>
```

### 类型 (type)
- `feat`: 新功能
- `fix`: 修复bug
- `docs`: 文档更新
- `style`: 代码格式调整
- `refactor`: 重构代码
- `perf`: 性能优化
- `test`: 测试相关
- `chore`: 构建/工具相关

### 示例
```bash
feat(backend): 添加排行榜API接口

实现排行榜的查询和排序功能，支持按难度筛选

- 新增 GET /api/leaderboard 接口
- 支持按分数排序
- 添加分页功能

Closes #123
```

## 文档规范

### 代码注释
```typescript
/**
 * 计算游戏分数
 * @param basePoints - 基础分数
 * @param multiplier - 倍数 (必须大于0)
 * @returns 计算后的分数
 * @throws 当multiplier小于等于0时抛出错误
 */
function calculateScore(basePoints: number, multiplier: number): number {
  if (multiplier <= 0) {
    throw new Error('倍数必须大于0');
  }
  return basePoints * multiplier;
}
```

### API文档
```typescript
/**
 * 保存游戏记录
 * @route POST /api/games
 * @param {GameRecord} gameData - 游戏数据
 * @returns {Promise<{success: boolean, data: GameRecord}>} 保存结果
 * @throws {400} 当数据验证失败时
 * @throws {500} 当服务器错误时
 */
async function saveGameRecord(gameData: GameRecord): Promise<ApiResponse<GameRecord>> {
  // 实现
}
```

## 性能优化规范

### 前端性能
1. **组件懒加载**：大型组件使用动态导入
2. **计算属性缓存**：合理使用computed
3. **事件防抖**：频繁事件使用debounce
4. **虚拟滚动**：长列表使用虚拟滚动

### 后端性能
1. **数据库查询优化**：使用索引，避免N+1查询
2. **缓存策略**：热门数据使用缓存
3. **连接池管理**：合理配置数据库连接池
4. **异步处理**：耗时操作使用异步处理

## 安全规范

### 输入验证
```typescript
// ✅ 正确：输入验证
function validatePlayerName(name: string): boolean {
  const trimmedName = name.trim();
  const isValidLength = trimmedName.length >= 2 && trimmedName.length <= 50;
  const isValidChars = /^[a-zA-Z0-9_\u4e00-\u9fa5]+$/.test(trimmedName);
  return isValidLength && isValidChars;
}

// ✅ 正确：使用参数化查询
async function getPlayerGames(playerName: string): Promise<GameRecord[]> {
  return database.query(
    'SELECT * FROM game_records WHERE player_name = ?',
    [playerName]
  );
}
```

### XSS防护
```vue
<!-- ✅ 正确：Vue自动转义 -->
<template>
  <div>{{ playerName }}</div>
</template>

<!-- ❌ 错误：使用v-html时要谨慎 -->
<template>
  <div v-html="userContent"></div>
</template>
```

## 代码审查清单

### 功能完整性
- [ ] 功能需求是否完全实现
- [ ] 边界情况是否处理
- [ ] 错误处理是否完善

### 代码质量
- [ ] 代码结构清晰，可读性好
- [ ] 命名规范，语义明确
- [ ] 无冗余代码和注释
- [ ] 遵循项目编码规范

### 性能考虑
- [ ] 无明显的性能问题
- [ ] 数据库查询优化
- [ ] 内存使用合理

### 测试覆盖
- [ ] 单元测试覆盖率达标
- [ ] 关键功能有集成测试
- [ ] 主要用户流程有E2E测试

### 安全性
- [ ] 输入验证完善
- [ ] 无SQL注入风险
- [ ] 无XSS漏洞
- [ ] 敏感数据处理正确
