import { PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { useState } from 'react'

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div
      className={`flex h-screen flex-col border-zinc-200 border-r bg-zinc-50 text-zinc-900 transition-all duration-300 ease-in-out ${collapsed ? 'w-16' : 'w-64'}`}
    >
      <div className="flex h-14 items-center gap-2 border-zinc-200 border-b px-4">
        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md transition-colors hover:bg-zinc-200"
        >
          {collapsed ? <PanelLeftOpen className="size-5" /> : <PanelLeftClose className="size-5" />}
        </button>
        <div
          className={`inline-flex overflow-hidden whitespace-nowrap transition-all delay-150 duration-300 ${collapsed ? 'w-0 opacity-0' : 'w-auto opacity-100'}`}
        >
          <span className="font-bold text-xl">Home</span>
          <span className="font-light text-xl">Hub</span>
        </div>
      </div>

      <div className="flex-1" />
    </div>
  )
}
