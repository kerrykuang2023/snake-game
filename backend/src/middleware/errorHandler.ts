import { Request, Response, NextFunction } from 'express';
import { logger } from '../config/logger.js';

/**
 * 扩展的Request接口，包含用户信息
 */
export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    name: string;
  };
}

/**
 * 自定义错误类
 */
export class AppError extends Error {
  statusCode: number;
  isOperational: boolean;

  constructor(message: string, statusCode: number = 500, isOperational: boolean = true) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;

    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * 全局错误处理中间件
 */
export function errorHandler(
  error: Error | AppError,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  // 记录错误日志
  logger.error('Error occurred:', {
    message: error.message,
    stack: error.stack,
    url: req.url,
    method: req.method,
    body: req.body,
    query: req.query,
  });

  // 判断错误类型
  const statusCode = (error as AppError).statusCode || 500;
  const isOperational = (error as AppError).isOperational || false;

  // 开发环境下返回详细错误信息
  const isDevelopment = process.env.NODE_ENV !== 'production';

  const errorResponse: any = {
    error: statusCode >= 500 ? 'Internal Server Error' : error.message,
    message: error.message,
    timestamp: new Date().toISOString(),
    path: req.path,
  };

  // 在开发环境下添加堆栈信息
  if (isDevelopment && error.stack) {
    errorResponse.stack = error.stack;
  }

  res.status(statusCode).json(errorResponse);

  // 对于非操作错误，记录更多信息
  if (!isOperational) {
    logger.error('Non-operational error:', {
      error: error.message,
      stack: error.stack,
      request: {
        method: req.method,
        url: req.url,
        headers: req.headers,
        body: req.body,
      },
    });
  }
}

/**
 * 异步路由处理器包装器
 */
export function asyncHandler(
  fn: (req: Request, res: Response, next: NextFunction) => Promise<any>
) {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

/**
 * 404错误处理
 */
export function notFoundHandler(req: Request, res: Response, next: NextFunction): void {
  const error = new AppError(`Route ${req.method} ${req.path} not found`, 404);
  next(error);
}
