import 'dotenv/config'
import { defineConfig } from 'drizzle-kit'

const databaseUrl = process.env.DATABASE_URL

if (!databaseUrl) {
  throw new Error('DATABASE_URL is required')
}

const isLocalStudio = process.env.npm_lifecycle_event === 'db:studio'
const connectionUrl = isLocalStudio ? databaseUrl.replace('@postgres:', '@localhost:') : databaseUrl

export default defineConfig({
  dialect: 'postgresql',
  schema: './src/db/schema',
  out: './drizzle',
  dbCredentials: {
    url: connectionUrl,
  },
  verbose: true,
  strict: true,
})
