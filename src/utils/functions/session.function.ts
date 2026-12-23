import { createServerFn } from '@tanstack/react-start'
import { databaseErrorsHandlerMiddleware } from '#/utils/middlewares/databaseErrorsHandlerMiddleware'
import { getCurrentSession } from '#/utils/server/session.server'

export const getSessionFunction = createServerFn({ method: 'GET' })
  .middleware([databaseErrorsHandlerMiddleware])
  .handler(() => getCurrentSession())
