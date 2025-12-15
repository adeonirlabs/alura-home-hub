export type User = {
  id: string
  username: string
  email: string
  avatar: string
  firstName?: string
  lastName?: string
  bio?: string
  phone?: string
}

export type RegisteredUser = User & {
  password: string
}

export type AuthState = {
  user: User | null
  isAuthenticated: boolean
}

export type SessionCookie = {
  userId: string
  email: string
}

export type AuthActions = {
  login: (email: string, password: string) => boolean
  register: (user: RegisteredUser) => boolean
  logout: () => void
  updateProfile: (updates: Partial<User>) => void
}

export type AuthStore = AuthState & AuthActions
