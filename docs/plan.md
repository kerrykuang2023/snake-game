# 贪吃蛇游戏项目规划文档

## 项目概述

### 项目名称
贪吃蛇游戏 (Snake Game)

### 项目目标
构建一个功能完整的贪吃蛇游戏，具备现代化的UI设计和良好的用户体验，支持单人游戏模式和排行榜功能。

### 技术栈
- **前端**：Vue 3 + TypeScript + Vite
- **后端**：Node.js + Express + TypeScript
- **数据库**：MySQL
- **测试**：Jest + Vitest + Playwright
- **部署**：Docker + Docker Compose

## 核心功能设计

### 功能模块
1. **游戏核心模块**
   - 蛇的移动控制
   - 食物生成与碰撞检测
   - 分数计算
   - 游戏状态管理（开始、暂停、结束）

2. **用户界面模块**
   - 游戏主界面
   - 开始菜单
   - 游戏设置界面
   - 游戏结束界面

3. **排行榜模块**
   - 最高分记录
   - 历史分数查询
   - 排名展示

4. **游戏设置模块**
   - 难度选择（简单、中等、困难）
   - 速度调节
   - 音效开关

## UI设计规范

### 设计理念
- **极简主义**：清晰简洁的界面设计，突出游戏内��
- **视觉层次**：合理的信息层次，重要的游戏信息醒目显示
- **交互反馈**：流畅的动画效果和即时的用户反馈
- **沉浸体验**：合理的配色和音效设计，增强游戏沉浸感

### 配色方案
```css
/* 主色调 */
--primary-color: #2ecc71;        /* 蛇身颜色 - 鲜绿色 */
--secondary-color: #27ae60;      /* 蛇头颜色 - 深绿色 */
--accent-color: #e74c3c;         /* 食物颜色 - 红色 */
--background-color: #2c3e50;      /* 游戏背景 - 深蓝灰色 */
--grid-color: #34495e;           /* 网格线颜色 */
--text-color: #ecf0f1;           /* 文字颜色 - 浅灰色 */
--success-color: #00b894;        /* 成功提示 */
--warning-color: #fdcb6e;        /* 警告提示 */
--error-color: #d63031;          /* 错误提示 */

/* UI组件颜色 */
--card-bg: #34495e;              /* 卡片背景 */
--button-primary: #2ecc71;       /* 主按钮 */
--button-secondary: #3498db;     /* 次要按钮 */
--button-danger: #e74c3c;       /* 危险按钮 */
```

### 字体规范
```css
--font-family: 'Segoe UI', 'Roboto', 'Helvetica Neue', sans-serif;
--font-size-base: 16px;
--font-size-large: 24px;
--font-size-small: 14px;
```

### 组件设计

#### 1. 游戏画布
- 尺寸：600x600 像素
- 背景：深色网格背景
- 边框：圆角边框，发光效果

#### 2. 控制按钮
- 圆角按钮设计
- 悬停效果：颜色变亮，轻微放大
- 点击效果：按下时的视觉反馈

#### 3. 信息面板
- 分数显示：大字体，醒目位置
- 状态指示：当前游戏状态图标
- 设置选项：图标+文字的组合

#### 4. 排行榜面板
- 列表形式展示
- 前三名特殊标识（金银铜图标）
- 动画效果：新记录高亮显示

### 动画效果
1. **蛇移动动画**：平滑的移动过渡
2. **食物出现动画**：缩放+淡入效果
3. **得分动画**：分数数字跳变+发光效果
4. **游戏结束动画**：屏幕震动+渐隐效果
5. **按钮交互**：悬停和点击的微交互

### 响应式设计
- 支持不同屏幕尺寸的适配
- 移动端：虚拟方向键控制
- 桌面端：键盘方向键/WASD控制

## 数据库设计

### 表结构

#### games表 - 游戏记录
```sql
CREATE TABLE games (
    id INT PRIMARY KEY AUTO_INCREMENT,
    player_name VARCHAR(50) NOT NULL,
    score INT NOT NULL,
    level VARCHAR(20) NOT NULL DEFAULT 'medium',
    duration INT NOT NULL COMMENT '游戏时长(秒)',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_score (score DESC),
    INDEX idx_created (created_at DESC)
);
```

