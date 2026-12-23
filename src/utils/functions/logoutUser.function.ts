import { eq } from 'drizzle-orm'
import { createServerFn } from '@tanstack/react-start'
import { deleteCookie, getCookie } from '@tanstack/react-start/server'
import db from '#/db'
import { sessions } from '#/db/schema/session'
import { databaseErrorsHandlerMiddleware } from '#/utils/middlewares/databaseErrorsHandlerMiddleware'
import {
  SESSION_COOKIE_NAME,
  hashSessionToken,
} from '#/utils/functions/session.function'

export const logoutUserFunction = createServerFn({ method: 'POST' })
  .middleware([databaseErrorsHandlerMiddleware])
  .handler(async () => {
    const token = getCookie(SESSION_COOKIE_NAME)

    if (token) {
      await db
        .delete(sessions)
        .where(eq(sessions.tokenHash, hashSessionToken(token)))
    }

    deleteCookie(SESSION_COOKIE_NAME, { path: '/' })
  })
