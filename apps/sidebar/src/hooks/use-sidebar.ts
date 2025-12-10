import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'home-hub:sidebar-collapsed'
const SYNC_EVENT = 'home-hub:sidebar-sync'

function getStoredValue(): boolean {
  return localStorage.getItem(STORAGE_KEY) === 'true'
}

export function useSidebar() {
  const [collapsed, setCollapsed] = useState(getStoredValue)

  useEffect(() => {
    const handleSync = () => {
      setCollapsed(getStoredValue())
    }

    window.addEventListener(SYNC_EVENT, handleSync)
    return () => window.removeEventListener(SYNC_EVENT, handleSync)
  }, [])

  const toggle = useCallback(() => {
    const newValue = !getStoredValue()
    localStorage.setItem(STORAGE_KEY, String(newValue))
    window.dispatchEvent(new Event(SYNC_EVENT))
  }, [])

  return { collapsed, toggle }
}
