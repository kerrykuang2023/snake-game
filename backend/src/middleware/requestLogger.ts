import { Request, Response, NextFunction } from 'express';
import { logger } from '../config/logger.js';

/**
 * 请求日志中间件
 */
export function requestLogger(req: Request, res: Response, next: NextFunction): void {
  const start = Date.now();

  // 记录请求开始
  logger.http('Incoming request', {
    method: req.method,
    url: req.url,
    ip: req.ip,
    userAgent: req.get('user-agent'),
  });

  // 监听响应完成事件
  res.on('finish', () => {
    const duration = Date.now() - start;
    const statusCode = res.statusCode;

    // 根据状态码选择日志级别
    if (statusCode >= 500) {
      logger.error('Request failed', {
        method: req.method,
        url: req.url,
        statusCode,
        duration: `${duration}ms`,
      });
    } else if (statusCode >= 400) {
      logger.warn('Request error', {
        method: req.method,
        url: req.url,
        statusCode,
        duration: `${duration}ms`,
      });
    } else {
      logger.info('Request completed', {
        method: req.method,
        url: req.url,
        statusCode,
        duration: `${duration}ms`,
      });
    }
  });

  next();
}
