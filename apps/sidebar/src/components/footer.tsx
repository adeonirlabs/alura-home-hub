import type { LucideIcon } from 'lucide-react'
import { cn } from '~/lib/utils'

type MenuItem = {
  title: string
  icon: LucideIcon
  onClick: () => void
}

type FooterProps = {
  items: MenuItem[]
  collapsed?: boolean
}

export function Footer({ items, collapsed }: FooterProps) {
  return (
    <nav className="flex flex-col">
      {items.map((item) => (
        <button
          className={cn(
            'flex cursor-pointer items-center rounded-md transition-colors hover:bg-zinc-200 hover:[&_svg]:text-indigo-500',
            collapsed ? 'my-0.5 size-8 justify-center' : 'h-9 gap-2 px-2',
          )}
          key={`footer-${item.title}`}
          onClick={item.onClick}
          type="button"
        >
          <item.icon className="pointer-events-none size-4 shrink-0 text-zinc-600" />
          <span
            className={cn(
              'overflow-hidden whitespace-nowrap text-sm transition-all delay-150 duration-300',
              collapsed ? 'w-0 opacity-0' : 'w-auto opacity-100',
            )}
          >
            {item.title}
          </span>
        </button>
      ))}
    </nav>
  )
}
