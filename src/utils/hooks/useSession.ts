import { getSessionFunction } from '#/utils/functions/session.function'
import { useQuery } from '@tanstack/react-query'

export const SESSION_QUERY_KEY = ['session']

export function useSession() {
  return useQuery({
    queryKey: SESSION_QUERY_KEY,
    queryFn: () => getSessionFunction(),
    staleTime: 60_000,
  })
}
