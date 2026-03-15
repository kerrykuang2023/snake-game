# 贪吃蛇游戏项目文件树

## 完整项目结构

```
snake-game/
│
├── 📄 README.md                          # 项目说明文档
├── 🐳 docker-compose.yml                 # Docker编排配置
│
├── 📂 backend/                           # 后端服务
│   ├── 📄 package.json                   # 依赖配置 ✅
│   ├── 📄 tsconfig.json                  # TypeScript配置 ✅
│   ├── 📄 jest.config.js                 # Jest测试配置 ✅
│   ├── 📄 Dockerfile                     # Docker配置 ✅
│   ├── 📄 .env.example                   # 环境变量模板 ✅
│   │
│   ├── 📂 src/                           # 源代码目录（待创建）
│   │   ├── 📂 controllers/               # 控制器层
│   │   │   ├── 📄 gameController.ts
│   │   │   └── 📄 leaderboardController.ts
│   │   │
│   │   ├── 📂 services/                  # 业务逻辑层
│   │   │   ├── 📄 gameService.ts
│   │   │   └── 📄 leaderboardService.ts
│   │   │
│   │   ├── 📂 models/                    # 数据模型
│   │   │   ├── 📄 Game.ts
│   │   │   └── 📄 database.ts
│   │   │
│   │   ├── 📂 routes/                    # 路由层
│   │   │   ├── 📄 gameRoutes.ts
│   │   │   └── 📄 leaderboardRoutes.ts
│   │   │
│   │   ├── 📂 middleware/                # 中间件
│   │   │   ├── 📄 errorHandler.ts
│   │   │   └── 📄 logger.ts
│   │   │
│   │   ├── 📂 types/                     # TypeScript类型
│   │   │   └── 📄 index.ts
│   │   │
│   │   ├── 📂 utils/                     # 工具函数
│   │   │   └── 📄 validation.ts
│   │   │
│   │   └── 📄 server.ts                  # 服务器入口
│   │
│   └── 📂 tests/                         # 测试目录（待创建）
│       ├── 📂 unit/                      # 单元测试
│       ├── 📂 integration/               # 集成测试
│       └── 📂 e2e/                       # E2E测试
│
├── 📂 frontend/                          # 前端应用
│   ├── 📄 package.json                   # 依赖配置 ✅
│   ├── 📄 tsconfig.json                  # TypeScript配置 ✅
│   ├── 📄 vite.config.ts                 # Vite配置 ✅
│   ├── 📄 playwright.config.ts           # Playwright配置 ✅
│   ├── 📄 Dockerfile                     # Docker配置 ✅
│   ├── 📄 nginx.conf                     # Nginx配置 ✅
│   ├── 📄 .env.example                   # 环境变量模板 ✅
│   ├── 📄 index.html                     # HTML入口 ✅
│   │
│   ├── 📂 public/                        # 静态资源（待创建）
│   │   ├── 📂 images/
│   │   └── 📂 sounds/
│   │
│   ├── 📂 src/                           # 源代码目录
│   │   ├── 📄 main.ts                    # 应用入口
│   │   ├── 📄 App.vue                    # 根组件
│   │   │
│   │   ├── 📂 components/                # Vue组件
│   │   │   ├── 📄 GameCanvas.vue         # 游戏画布组件
│   │   │   ├── 📄 ScoreBoard.vue         # 分数板组件
│   │   │   ├── 📄 ControlPanel.vue       # 控制面板组件
│   │   │   ├── 📄 Leaderboard.vue        # 排行榜组件
│   │   │   └── 📄 SettingsPanel.vue      # 设置面板组件
│   │   │
│   │   ├── 📂 composables/               # 组合式函数
│   │   │   ├── 📄 useGameState.ts        # 游戏状态管理 ✅
│   │   │   ├── 📄 useGameControls.ts     # 游戏控制逻辑
│   │   │   └── 📄 useLeaderboard.ts      # 排行榜逻辑
│   │   │
│   │   ├── 📂 services/                  # API服务
│   │   │   └── 📄 gameService.ts         # 游戏API服务
│   │   │
│   │   ├── 📂 types/                     # TypeScript类型
│   │   │   └── 📄 game.ts                # 游戏相关类型 ✅
│   │   │
│   │   ├── 📂 utils/                     # 工具函数
│   │   │   ├── 📄 canvas.ts              # 画布工具
│   │   │   └── 📄 validation.ts          # 验证工具
│   │   │
│   │   └── 📂 assets/                    # 资源文件
│   │       └── 📂 styles/
│   │           └── 📄 main.css
│   │
│   └── 📂 tests/                         # 测试目录（待创建）
│       ├── 📂 unit/                      # 单元测试
│       ├── 📂 integration/               # 集成测试
│       └── 📂 e2e/                       # E2E测试
│
├── 📂 database/                           # 数据库
│   └── 📄 init.sql                       # 初始化脚本 ✅
│
├── 📂 docs/                              # 项目文档
│   ├── 📄 plan.md                        # 项目规划文档 ✅
│   ├── 📄 coding-standards.md            # 代码规范文档 ✅
│   ├── 📄 project-init-success.md        # 初始化成功报告 ✅
│   ├── 📄 project-structure.md           # 本文件
│   ├── 📂 deployment/                    # 部署文档（待创建）
│   └── 📂 user-testing/                  # 用户测试报告（待创建）
│
└── 📂 tests/                             # 集成测试（待创建）
    ├── 📂 integration/
    └── 📂 e2e/

---

## 图例说明

- ✅  已创建的文件
- 📁  目录
- 📄  文件
- 🎨  前端相关
- ⚙️  后端相关
- 🗄️  数据库相关
- 📋  文档相关
- 🧪  测试相关

---

## 技术栈映射

```
前端技术栈 (frontend/)
├── Vue 3           🎨
├── TypeScript      📝
├── Vite            ⚡
├── Pinia          💾
├── Vue Router     🚦
├── Vitest         🧪
├── Playwright     🎭
└── Nginx          🌐

