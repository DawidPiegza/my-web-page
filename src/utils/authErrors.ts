export const AuthError = {
  Unauthorized: 'Unauthorized',
  InvalidCredentials: 'Invalid email or password',
  TurnstileFailed: 'Turnstile verification failed',
} as const

export type AuthError = (typeof AuthError)[keyof typeof AuthError]
