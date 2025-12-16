import Cookies from 'universal-cookie'
import type { SessionCookie } from '../types'

const cookies = new Cookies()
const COOKIE_KEY = 'home-hub:auth'
const COOKIE_MAX_AGE = 60 * 60 * 24 * 7 // 7 days

export function getSession(): SessionCookie | null {
  return cookies.get<SessionCookie>(COOKIE_KEY) ?? null
}

export function saveSession(userId: string, email: string): void {
  cookies.set(
    COOKIE_KEY,
    { userId, email },
    {
      path: '/',
      maxAge: COOKIE_MAX_AGE,
      sameSite: 'lax',
    },
  )
}

export function clearSession(): void {
  cookies.remove(COOKIE_KEY, { path: '/' })
}
