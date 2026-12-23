import { createMiddleware } from '@tanstack/react-start'
import { databaseErrorsHandlerMiddleware } from '#/utils/middlewares/databaseErrorsHandlerMiddleware'
import { AuthError } from '#/utils/authErrors'
import { getCurrentSession } from '#/utils/server/session.server'

export const authMiddleware = createMiddleware()
  .middleware([databaseErrorsHandlerMiddleware])
  .server(async ({ next }) => {
    const user = await getCurrentSession()

    if (!user) {
      throw new Error(AuthError.Unauthorized)
    }

    return next({ context: { user } })
  })
