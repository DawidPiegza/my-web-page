import { createMiddleware } from '@tanstack/react-start'
import { databaseErrorsHandlerMiddleware } from '#/utils/middlewares/databaseErrorsHandlerMiddleware'
import { getCurrentSession } from '#/utils/session.server'

export const authMiddleware = createMiddleware()
  .middleware([databaseErrorsHandlerMiddleware])
  .server(async ({ next }) => {
    const user = await getCurrentSession()

    if (!user) {
      throw new Error('Unauthorized')
    }

    return next({ context: { user } })
  })
