import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  getContactMessagesFunction,
  setContactMessageReadFunction,
} from '#/utils/functions/contactMessages.function'

export const CONTACT_MESSAGES_QUERY_KEY = ['contact-messages']

export function useContactMessages() {
  return useQuery({
    queryKey: CONTACT_MESSAGES_QUERY_KEY,
    queryFn: () => getContactMessagesFunction(),
  })
}

export function useSetMessageRead() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (variables: { id: string; read: boolean }) =>
      setContactMessageReadFunction({ data: variables }),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: CONTACT_MESSAGES_QUERY_KEY }),
  })
}
