import cookieParser from 'cookie-parser'
import express from 'express'
import swaggerUi from 'swagger-ui-express'

import openApiDocument from './config/openapi.js'
import routes from './routes.js'
import { NotFoundError } from './shared/ApiError.js'
import { corsMiddleware, generalRateLimiter, helmetMiddleware } from './config/security.js'
import { env } from './config/env.js'
import { errorMiddleware } from './middlewares/error.middleware.js'

const app = express()

app.set('trust proxy', 1)
app.use(helmetMiddleware)
app.use(corsMiddleware)
app.use(generalRateLimiter)
app.use(express.json({ limit: '100kb' }))
app.use(cookieParser())

// Raw OpenAPI JSON
app.get('/api/openapi.json', (_req, res) => {
  res.json(openApiDocument)
})

// Swagger UI
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(openApiDocument))

// API
app.use(env.API_PREFIX, routes)

app.use((_req, _res, next) => {
  next(new NotFoundError('Route'))
})

// Error Handler
app.use(errorMiddleware)

export default app
