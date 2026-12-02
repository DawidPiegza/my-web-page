import { createMiddleware } from '@tanstack/react-start'
import { DrizzleQueryError } from 'drizzle-orm'

type Message = Record<string, string>

const messages = {
  uniqueViolation: {
    pl: 'Rekord o takich danych już istnieje',
    en: 'A record with these details already exists',
  },
  foreignKeyViolation: {
    pl: 'Operacja narusza powiązania z innymi danymi',
    en: 'This operation conflicts with related data',
  },
  notNullViolation: {
    pl: 'Brakuje wymaganego pola',
    en: 'A required field is missing',
  },
  checkViolation: {
    pl: 'Podane dane są nieprawidłowe',
    en: 'The provided data is invalid',
  },
  valueTooLong: {
    pl: 'Podana wartość jest zbyt długa',
    en: 'The provided value is too long',
  },
  valueOutOfRange: {
    pl: 'Podana wartość jest poza dozwolonym zakresem',
    en: 'The provided value is out of range',
  },
  invalidFormat: {
    pl: 'Podana wartość ma nieprawidłowy format',
    en: 'The provided value has an invalid format',
  },
  retryable: {
    pl: 'Serwer jest chwilowo zajęty. Spróbuj ponownie za chwilę',
    en: 'The server is temporarily busy. Please try again in a moment',
  },
  unknown: {
    pl: 'Wystąpił nieznany błąd bazy danych. Spróbuj ponownie za chwilę',
    en: 'An unknown database error occurred. Please try again in a moment',
  },
} satisfies Record<string, Message>

const messageByCode: Record<string, Message> = {
  '23505': messages.uniqueViolation,
  '23503': messages.foreignKeyViolation,
  '23502': messages.notNullViolation,
  '23514': messages.checkViolation,
  '22001': messages.valueTooLong,
  '22003': messages.valueOutOfRange,
  '22P02': messages.invalidFormat,
  '22007': messages.invalidFormat,
  '22008': messages.invalidFormat,
  '40001': messages.retryable,
  '40P01': messages.retryable,
  '53300': messages.retryable,
  '57P03': messages.retryable,
  '08000': messages.retryable,
  '08001': messages.retryable,
  '08003': messages.retryable,
  '08004': messages.retryable,
  '08006': messages.retryable,
}

export const databaseErrorsHandlerMiddleware = createMiddleware().server(
  async ({ next, context }) => {
    try {
      return await next({ context: context })
    } catch (error) {
      if (!(error instanceof DrizzleQueryError)) {
        throw error
      }

      const code = (error.cause as { code?: string } | undefined)?.code
      const message =
        (code ? messageByCode[code] : undefined) ?? messages.unknown

      throw new Error(message['en'], { cause: error })
    }
  },
)
