export type ToastType = 'success' | 'error' | 'warning' | 'info'

export type ToastOptions = {
  description?: string
  duration?: number
  action?: {
    label: string
    onClick: () => void
  }
}

export type ToastMessage = ToastOptions & {
  id: string
  type: ToastType
  message: string
}

export type ToastState = {
  toasts: ToastMessage[]
}

export type ToastActions = {
  add: (toast: Omit<ToastMessage, 'id'>) => string
  dismiss: (id: string) => void
  clear: () => void
}

export type ToastStore = ToastState & ToastActions
