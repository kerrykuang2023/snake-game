import mysql from 'mysql2/promise';
import { logger } from '../middleware/logger';

// 数据库配置
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306'),
  user: process.env.DB_USER || 'snake_user',
  password: process.env.DB_PASSWORD || 'snake_password',
  database: process.env.DB_NAME || 'snake_game',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

// 创建连接池
export const pool = mysql.createPool(dbConfig);

// 测试数据库连接
export const testConnection = async (): Promise<boolean> => {
  try {
    const connection = await pool.getConnection();
    logger.info('数据库连接成功');
    connection.release();
    return true;
  } catch (error) {
    logger.error('数据库连接失败:', error);
    return false;
  }
};

// 查询函数
export const query = async <T = any>(sql: string, params: any[] = []): Promise<T[]> => {
  try {
    const [rows] = await pool.execute(sql, params);
    return rows as T[];
  } catch (error) {
    logger.error('数据库查询错误:', { sql, params, error });
    throw error;
  }
};

// 插入函数
export const insert = async <T = any>(sql: string, params: any[] = []): Promise<T> => {
  try {
    const [result] = await pool.execute(sql, params);
    return result as T;
  } catch (error) {
    logger.error('数据库插入错误:', { sql, params, error });
    throw error;
  }
};

// 更新函数
export const update = async <T = any>(sql: string, params: any[] = []): Promise<T> => {
  try {
    const [result] = await pool.execute(sql, params);
    return result as T;
  } catch (error) {
    logger.error('数据库更新错误:', { sql, params, error });
    throw error;
  }
};

// 删除函数
export const remove = async <T = any>(sql: string, params: any[] = []): Promise<T> => {
  try {
    const [result] = await pool.execute(sql, params);
    return result as T;
  } catch (error) {
    logger.error('数据库删除错误:', { sql, params, error });
    throw error;
  }
};

export default {
  pool,
  testConnection,
  query,
  insert,
  update,
  remove
};
