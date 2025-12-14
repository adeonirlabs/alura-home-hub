import { authStore, type User } from '@home-hub/utils'
import { useSyncExternalStore } from 'react'

export function useUser(): User | null {
  return useSyncExternalStore(
    authStore.subscribe,
    () => authStore.getState().user,
    () => authStore.getState().user,
  )
}
