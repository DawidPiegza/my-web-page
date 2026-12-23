import { and, count, eq, gt, lt } from 'drizzle-orm'
import db from '#/db'
import { rateLimits } from '#/db/schema/rateLimit'

type RateLimitAction = (typeof rateLimits.$inferSelect)['action']

export const RATE_LIMIT_RETENTION_MS = 24 * 60 * 60 * 1000

export async function isRateLimited(
  action: RateLimitAction,
  key: string,
  limit: number,
  windowMs: number,
) {
  const [result] = await db
    .select({ total: count() })
    .from(rateLimits)
    .where(
      and(
        eq(rateLimits.action, action),
        eq(rateLimits.key, key),
        gt(rateLimits.createdAt, new Date(Date.now() - windowMs)),
      ),
    )

  return result.total >= limit
}

export async function recordAttempt(action: RateLimitAction, keys: string[]) {
  if (keys.length === 0) return

  await db.insert(rateLimits).values(keys.map((key) => ({ action, key })))
}

export async function clearAttempts(action: RateLimitAction, key: string) {
  await db
    .delete(rateLimits)
    .where(and(eq(rateLimits.action, action), eq(rateLimits.key, key)))
}

export async function deleteOldRateLimits() {
  await db
    .delete(rateLimits)
    .where(
      lt(rateLimits.createdAt, new Date(Date.now() - RATE_LIMIT_RETENTION_MS)),
    )
}
