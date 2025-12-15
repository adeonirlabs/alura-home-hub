import { useNavigate, useParams } from '@tanstack/react-router'
import { useCallback } from 'react'

export function useNavigation() {
  const navigate = useNavigate()
  const params = useParams({ strict: false })
  const userId = params.userId as string | undefined

  const goToDashboard = useCallback(() => {
    if (userId) {
      navigate({ to: `/dashboard/${userId}` })
    }
  }, [navigate, userId])

  const goToProfile = useCallback(() => {
    if (userId) {
      navigate({ to: `/dashboard/${userId}/profile` })
    }
  }, [navigate, userId])

  return {
    goToDashboard,
    goToProfile,
    userId,
  }
}
