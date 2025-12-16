import defaultUsers from '~/data/default-users.json'
import type { RegisteredUser, User } from '../types'

const USERS_STORAGE_KEY = 'home-hub:users'

function loadUsers(): RegisteredUser[] | null {
  try {
    const data = localStorage.getItem(USERS_STORAGE_KEY)
    return data ? JSON.parse(data) : null
  } catch (error) {
    console.error('[home-hub:utils] Failed to load users from storage:', error)
    return null
  }
}

function saveUsers(usersList: RegisteredUser[]): void {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(usersList))
}

const users: RegisteredUser[] = loadUsers() ?? defaultUsers

export function userExists(email: string): boolean {
  return users.some((u) => u.email === email)
}

export function addUser(user: RegisteredUser): void {
  users.push(user)
  saveUsers(users)
}

export function updateUser(userId: string, updates: Partial<User>): void {
  const index = users.findIndex((u) => u.id === userId)
  if (index !== -1) {
    users[index] = { ...users[index], ...updates }
    saveUsers(users)
  }
}

export function findUserByCredentials(email: string, password: string): RegisteredUser | undefined {
  return users.find((u) => u.email === email && u.password === password)
}

export function findUserById(userId: string, email: string): RegisteredUser | undefined {
  return users.find((u) => u.id === userId && u.email === email)
}
