import { createHash } from 'node:crypto'
import { and, eq, gt } from 'drizzle-orm'
import { getCookie } from '@tanstack/react-start/server'
import db from '#/db'
import { sessions } from '#/db/schema/session'
import { users } from '#/db/schema/user'

export const SESSION_COOKIE_NAME = 'session'

export const hashSessionToken = (token: string) =>
  createHash('sha256').update(token).digest('hex')

export async function getCurrentSession() {
  const token = getCookie(SESSION_COOKIE_NAME)
  if (!token) return null

  const row = (
    await db
      .select({ email: users.email, role: users.role })
      .from(sessions)
      .innerJoin(users, eq(users.id, sessions.userId))
      .where(
        and(
          eq(sessions.tokenHash, hashSessionToken(token)),
          gt(sessions.expiresAt, new Date()),
          eq(users.isActive, true),
        ),
      )
      .limit(1)
  ).at(0)

  return row ?? null
}
