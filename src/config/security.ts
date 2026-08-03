import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'

import { corsOrigins, env } from './env.js'

export const helmetMiddleware = helmet()

export const corsMiddleware = cors({
  origin: corsOrigins.length > 0 ? corsOrigins : env.NODE_ENV === 'production' ? false : true,
  credentials: true,
})

export const generalRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: true,
  legacyHeaders: false,
})

export const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
})
