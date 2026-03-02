import { useQuery } from '@tanstack/react-query'
import { api } from '../services/api'

export function useMurals() {
  return useQuery({
    queryKey: ['murals'],
    queryFn: api.getMurals,
    retry: false,
  })
}

export function useWidgets(muralId: string | null) {
  return useQuery({
    queryKey: ['widgets', muralId],
    queryFn: () => api.getWidgets(muralId!),
    enabled: !!muralId,
    retry: false,
  })
}

export function useMe() {
  return useQuery({
    queryKey: ['me'],
    queryFn: api.getMe,
    retry: false,
  })
}
