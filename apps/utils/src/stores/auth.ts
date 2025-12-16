import { createStore } from 'zustand/vanilla'
import {
  addUser,
  clearSession,
  findUserByCredentials,
  findUserById,
  getSession,
  saveSession,
  updateUser,
  userExists,
} from '~/utils'
import type { AuthStore, RegisteredUser, User } from '../types'

export function getUserHash(userId: string): string {
  return userId.split('-')[0]
}

function getUserFromSession(): User | null {
  const session = getSession()
  if (!session) return null

  const found = findUserById(session.userId, session.email)
  if (!found) return null

  const { password: _, ...user } = found
  return user
}

const persistedUser = getUserFromSession()

export const authStore = createStore<AuthStore>()((set) => ({
  user: persistedUser,
  isAuthenticated: !!persistedUser,

  login: (email: string, password: string) => {
    const found = findUserByCredentials(email, password)

    if (found) {
      const { password: _, ...user } = found
      saveSession(user.id, user.email)
      set({ user, isAuthenticated: true })
      return true
    }

    return false
  },

  register: (newUser: RegisteredUser) => {
    if (userExists(newUser.email)) return false

    const { password: _, ...user } = newUser
    addUser(newUser)
    saveSession(user.id, user.email)
    set({ user, isAuthenticated: true })
    return true
  },

  logout: () => {
    clearSession()
    set({ user: null, isAuthenticated: false })
  },

  updateProfile: (updates) =>
    set((state) => {
      if (!state.user) return { user: null }
      updateUser(state.user.id, updates)
      return { user: { ...state.user, ...updates } }
    }),
}))
