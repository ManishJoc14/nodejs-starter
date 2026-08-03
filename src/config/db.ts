import { Pool } from 'pg'
import { drizzle, type NodePgDatabase } from 'drizzle-orm/node-postgres'
import { migrate } from 'drizzle-orm/node-postgres/migrator'

import { env } from './env.js'
import { logger } from './logger.js'

let pool: Pool | null = null
let db: NodePgDatabase | null = null

const getDb = () => {
  if (!db) {
    throw new Error('Database connection has not been initialized')
  }

  return db
}

export const connectDB = async () => {
  try {
    if (!pool) {
      pool = new Pool({ connectionString: env.DATABASE_URL })
    }

    if (!db) {
      db = drizzle(pool)
    }

    await pool.query('SELECT 1')

    if (env.RUN_MIGRATIONS) {
      await migrate(getDb(), { migrationsFolder: './drizzle' })
    }

    logger.info('Drizzle connected to PostgreSQL')
  } catch (err: unknown) {
    const error = err instanceof Error ? err : new Error('Unknown Drizzle error')
    logger.error({ err: error }, 'Database Connection Error')
    process.exit(1)
  }
}

export const checkDB = async () => {
  if (!pool) {
    return false
  }

  try {
    await pool.query('SELECT 1')
    return true
  } catch {
    return false
  }
}

export const closeDB = async () => {
  if (!pool) {
    return
  }

  await pool.end()
  pool = null
  db = null
}

export { getDb }
