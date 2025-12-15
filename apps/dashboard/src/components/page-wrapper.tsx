import type { ReactNode } from 'react'

type PageWrapperProps = {
  children: ReactNode
}

export function PageWrapper({ children }: PageWrapperProps) {
  return (
    <div className="flex h-screen bg-zinc-100 p-2 pl-0!">
      <div className="flex-1 overflow-y-auto rounded-3xl border border-zinc-200 bg-white p-6 shadow-lg shadow-zinc-500/10">
        {children}
      </div>
    </div>
  )
}
