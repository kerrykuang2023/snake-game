import { test, expect } from '@playwright/test';

test.describe('贪吃蛇游戏 E2E 测试', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000');
  });

  test('应该显示游戏主界面', async ({ page }) => {
    // 检查页面标题
    await expect(page).toHaveTitle(/贪吃蛇游戏/);

    // 检查主界面元素
    await expect(page.locator('.app-title')).toContainText('贪吃蛇游戏');
    await expect(page.locator('.score-board')).toBeVisible();
    await expect(page.locator('.game-canvas')).toBeVisible();
    await expect(page.locator('.control-panel')).toBeVisible();
  });

  test('应该显示初始游戏状态', async ({ page }) => {
    // 检查分数显示
    const scoreValue = page.locator('.score-value');
    await expect(scoreValue).toHaveText('0');

    // 检查状态显示
    const statusValue = page.locator('.status-value');
    await expect(statusValue).toContainText('等待开始');

    // 检查难度显示
    const levelValue = page.locator('.level-value');
    await expect(levelValue).toContainText('中等');
  });

  test('应该能够开始游戏', async ({ page }) => {
    // 点击开始游戏按钮
    await page.click('.btn-primary');

    // 等待游戏状态变化
    await expect(page.locator('.status-value')).toContainText('游戏中');

    // 检查开始按钮消失
    await expect(page.locator('.btn-primary')).not.toBeVisible();
  });

  test('应该能够暂停游戏', async ({ page }) => {
    // 先开始游戏
    await page.click('.btn-primary');
    await expect(page.locator('.status-value')).toContainText('游戏中');

    // 点击暂停按钮
    await page.click('.btn-warning');

    // 检查状态变为暂停
    await expect(page.locator('.status-value')).toContainText('已暂停');
  });

  test('应该能够继续游戏', async ({ page }) => {
    // 开始游戏
    await page.click('.btn-primary');
    await expect(page.locator('.status-value')).toContainText('游戏中');

    // 暂停游戏
    await page.click('.btn-warning');
    await expect(page.locator('.status-value')).toContainText('已暂停');

    // 继续游戏
    await page.click('.btn-success');
    await expect(page.locator('.status-value')).toContainText('游戏中');
  });

  test('应该能够重新开始游戏', async ({ page }) => {
    // 开始游戏
    await page.click('.btn-primary');
    await expect(page.locator('.status-value')).toContainText('游戏中');

    // 点击重新开始按钮
    await page.click('.btn-danger');

    // 检查游戏重置为空闲状态
    await expect(page.locator('.status-value')).toContainText('等待开始');
    await expect(page.locator('.score-value')).toHaveText('0');
  });

  test('应该能够切换游戏难度', async ({ page }) => {
    // 切换到简单难度
    await page.click('.difficulty-btn:has-text("简单")');
    await expect(page.locator('.level-value')).toContainText('简单');

    // 切换到中等难度
    await page.click('.difficulty-btn:has-text("中等")');
    await expect(page.locator('.level-value')).toContainText('中等');

    // 切换到困难难度
    await page.click('.difficulty-btn:has-text("困难")');
    await expect(page.locator('.level-value')).toContainText('困难');
  });

  test('应该能够使用键盘控制蛇', async ({ page }) => {
    // 开始游戏
    await page.click('.btn-primary');
    await expect(page.locator('.status-value')).toContainText('游戏中');

    // 测试方向键
    await page.keyboard.press('ArrowUp');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowRight');

    // 测试WASD键
    await page.keyboard.press('w');
    await page.keyboard.press('s');
    await page.keyboard.press('a');
    await page.keyboard.press('d');

    // 游戏应该仍在进行中
    await expect(page.locator('.status-value')).toContainText('游戏中');
  });

  test('应该能够使用空格键控制游戏', async ({ page }) => {
    // 按空格键开始游戏
    await page.keyboard.press(' ');
    await expect(page.locator('.status-value')).toContainText('游戏中');

    // 等待一小段时间
    await page.waitForTimeout(100);

    // 按空格键暂停游戏
    await page.keyboard.press(' ');
    await expect(page.locator('.status-value')).toContainText('已暂停');
  });

  test('应该显示操作提示', async ({ page }) => {
    // 检查操作提示区域
    await expect(page.locator('.game-tips')).toBeVisible();

    // 检查各种提示
    await expect(page.locator('.tip-key:has-text("空格")')).toBeVisible();
    await expect(page.locator('.tip-key:has-text("↑↓←→")')).toBeVisible();
    await expect(page.locator('.tip-key:has-text("WASD")')).toBeVisible();
  });

  test('应该响应窗口大小变化', async ({ page }) => {
    // 检查初始状态
    await expect(page.locator('.game-canvas')).toBeVisible();

    // 改变窗口大小
    await page.setViewportSize({ width: 768, height: 1024 });

    // 等待响应式布局生效
    await page.waitForTimeout(500);

    // 检查游戏画布仍然可见
    await expect(page.locator('.game-canvas')).toBeVisible();
  });

  test('应该正确处理边界条件', async ({ page }) => {
    // 开始游戏
    await page.click('.btn-primary');

    // 尝试让蛇撞墙（向左移动直到撞墙）
    for (let i = 0; i < 10; i++) {
      await page.keyboard.press('ArrowLeft');
      await page.waitForTimeout(50);
    }

    // 游戏应该结束
    await expect(page.locator('.status-value')).toContainText('游戏结束');
  });

  test('应该有良好的视觉反馈', async ({ page }) => {
    // 检查按钮的悬停效果
    const startButton = page.locator('.btn-primary');
    await startButton.hover();

    // 检查难度按钮的激活状态
    const mediumButton = page.locator('.difficulty-btn:has-text("中等")');
    await expect(mediumButton).toHaveClass(/active/);

    // 点击其他难度按钮
    await page.click('.difficulty-btn:has-text("简单")');

    // 检查激活状态切换
    await expect(mediumButton).not.toHaveClass(/active/);
    await expect(page.locator('.difficulty-btn:has-text("简单")')).toHaveClass(/active/);
  });
});

test.describe('API 集成测试', () => {
  test('健康检查端点应该返回成功状态', async ({ request }) => {
    const response = await request.get('http://localhost:5000/health');

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.status).toBe('ok');
    expect(body.timestamp).toBeDefined();
  });

  test('创建游戏记录API应该正常工作', async ({ request }) => {
    const gameData = {
      playerName: 'TestPlayer',
      score: 100,
      level: 'medium',
      duration: 120
    };

    const response = await request.post('http://localhost:5000/api/games', {
      data: gameData
    });

    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.success).toBe(true);
    expect(body.data.playerName).toBe(gameData.playerName);
    expect(body.data.score).toBe(gameData.score);
  });

  test('获取排行榜API应该正常工作', async ({ request }) => {
    const response = await request.get('http://localhost:5000/api/games/leaderboard?limit=10');

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.success).toBe(true);
    expect(Array.isArray(body.data)).toBe(true);
  });

  test('应该验证无效的游戏数据', async ({ request }) => {
    const invalidData = {
      playerName: 'A', // 太短
      score: -100, // 负分数
      level: 'invalid', // 无效难度
      duration: -1 // 负时长
    };

    const response = await request.post('http://localhost:5000/api/games', {
      data: invalidData
    });

    expect(response.status()).toBe(400);
    const body = await response.json();
    expect(body.success).toBe(false);
    expect(body.error).toBeDefined();
  });
});
