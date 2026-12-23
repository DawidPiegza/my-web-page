import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query'
import { UNAUTHORIZED_MESSAGE } from '#/utils/authErrors'
import { SESSION_QUERY_KEY } from '#/utils/hooks/useSession'

export function getContext() {
  const handleError = (error: Error) => {
    if (typeof window === 'undefined') return
    if (error.message !== UNAUTHORIZED_MESSAGE) return

    queryClient.setQueryData(SESSION_QUERY_KEY, null)
    if (window.location.pathname !== '/login_page') {
      window.location.assign('/login_page')
    }
  }

  const queryClient: QueryClient = new QueryClient({
    queryCache: new QueryCache({ onError: handleError }),
    mutationCache: new MutationCache({ onError: handleError }),
  })

  return {
    queryClient,
  }
}
