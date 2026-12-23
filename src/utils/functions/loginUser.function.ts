import { createHash, randomBytes } from 'node:crypto'
import bcrypt from 'bcryptjs'
import { eq } from 'drizzle-orm'
import { z } from 'zod'
import { createServerFn } from '@tanstack/react-start'
import {
  getRequestHeader,
  getRequestIP,
  setCookie,
} from '@tanstack/react-start/server'
import db from '#/db'
import { sessions } from '#/db/schema/session'
import { users } from '#/db/schema/user'
import { databaseErrorsHandlerMiddleware } from '#/utils/middlewares/databaseErrorsHandlerMiddleware'

export const SESSION_COOKIE_NAME = 'session'
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7
const INVALID_CREDENTIALS_MESSAGE = 'Invalid email or password'

const loginInputSchema = z.object({
  email: z.string().trim().toLowerCase().min(1).max(254),
  password: z.string().min(1),
})

// Compared when the user doesn't exist, so response time doesn't reveal which emails are registered
const DUMMY_HASH =
  '$2b$12$CmDZztRnOhBRAPu/83LF9eM7qLDfobgD.hAxzcpUs4DHEVJsE2W5S'

export const hashSessionToken = (token: string) =>
  createHash('sha256').update(token).digest('hex')

export const loginUserFunction = createServerFn({ method: 'POST' })
  .validator((data: unknown) => {
    const parsed = loginInputSchema.safeParse(data)

    if (!parsed.success || bcrypt.truncates(parsed.data.password)) {
      throw new Error(INVALID_CREDENTIALS_MESSAGE)
    }

    return parsed.data
  })
  .middleware([databaseErrorsHandlerMiddleware])
  .handler(async ({ data }) => {
    const user = (
      await db.select().from(users).where(eq(users.email, data.email)).limit(1)
    ).at(0)

    const passwordMatches = await bcrypt.compare(
      data.password,
      user?.passwordHash ?? DUMMY_HASH,
    )

    if (!user || !user.isActive || !passwordMatches) {
      throw new Error(INVALID_CREDENTIALS_MESSAGE)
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

    setCookie(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      expires: expiresAt,
    })

    return { email: user.email, role: user.role }
  })
