import db from '#/db'
import {
  contactMessages,
  createContactMessageSchema,
} from '#/db/schema/message'
import { createServerFn } from '@tanstack/react-start'
import { getRequestIP } from '@tanstack/react-start/server'
import { z } from 'zod'
import { AuthError } from '#/utils/authErrors'
import { databaseErrorsHandlerMiddleware } from '#/utils/middlewares/databaseErrorsHandlerMiddleware'
import { verifyTurnstileToken } from '#/utils/server/turnstile.server'

const sendMessageInputSchema = z.object({
  lang: z.enum(['PL', 'ENG']),
  email: z.string(),
  message: z.string(),
  turnstileToken: z.string(),
})

export const sendMessageFunction = createServerFn({ method: 'POST' })
  .validator((data: unknown) => {
    const base = sendMessageInputSchema.parse(data)
    const parsed = createContactMessageSchema(base.lang).safeParse(base)

    if (!parsed.success) {
      throw new Error(parsed.error.issues[0].message)
    }

    return { ...parsed.data, lang: base.lang }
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

    await db.insert(contactMessages).values({
      email: data.email,
      message: data.message,
    })
  })
