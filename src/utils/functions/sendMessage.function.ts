import db from '#/db'
import { contactMessages } from '#/db/schema/message'
import { createServerFn } from '@tanstack/react-start'
import { databaseErrorsHandlerMiddleware } from '#/utils/middlewares/databaseErrorsHandlerMiddleware'

interface SendMessageData {
  email: string
  message: string
}

export const sendMessageFunction = createServerFn({ method: 'POST' })
  .validator((data: SendMessageData) => data)
  .middleware([databaseErrorsHandlerMiddleware])
  .handler(async ({ data }) => {
    await db.insert(contactMessages).values({
      email: data.email,
      message: data.message,
    })
  })
