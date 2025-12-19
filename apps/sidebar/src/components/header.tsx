import { PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { cn } from '~/lib/utils'

type HeaderProps = {
  collapsed?: boolean
  onToggle: () => void
}

export function Header({ collapsed, onToggle }: HeaderProps) {
  return (
    <div className="flex h-14 items-center gap-2 px-4">
      <button
        className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md transition-colors duration-300 hover:bg-zinc-200"
        onClick={onToggle}
        type="button"
      >
        {collapsed ? <PanelLeftOpen className="size-5" /> : <PanelLeftClose className="size-5" />}
      </button>
      <div
        className={cn(
          'inline-flex overflow-hidden whitespace-nowrap transition-all delay-150 duration-300',
          collapsed ? 'w-0 opacity-0' : 'w-auto opacity-100',
        )}
      >
        <span className="font-bold text-xl">Home</span>
        <span className="font-light text-indigo-500 text-xl">Hub</span>
      </div>
    </div>
  )
}
