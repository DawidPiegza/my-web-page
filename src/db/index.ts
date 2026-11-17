import { drizzle } from 'drizzle-orm/node-postgres'
import * as schema from './schema'

let client: ReturnType<typeof drizzle<typeof schema>> | undefined

export function getDb() {
  if (!client) {
    const databaseUrl = process.env.DATABASE_URL
    if (!databaseUrl) {
      throw new Error('DATABASE_URL is not set.')
    }
    client = drizzle(databaseUrl, { schema })
  }
  return client
}
