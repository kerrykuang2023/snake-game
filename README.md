# 贪吃蛇游戏项目

## 项目简介

一个现代化的贪吃蛇游戏，采用前后端分离架构，支持多种游戏难度和排行榜功能。

## 技术栈

- **前端**: Vue 3 + TypeScript + Vite
- **后端**: Node.js + Express + TypeScript
- **数据库**: MySQL 8.0
- **测试**: Vitest + Jest + Playwright
- **部署**: Docker + Docker Compose

## 项目结构

```
snake-game/
├── backend/              # 后端服务
│   ├── src/
│   ├── tests/
│   └── package.json
├── frontend/             # 前端应用
│   ├── src/
│   ├── tests/
│   └── package.json
├── database/             # 数据库脚本
│   ├── init.sql
│   └── schema.sql
├── docs/                 # 项目文档
│   ├── plan.md          # 项目规划文档
│   └── coding-standards.md # 代码规范
└── tests/               # 集成测试
```

## 快速开始

### 前置要求

- Node.js >= 18.0
- MySQL >= 8.0
- Docker >= 20.0 (可选)

### 安装依赖

```bash
# 安装前端依赖
cd frontend
npm install

# 安装后端依赖
cd ../backend
npm install
```

### 数据库设置

```bash
# 创建数据库
mysql -u root -p < database/init.sql

# 创建表结构
mysql -u root -p snake_game < database/schema.sql
```

### 运行项目

#### 开发环境

```bash
# 启动后端 (端口 5000)
cd backend
npm run dev

# 启动前端 (端口 3000)
cd frontend
npm run dev
```

#### 生产环境 (Docker)

```bash
# 构建并启动所有服务
docker-compose up --build

# 访问应用
# 前端: http://localhost:3000
# 后端: http://localhost:5000
```

## 功能特性

### Phase 1 - MVP核心功能 ✅
- 基础游戏玩法
- 蛇的移动控制
- 食物生成和碰撞检测
- 分数计算和显示
- 游戏开始/暂停/结束控制

### Phase 2 - 游戏增强功能 🚧
- 多难度选择 (简单/中等/困难)
- 游戏设置界面
- 速度调节功能
- UI美化和动画效果

### Phase 3 - 排行榜功能 📋
- 最高分记录
- 排行榜展示
- 历史记录查询
- 排名动画效果

### Phase 4 - 优化完善 🔧
- 性能优化
- 移动端适配
- 音效系统
- 错误处理完善

## API文档

### 保存游戏记录
```
POST /api/games
Content-Type: application/json

{
  "playerName": "Player1",
  "score": 100,
  "level": "medium",
  "duration": 120
}
```

### 获取排行榜
```
GET /api/leaderboard?limit=10&level=medium
```

### 获取个人最高分
```
GET /api/games/highscore?playerName=Player1
```

详细API文档请查看 [API文档](./docs/api-documentation.md)

## 测试

### 运行测试

```bash
# 前端单元测试
cd frontend
npm run test

# 后端单元测试
cd backend
npm run test

# E2E测试
npm run test:e2e
```

### 查看测试覆盖率

```bash
# 前端覆盖率
cd frontend
npm run test:coverage

# 后端覆盖率
cd backend
npm run test:coverage
```

## 开发规范

### 代码规范
- 遵循TypeScript严格模式
- 使用ESLint进行代码检查
- 使用Prettier进行代码格式化
- 遵循项目编码规范 [coding-standards.md](./docs/coding-standards.md)

### Git提交规范
```
<type>(<scope>): <subject>

类型:
- feat: 新功能
- fix: 修复bug
- docs: 文档更新
- style: 代码格式
- refactor: 重构
- test: 测试
- chore: 构建/工具
```

### 分支策略
- `main`: 主分支，稳定版本
- `develop`: 开发分支
- `feature/*`: 功能分支
- `bugfix/*`: 修复分支
- `hotfix/*`: 紧急修复

## 部署

### Docker部署
```bash
# 构建镜像
docker-compose build

# 启动服务
docker-compose up -d

# 查看日志
docker-compose logs -f

# 停止服务
docker-compose down
```

### 环境变量

创建 `.env` 文件：

```env
# 后端配置
NODE_ENV=production
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=snake_game

# 前端配置
VITE_API_BASE_URL=http://localhost:5000
```

## 性能指标

- 游戏帧率: ≥60 FPS
- API响应时间: <100ms
- 页面加载时间: <2s
- 单元测试覆盖率: ≥80%

## 贡献指南

1. Fork 本项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'feat: 添加某个功能'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

## 许可证

本项目采用 MIT 许可证 - 详见 [LICENSE](LICENSE) 文件

## 联系方式

- 项目地址: [GitHub Repository](https://github.com/yourusername/snake-game)
- 问题反馈: [Issues](https://github.com/yourusername/snake-game/issues)

## 更新日志

### v0.1.0 (2024-03-14)
- 🎉 项目初始化
- ✅ 完成项目规划和文档
- ✅ 搭建基础架构

## 致谢

感谢所有为本项目做出贡献的开发者！
