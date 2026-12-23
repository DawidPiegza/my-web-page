import {
  index,
  pgEnum,
  pgTable,
  timestamp,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core'

export const rateLimitActionEnum = pgEnum('rate_limit_action', [
  'login',
  'contact_message',
])

export const rateLimits = pgTable(
  'rate_limits',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    action: rateLimitActionEnum('action').notNull(),
    key: varchar('key', { length: 300 }).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index('rate_limits_action_key_created_at_idx').on(
      table.action,
      table.key,
      table.createdAt,
    ),
  ],
)
