import { randomBytes } from 'node:crypto'
import bcrypt from 'bcryptjs'
import { eq } from 'drizzle-orm'
import { z } from 'zod'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeader, getRequestIP } from '@tanstack/react-start/server'
import db from '#/db'
import { sessions } from '#/db/schema/session'
import { users } from '#/db/schema/user'
import { AuthError } from '#/utils/authErrors'
import { verifyTurnstileToken } from '#/utils/server/turnstile.server'
import {
  SESSION_TTL_MS,
  deleteExpiredSessions,
  hashSessionToken,
  setSessionCookie,
} from '#/utils/server/session.server'
import {
  clearAttempts,
  deleteOldRateLimits,
  isRateLimited,
  recordAttempt,
} from '#/utils/server/rateLimit.server'
import { databaseErrorsHandlerMiddleware } from '#/utils/middlewares/databaseErrorsHandlerMiddleware'

const loginInputSchema = z.object({
  email: z.string().trim().toLowerCase().min(1).max(254),
  password: z.string().min(1),
  turnstileToken: z.string().min(1),
})

// Compared when the user doesn't exist, so response time doesn't reveal which emails are registered
const LOGIN_WINDOW_MS = 15 * 60 * 1000
const LOGIN_MAX_ATTEMPTS_PER_EMAIL = 5
const LOGIN_MAX_ATTEMPTS_PER_IP = 10

const DUMMY_HASH =
  '$2b$12$CmDZztRnOhBRAPu/83LF9eM7qLDfobgD.hAxzcpUs4DHEVJsE2W5S'

export const loginUserFunction = createServerFn({ method: 'POST' })
  .validator((data: unknown) => {
    const parsed = loginInputSchema.safeParse(data)

    if (!parsed.success || bcrypt.truncates(parsed.data.password)) {
      throw new Error(AuthError.InvalidCredentials)
    }

    return parsed.data
  })
  .middleware([databaseErrorsHandlerMiddleware])
  .handler(async ({ data }) => {
    const turnstileValid = await verifyTurnstileToken(
      data.turnstileToken,
      getRequestIP(),
    )

    if (!turnstileValid) {
      throw new Error(AuthError.TurnstileFailed)
    }

    const ip = getRequestIP()
    const emailKey = `email:${data.email}`
    const ipKey = ip ? `ip:${ip}` : null

    const [emailLimited, ipLimited] = await Promise.all([
      isRateLimited(
        'login',
        emailKey,
        LOGIN_MAX_ATTEMPTS_PER_EMAIL,
        LOGIN_WINDOW_MS,
      ),
      ipKey
        ? isRateLimited(
            'login',
            ipKey,
            LOGIN_MAX_ATTEMPTS_PER_IP,
            LOGIN_WINDOW_MS,
          )
        : false,
    ])

    if (emailLimited || ipLimited) {
      throw new Error(AuthError.TooManyRequests)
    }

    const user = (
      await db.select().from(users).where(eq(users.email, data.email)).limit(1)
    ).at(0)

    const passwordMatches = await bcrypt.compare(
      data.password,
      user?.passwordHash ?? DUMMY_HASH,
    )

    if (!user || !user.isActive || !passwordMatches) {
      await recordAttempt('login', ipKey ? [emailKey, ipKey] : [emailKey])
      throw new Error(AuthError.InvalidCredentials)
    }

    const token = randomBytes(32).toString('hex')
    const expiresAt = new Date(Date.now() + SESSION_TTL_MS)

    await db.insert(sessions).values({
      userId: user.id,
      tokenHash: hashSessionToken(token),
      expiresAt,
      ipAddress: getRequestIP() ?? null,
      userAgent: getRequestHeader('user-agent') ?? null,
    })

    setSessionCookie(token, expiresAt)

    await clearAttempts('login', emailKey)
    await Promise.all([deleteExpiredSessions(), deleteOldRateLimits()])

    return { email: user.email, role: user.role }
  })