#### settings表 - 游戏设置（预留）
```sql
CREATE TABLE settings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    player_id INT,
    theme VARCHAR(20) DEFAULT 'dark',
    sound_enabled BOOLEAN DEFAULT TRUE,
    difficulty VARCHAR(20) DEFAULT 'medium',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## 开发阶段规划

### Phase 1: MVP核心游戏功能 (第1周)
**目标**：实现基本的贪吃蛇游戏玩法

**前端功能**：
- ✅ 游戏画布渲染
- ✅ 蛇的移动控制（键盘控制）
- ✅ 食物生成和碰撞检测
- ✅ 分数计算和显示
- ✅ 游戏开始/暂停/结束控制
- ✅ 基础UI界面（游戏区域、分数显示、控制按钮）

**后端功能**：
- ✅ 项目基础架构搭建
- ✅ 基本的游戏状态管理
- ✅ API接口设计框架
- ✅ 数据库连接配置

**测试要求**：
- 单元测试：核心游戏逻辑
- 集成测试：前后端接口
- E2E测试：完整游戏流程

**交付物**：
- 可运行的基础游戏
- 测试报告
- 部署验证文档
- 用户体验测试报告

### Phase 2: 游戏增强功能 (第2周)
**目标**：添加游戏设置和多难度支持

**前端功能**：
- ✅ 游戏设置界面
- ✅ 难度选择（简单、中等、困难）
- ✅ 速度调节功能
- ✅ 游戏暂停/继续功能
- ✅ 重新开始功能
- ✅ UI美化和动画效果

**后端功能**：
- ✅ 游戏设置API
- ✅ 难度��置管理
- ✅ 游戏状态持久化

**测试要求**：
- 功能测试：所有新增功能
- UI测试：界面交互流程
- 性能测试：不同难度下的性能

**交付物**：
- 增强版游戏
- 功能测试报告
- 性能测试报告

### Phase 3: 排行榜功能 (第3周)
**目标**：实现排行榜和最高分记录

**前端功能**：
- ✅ 排行榜界面
- ✅ 最高分显示
- ✅ 历史记录查询
- ✅ 排名动画效果

**后端功能**：
- ✅ 游戏记录API
- ✅ 排行榜查询API
- ✅ 数据库表设计和实现
- ✅ 数据统计功能

**测试要求**：
- 数据完整性测试
- 并发测试
- API性能测试

**交付物**：
- 完整的排行榜功能
- 数据库设计文档
- API文档
- 性能测试报告

### Phase 4: 优化和完善 (第4周)
**目标**：性能优化和用户体验提升

**优化项目**：
- ✅ 游戏性能优化
- ✅ UI/UX优化
- ✅ 移动端适配
- ✅ 音效系统
- ✅ 错误处理完善
- ✅ 日志系统

**测试要求**：
- 全面回归测试
- 压力测试
- 跨浏览器测试
- 移动端兼容性测试

**交付物**：
- 完整的生产版本
- 全面的测试报告
- 用户手册
- 部署文档

## 技术架构设计

### 前端架构
```
snake-game/frontend/
├── src/
│   ├── components/          # Vue组件
│   │   ├── GameCanvas.vue   # 游戏画布组件
│   │   ├── ScoreBoard.vue   # 分数板组件
│   │   ├── ControlPanel.vue # 控制面板组件
│   │   ├── Leaderboard.vue  # 排行榜组件
│   │   └── SettingsPanel.vue # 设置面板组件
│   ├── composables/         # 组合式函数
│   │   ├── useGameState.ts  # 游戏状态管理
│   │   ├── useGameControls.ts # 游戏控制逻辑
│   │   └── useLeaderboard.ts # 排行榜逻辑
│   ├── services/            # API服务
│   │   └── gameService.ts   # 游戏API服务
│   ├── types/               # TypeScript类型定义
│   │   └── game.ts          # 游戏相关类型
│   ├── utils/               # 工具函数
│   │   ├── canvas.ts        # 画布工具
│   │   └── validation.ts    # 验证工具
│   ├── App.vue              # 根组件
│   └── main.ts              # 入口文件
├── tests/                   # 测试文件
│   ├── unit/                # 单元测试
│   ├── integration/         # 集成测试
│   └── e2e/                 # E2E测试
├── public/                  # 静态资源
└── package.json
```

### 后端架构
```
snake-game/backend/
├── src/
│   ├── controllers/         # 控制器
│   │   ├── gameController.ts # 游戏控制器
│   │   └── leaderboardController.ts # 排行榜控制器
│   ├── services/            # 业务逻辑
│   │   ├── gameService.ts   # 游戏服务
│   │   └── leaderboardService.ts # 排行榜服务
│   ├── models/              # 数据模型
│   │   ├── Game.ts          # 游戏模型
│   │   └── database.ts      # 数据库配置
│   ├── routes/              # 路由
│   │   ├── gameRoutes.ts    # 游戏路由
│   │   └── leaderboardRoutes.ts # 排行榜路由
│   ├── middleware/         # 中间件
│   │   ├── errorHandler.ts  # 错误处理
│   │   └── logger.ts        # 日志中间件
│   ├── types/               # TypeScript类型
│   │   └── index.ts         # 类型定义
│   ├── utils/               # 工具函数
│   │   └── validation.ts    # 验证工具
│   └── server.ts            # 服务器入口
├── tests/                   # 测试文件
│   ├── unit/                # 单元测试
│   ├── integration/         # 集成测试
│   └── e2e/                 # E2E测试
├── config/                  # 配置文件
│   ├── database.ts          # 数据库配置
│   └── app.ts               # 应用配置
└── package.json
```

### 数据库设计
```
snake-game/database/
├── init.sql                 # 数据库初始化脚本
├── schema.sql               # 表结构定义
└── seeds.sql                # 测试数据
```

## API设计

### 游戏相关API

#### 保存游戏记录
```
POST /api/games
Request:
{
  "playerName": "Player1",
  "score": 100,
  "level": "medium",
  "duration": 120
}

