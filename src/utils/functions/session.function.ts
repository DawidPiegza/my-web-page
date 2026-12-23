import { createHash } from 'node:crypto'
import { and, eq, gt, lt } from 'drizzle-orm'
import { getCookie, setCookie } from '@tanstack/react-start/server'
import db from '#/db'
import { sessions } from '#/db/schema/session'
import { users } from '#/db/schema/user'

export const SESSION_COOKIE_NAME = 'session'
export const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7
// Sliding expiration is applied at most this often, to avoid a write on every request
const SESSION_REFRESH_INTERVAL_MS = 1000 * 60 * 60

export const hashSessionToken = (token: string) =>
  createHash('sha256').update(token).digest('hex')

export function setSessionCookie(token: string, expiresAt: Date) {
  setCookie(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    expires: expiresAt,
  })
}

export async function deleteExpiredSessions() {
  await db.delete(sessions).where(lt(sessions.expiresAt, new Date()))
}

export async function getCurrentSession() {
  const token = getCookie(SESSION_COOKIE_NAME)
  if (!token) return null

  const row = (
    await db
      .select({
        sessionId: sessions.id,
        lastUsedAt: sessions.lastUsedAt,
        email: users.email,
        role: users.role,
      })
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

  if (!row) return null

  const now = Date.now()
  if (now - row.lastUsedAt.getTime() > SESSION_REFRESH_INTERVAL_MS) {
    const expiresAt = new Date(now + SESSION_TTL_MS)
    await db
      .update(sessions)
      .set({ lastUsedAt: new Date(now), expiresAt })
      .where(eq(sessions.id, row.sessionId))
    setSessionCookie(token, expiresAt)
  }

  return { email: row.email, role: row.role }
}
