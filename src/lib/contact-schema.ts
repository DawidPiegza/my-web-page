import { z } from 'zod'

export const MESSAGE_MAX_LENGTH = 2000

export const contactMessageSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Enter your email address.')
    .max(254, 'Email address must be 254 characters or fewer.')
    .email('Enter a valid email address, for example name@example.com.'),
  message: z
    .string()
    .trim()
    .min(1, 'Write a message before sending.')
    .max(
      MESSAGE_MAX_LENGTH,
      `Message must be ${MESSAGE_MAX_LENGTH} characters or fewer.`,
    ),
})

export type ContactMessageInput = z.infer<typeof contactMessageSchema>
