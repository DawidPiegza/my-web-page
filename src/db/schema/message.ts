import { pgTable, text, timestamp, uuid, varchar } from 'drizzle-orm/pg-core'
import { z } from 'zod'

export const contactMessages = pgTable('contact_messages', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: varchar('email', { length: 254 }).notNull().unique(),
  message: text('message').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true })
    .defaultNow()
    .notNull(),
  readAt: timestamp('read_at', { withTimezone: true }),
})

const contactMessageErrors = {
  PL: {
    invalidEmail: 'Nieprawidłowy adres e-mail',
    messageTooShort: 'Wiadomość musi mieć co najmniej 10 znaków',
    messageTooLong: 'Wiadomość może mieć maksymalnie 5000 znaków',
    turnstileTokenRequired: 'Token Turnstile jest wymagany',
  },
  ENG: {
    invalidEmail: 'Invalid email address',
    messageTooShort: 'Message must be at least 10 characters long',
    messageTooLong: 'Message can be at most 5000 characters long',
    turnstileTokenRequired: 'Turnstile token is required',
  },
}

export const createContactMessageSchema = (appLanguage: 'PL' | 'ENG') => {
  const errors = contactMessageErrors[appLanguage]

  return z.object({
    email: z.email(errors.invalidEmail).max(254, errors.invalidEmail),
    message: z
      .string()
      .min(10, errors.messageTooShort)
      .max(5000, errors.messageTooLong),
    turnstileToken: z.string().min(1, errors.turnstileTokenRequired),
  })
}
