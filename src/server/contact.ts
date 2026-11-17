import { createServerFn } from '@tanstack/react-start'
import { getDb } from '#/db'
import { contactMessages } from '#/db/schema'
import { contactMessageSchema } from '#/lib/contact-schema'

export const sendContactMessage = createServerFn({ method: 'POST' })
  .validator(contactMessageSchema)
  .handler(async ({ data }) => {
    await getDb().insert(contactMessages).values({
      email: data.email,
      message: data.message,
    })

    return { ok: true as const }
  })