后端技术栈 (backend/)
├── Node.js        🔧
├── Express        🚀
├── TypeScript     📝
├── MySQL         🗄️
├── Winston       📊
└── Jest          🧪

开发工具
├── Docker        🐳
├── Docker Compose 🐳
├── ESLint        📏
└── Prettier      ✨
```

---

## 开发进度追踪

### ✅ 已完成 (初始化阶段)
- [x] 项目规划文档
- [x] 代码规范文档
- [x] 项目结构搭建
- [x] 配置文件准备
- [x] 数据库设计
- [x] 类型定义

### 🚧 进行中 (Phase 1 - MVP)
- [ ] 后端基础架构
- [ ] 前端游戏组件
- [ ] 游戏核心逻辑
- [ ] 单元测试
- [ ] 集成测试
- [ ] E2E测试
- [ ] 部署验证

### 📋 待开始 (Phase 2-4)
- [ ] Phase 2: 游戏增强功能
- [ ] Phase 3: 排行榜功能
- [ ] Phase 4: 优化完善

---

## 文件用途说明

### 核心配置文件
| 文件路径 | 用途 |
|---------|------|
| `docker-compose.yml` | Docker容器编排，一键启动全部服务 |
| `frontend/package.json` | 前端依赖和脚本配置 |
| `backend/package.json` | 后端依赖和脚本配置 |
| `frontend/vite.config.ts` | 前端开发服务器和构建配置 |
| `backend/tsconfig.json` | 后端TypeScript编译配置 |

### 业务逻辑文件
| 文件路径 | 用途 |
|---------|------|
| `frontend/src/types/game.ts` | 游戏相关的TypeScript类型定义 |
| `frontend/src/components/` | Vue组件，包含游戏UI的所有部分 |
| `backend/src/controllers/` | 请求处理控制器 |
| `backend/src/services/` | 业务逻辑服务层 |

### 测试文件
| 文件路径 | ��途 |
|---------|------|
| `frontend/playwright.config.ts` | E2E测试配置 |
| `backend/jest.config.js` | 单元和集成测试配置 |
| `frontend/tests/` | 前端测试用例 |
| `backend/tests/` | 后端测试用例 |

### 文档文件
| 文件路径 | 用途 |
|---------|------|
| `docs/plan.md` | 完整的项目规划文档 |
| `docs/coding-standards.md` | 代码规范和质量标准 |
| `docs/project-init-success.md` | 项目初始化成功报告 |
| `README.md` | 项目说明和快速开始指南 |

---

## 快速导航

### 📖 文档
- [项目规划](../docs/plan.md)
- [代码规范](../docs/coding-standards.md)
- [初始化报告](../docs/project-init-success.md)

### 🎨 前端
- [入口文件](../frontend/src/main.ts)
- [根组件](../frontend/src/App.vue)
- [类型定义](../frontend/src/types/game.ts)
- [Vite配置](../frontend/vite.config.ts)

### ⚙️ 后端
- [服务器入口](../backend/src/server.ts) (待创建)
- [测试配置](../backend/jest.config.js)
- [TypeScript配置](../backend/tsconfig.json)

### 🗄️ 数据库
- [初始化脚本](../database/init.sql)

---

## 开发工作流

```mermaid
graph LR
    A[需求分析] --> B[设计阶段]
    B --> C[开发实现]
    C --> D[单元测试]
    D --> E[集成测试]
    E --> F[E2E测试]
    F --> G[代码审查]
    G --> H[部署验证]
    H --> I[文档更新]
    I --> J[完成]
```

---

*文档创建时间: 2024-03-14*
*最后更新时间: 2024-03-14*
