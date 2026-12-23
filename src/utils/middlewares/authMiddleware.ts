import { createMiddleware } from '@tanstack/react-start'
import { databaseErrorsHandlerMiddleware } from '#/utils/middlewares/databaseErrorsHandlerMiddleware'
import { UNAUTHORIZED_MESSAGE } from '#/utils/authErrors'
import { getCurrentSession } from '#/utils/functions/session.function'

export const authMiddleware = createMiddleware()
  .middleware([databaseErrorsHandlerMiddleware])
  .server(async ({ next }) => {
    const user = await getCurrentSession()

    if (!user) {
      throw new Error(UNAUTHORIZED_MESSAGE)
    }

    return next({ context: { user } })
  })
