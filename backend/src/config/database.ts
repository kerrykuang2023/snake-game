import mysql from 'mysql2/promise';
import { logger } from './logger.js';

/**
 * 数据库配置
 */
const databaseConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306', 10),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'snake_game',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0,
};

/**
 * 数据库连接池
 */
const pool = mysql.createPool(databaseConfig);

/**
 * 测试数据库连接
 */
async function testConnection(): Promise<boolean> {
  try {
    const connection = await pool.getConnection();
    logger.info('Database connection test successful');
    connection.release();
    return true;
  } catch (error) {
    logger.error('Database connection test failed:', error);
    return false;
  }
}

/**
 * 执行SQL查询
 * @param sql SQL语句
 * @param params 参数
 * @returns 查询结果
 */
async function query<T = any>(sql: string, params: any[] = []): Promise<T[]> {
  try {
    const [rows] = await pool.execute(sql, params);
    return rows as T[];
  } catch (error) {
    logger.error('Database query error:', { sql, params, error });
    throw error;
  }
}

/**
 * 执行SQL语句（非查询）
 * @param sql SQL语句
 * @param params 参数
 * @returns 结果信息
 */
async function execute(sql: string, params: any[] = []): Promise<any> {
  try {
    const [result] = await pool.execute(sql, params);
    return result;
  } catch (error) {
    logger.error('Database execute error:', { sql, params, error });
    throw error;
  }
}

/**
 * 开始事务
 */
async function beginTransaction() {
  const connection = await pool.getConnection();
  await connection.beginTransaction();
  return connection;
}

/**
 * 提交事务
 */
async function commitTransaction(connection: mysql.PoolConnection) {
  await connection.commit();
  connection.release();
}

/**
 * 回滚事务
 */
async function rollbackTransaction(connection: mysql.PoolConnection) {
  await connection.rollback();
  connection.release();
}

export {
  pool,
  databaseConfig,
  testConnection,
  query,
  execute,
  beginTransaction,
  commitTransaction,
  rollbackTransaction,
};
