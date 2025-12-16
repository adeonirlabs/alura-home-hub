import { createStore } from 'zustand/vanilla'
import type { ToastOptions, ToastStore, ToastType } from '../types'

export const toastStore = createStore<ToastStore>()((set) => ({
  toasts: [],

  add: (toast) => {
    const id = crypto.randomUUID()
    set((state) => ({
      toasts: [...state.toasts, { ...toast, id }],
    }))
    return id
  },

  dismiss: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    })),

  clear: () => set({ toasts: [] }),
}))

const createToastMethod = (type: ToastType) => (message: string, options?: ToastOptions) =>
  toastStore.getState().add({ type, message, ...options })

export const toast = {
  success: createToastMethod('success'),
  error: createToastMethod('error'),
  warning: createToastMethod('warning'),
  info: createToastMethod('info'),
  dismiss: (id: string) => toastStore.getState().dismiss(id),
  clear: () => toastStore.getState().clear(),
}
