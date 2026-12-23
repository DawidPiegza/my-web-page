import { createServerFn } from '@tanstack/react-start'
import { databaseErrorsHandlerMiddleware } from '#/utils/middlewares/databaseErrorsHandlerMiddleware'
import { getCurrentSession } from '#/utils/functions/session.function'

export const getSessionFunction = createServerFn({ method: 'GET' })
  .middleware([databaseErrorsHandlerMiddleware])
  .handler(() => getCurrentSession())
