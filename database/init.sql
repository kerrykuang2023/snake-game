-- 创建数据库
CREATE DATABASE IF NOT EXISTS snake_game DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE snake_game;

-- 游戏记录表
CREATE TABLE IF NOT EXISTS games (
    id INT PRIMARY KEY AUTO_INCREMENT COMMENT '记录ID',
    player_name VARCHAR(50) NOT NULL COMMENT '玩家名称',
    score INT NOT NULL COMMENT '游戏分数',
    level ENUM('easy', 'medium', 'hard') NOT NULL DEFAULT 'medium' COMMENT '游戏难度',
    duration INT NOT NULL COMMENT '游戏时长(秒)',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',

    INDEX idx_score (score DESC),
    INDEX idx_player (player_name),
    INDEX idx_level (level),
    INDEX idx_created (created_at DESC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='游戏记录表';

-- 游戏设置表（预留，用于用户管理功能）
CREATE TABLE IF NOT EXISTS settings (
    id INT PRIMARY KEY AUTO_INCREMENT COMMENT '设置ID',
    player_name VARCHAR(50) NOT NULL COMMENT '玩家名称',
    theme VARCHAR(20) DEFAULT 'dark' COMMENT '主题设置',
    sound_enabled BOOLEAN DEFAULT TRUE COMMENT '音效开关',
    difficulty VARCHAR(20) DEFAULT 'medium' COMMENT '默认难度',
    game_speed DECIMAL(3,1) DEFAULT 1.0 COMMENT '游戏速度倍率',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',

    UNIQUE KEY uk_player (player_name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='游戏设置表';

-- 插入测试数据
INSERT INTO games (player_name, score, level, duration) VALUES
('TestPlayer1', 150, 'easy', 180),
('TestPlayer2', 200, 'medium', 240),
('TestPlayer3', 180, 'easy', 200),
('TestPlayer4', 300, 'hard', 300),
('TestPlayer5', 250, 'medium', 280);

INSERT INTO settings (player_name, theme, sound_enabled, difficulty, game_speed) VALUES
('TestPlayer1', 'dark', TRUE, 'easy', 1.2),
('TestPlayer2', 'light', TRUE, 'medium', 1.0);
