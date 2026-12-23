import { desc, eq } from 'drizzle-orm'
import { z } from 'zod'
import { createServerFn } from '@tanstack/react-start'
import db from '#/db'
import { contactMessages } from '#/db/schema/message'
import { authMiddleware } from '#/utils/middlewares/authMiddleware'

export const getContactMessagesFunction = createServerFn({ method: 'GET' })
  .middleware([authMiddleware])
  .handler(async () => {
    return db
      .select()
      .from(contactMessages)
      .orderBy(desc(contactMessages.createdAt))
  })

export const setContactMessageReadFunction = createServerFn({ method: 'POST' })
  .validator((data: unknown) =>
    z.object({ id: z.uuid(), read: z.boolean() }).parse(data),
  )
  .middleware([authMiddleware])
  .handler(async ({ data }) => {
    const readAt = data.read ? new Date() : null

    await db
      .update(contactMessages)
      .set({ readAt })
      .where(eq(contactMessages.id, data.id))

    return { id: data.id, readAt }
  })
