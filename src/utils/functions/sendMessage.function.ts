import db from '#/db'
import { contactMessages } from '#/db/schema/message'
import { createServerFn } from '@tanstack/react-start'
import { databaseErrorsHandlerMiddleware } from '#/utils/middlewares/databaseErrorsHandlerMiddleware'

export const sendMessageFunction = createServerFn({ method: 'POST' })
  .validator(
    (data: { lang: 'PL' | 'ENG'; email: string; message: string }) => data,
  )
  .middleware([databaseErrorsHandlerMiddleware])
  .handler(async ({ data }) => {
    await db.insert(contactMessages).values({
      email: data.email,
      message: data.message,
    })
  })
