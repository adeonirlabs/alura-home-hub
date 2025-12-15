import { useEffect, useState } from 'react'

export function useRoute() {
  const [pathname, setPathname] = useState(window.location.pathname)

  useEffect(() => {
    const handleRouteChange = () => setPathname(window.location.pathname)

    window.addEventListener('popstate', handleRouteChange)
    window.addEventListener('single-spa:routing-event', handleRouteChange)

    return () => {
      window.removeEventListener('popstate', handleRouteChange)
      window.removeEventListener('single-spa:routing-event', handleRouteChange)
    }
  }, [])

  return { pathname, isProfilePage: pathname.includes('/profile') }
}
