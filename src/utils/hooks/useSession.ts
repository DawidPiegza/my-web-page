import { useQuery } from '@tanstack/react-query'
import { getSessionFunction } from '#/utils/functions/getSession.function'

export const SESSION_QUERY_KEY = ['session']

export function useSession() {
  return useQuery({
    queryKey: SESSION_QUERY_KEY,
    queryFn: () => getSessionFunction(),
    staleTime: 60_000,
  })
}
