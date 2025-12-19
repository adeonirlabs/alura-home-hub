import { toastStore } from '@home-hub/utils'
import { useEffect, useRef } from 'react'
import { toast as sonnerToast, Toaster } from 'sonner'

export function ToastContainer() {
  const processedIds = useRef(new Set<string>())

  useEffect(() => {
    const unsubscribe = toastStore.subscribe((state) => {
      const currentIds = new Set(state.toasts.map((t) => t.id))

      for (const id of processedIds.current) {
        if (!currentIds.has(id)) {
          processedIds.current.delete(id)
        }
      }

      for (const t of state.toasts) {
        if (processedIds.current.has(t.id)) continue
        processedIds.current.add(t.id)

        const options = {
          id: t.id,
          description: t.description,
          duration: t.duration,
          action: t.action,
          onDismiss: () => toastStore.getState().dismiss(t.id),
          onAutoClose: () => toastStore.getState().dismiss(t.id),
        }

        sonnerToast[t.type](t.message, options)
      }
    })

    return unsubscribe
  }, [])

  return (
    <Toaster
      closeButton
      duration={4000}
      position="bottom-right"
      richColors
      toastOptions={{
        className: 'font-sans',
      }}
    />
  )
}