Response:
{
  "success": true,
  "data": {
    "id": 1,
    "playerName": "Player1",
    "score": 100,
    "level": "medium",
    "duration": 120,
    "createdAt": "2024-03-14T10:00:00Z"
  }
}
```

#### 获取排行榜
```
GET /api/leaderboard?limit=10&level=medium

Response:
{
  "success": true,
  "data": [
    {
      "rank": 1,
      "playerName": "Player1",
      "score": 500,
      "level": "medium",
      "duration": 300,
      "createdAt": "2024-03-14T10:00:00Z"
    }
  ]
}
```

#### 获取个人最高分
```
GET /api/games/highscore?playerName=Player1

Response:
{
  "success": true,
  "data": {
    "playerName": "Player1",
    "highScore": 500,
    "gamesPlayed": 10,
    "bestGame": {
      "score": 500,
      "level": "medium",
      "duration": 300
    }
  }
}
```

## 测试策略

### 单元测试
- **前端**：使用Vitest测试组件和组合式函数
- **后端**：使用Jest测试服务和控制器

### 集成测试
- API接口测试
- 数据库操作测试
- 前后端集成测试

### E2E测试
- 使用Playwright进行端到端测试
- 测试完整的用户流程
- 自动化UI操作测试

### 测试覆盖率
- 核心业务逻辑：≥80%
- API接口：100%
- 关键用户流程：100%

## 部署架构

### Docker容器化
- 前端：Nginx容器
- 后端：Node.js容器
- 数据库：MySQL容器

### Docker Compose配置
```yaml
version: '3.8'
services:
  frontend:
    build: ./frontend
    ports:
      - "3000:80"
    depends_on:
      - backend

  backend:
    build: ./backend
    ports:
      - "5000:5000"
    depends_on:
      - database
    environment:
      - DB_HOST=database
      - DB_USER=root
      - DB_PASSWORD=secret
      - DB_NAME=snake_game

  database:
    image: mysql:8.0
    environment:
      - MYSQL_ROOT_PASSWORD=secret
      - MYSQL_DATABASE=snake_game
    volumes:
      - mysql_data:/var/lib/mysql

volumes:
  mysql_data:
```

## 项目时间表

| 阶段 | 功能 | 时间 | 交付物 |
|------|------|------|--------|
| Phase 1 | MVP核心功能 | 第1周 | 可运行游戏、测试报告 |
| Phase 2 | 游戏增强功能 | 第2周 | 增强版游戏、功能测试报告 |
| Phase 3 | 排行榜功能 | 第3周 | 完整排行榜、API文档 |
| Phase 4 | 优化完善 | 第4周 | 生产版本、完整文档 |

## 风险管理

### 技术风险
- **性能问题**：游戏渲染性能优化
- **数据库并发**：高并发下的数据一致性
- **跨平台兼容**：不同浏览器的兼容性

### 缓解措施
- 性能监控和优化
- 数据库索引优化
- 充分的跨浏览器测试

## 成功标准

### 功能完整性
- ✅ 所有核心功能正常运行
- ✅ 排行榜功能完整
- ✅ 游戏设置功能完善

### 性能指标
- 游戏帧率：≥60 FPS
- API响应时间：<100ms
- 页面加载时间：<2s

### 用户体验
- UI界面美观友好
- 操作流畅自然
- 响应及时准确

### 测试覆盖
- 单元测试覆盖率≥80%
- 所有E2E测试通过
- 无严重bug

## 文档要求

### 技术文档
- 架构设计文档
- API接口文档
- 数据库设计文档
- 部署运维文档

### 用户文档
- 用户操作手册
- 功能说明文档
- 常见问题解答

### 开发文档
- 开发环境搭建指南
- 代码规范文档
- 测试指南
