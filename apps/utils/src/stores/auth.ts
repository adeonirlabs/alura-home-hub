import { createStore } from 'zustand/vanilla'
import type { AuthState, AuthStore, RegisteredUser } from '~/types'

const STORAGE_KEY = 'home-hub:auth'

const initialUsers: RegisteredUser[] = [
  {
    id: '1',
    username: 'adeonir',
    email: 'me@adeonir.dev',
    password: '123456',
    avatar: 'https://github.com/adeonir.png',
  },
]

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
}))

authStore.subscribe((state) => {
  saveState({ user: state.user, isAuthenticated: state.isAuthenticated })
})
