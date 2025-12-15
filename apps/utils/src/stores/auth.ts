import { createStore } from 'zustand/vanilla'
import type { AuthState, AuthStore, RegisteredUser } from '~/types'

const STORAGE_KEY = 'home-hub:auth'

const initialUsers: RegisteredUser[] = [
  {
    id: '019b1e8d-5cb9-711f-9702-7e80d64dc8d5',
    username: 'adeonir',
    email: 'me@adeonir.dev',
    password: '123456',
    avatar: 'https://github.com/adeonir.png',
    firstName: 'Adeonir',
    lastName: 'Kohl',
    bio: 'Frontend developer passionate about micro-frontends',
    phone: '+55 47 99999-9999',
  },
]

export function getUserHash(userId: string): string {
  return userId.split('-')[0]
}

function loadState(): AuthState | null {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : null
  } catch {
    return null
  }
}

function saveState(state: AuthState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

const persistedState = loadState()

export const authStore = createStore<AuthStore>()((set) => ({
  user: persistedState?.user ?? null,
  isAuthenticated: persistedState?.isAuthenticated ?? false,

  login: (email: string, password: string) => {
    const found = initialUsers.find((u) => u.email === email && u.password === password)

    if (found) {
      const { password: _, ...user } = found
      set({ user, isAuthenticated: true })
      return true
    }

    return false
  },

  register: (newUser: RegisteredUser) => {
    const { password: _, ...user } = newUser
    initialUsers.push(newUser)
    set({ user, isAuthenticated: true })
  },

  logout: () => set({ user: null, isAuthenticated: false }),

  updateProfile: (updates) =>
    set((state) => ({
      user: state.user ? { ...state.user, ...updates } : null,
    })),
}))

authStore.subscribe((state) => {
  saveState({ user: state.user, isAuthenticated: state.isAuthenticated })
})
