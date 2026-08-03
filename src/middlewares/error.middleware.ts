import { NextFunction, Request, Response } from 'express'

import { logger } from '../config/logger.js'
import { HTTP_STATUS } from '../constants/status-codes.js'
import { AppError } from '../shared/ApiError.js'

export const errorMiddleware = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  const error =
    err instanceof AppError ? err : err instanceof Error ? err : new Error('Unknown error')

  const statusCode =
    error instanceof AppError ? error.statusCode : HTTP_STATUS.INTERNAL_SERVER_ERROR
  const message = error.message || 'Internal Server Error'

  logger.error({ err: error }, 'Request failed')

  res.status(statusCode).json({
    success: false,
    message,
  })
}
