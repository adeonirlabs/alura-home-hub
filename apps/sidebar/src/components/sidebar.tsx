import type { LucideIcon } from 'lucide-react'
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { useSidebar } from '~/hooks/use-sidebar'
import { cn } from '~/lib/utils'
import { Footer } from './footer'
import { User } from './user'

type UserMenuItem = {
  title: string
  icon: LucideIcon
  separator?: boolean
}

type FooterMenuItem = {
  title: string
  url: string
  icon: LucideIcon
}

type UserData = {
  name: string
  email: string
  avatar: string
}

type SidebarProps = {
  user: UserData
  userItems: UserMenuItem[]
  footerItems: FooterMenuItem[]
}

export function Sidebar({ user, userItems, footerItems }: SidebarProps) {
  const { collapsed, toggle } = useSidebar()

  return (
    <>
      <div className="flex h-14 items-center gap-2 px-4">
        <button
          type="button"
          onClick={toggle}
          className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md transition-colors duration-300 hover:bg-zinc-200"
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

      <div className="flex-1" />

      <div className="space-y-2 p-4">
        <Footer items={footerItems} collapsed={collapsed} />
        <User user={user} items={userItems} collapsed={collapsed} />
      </div>
    </>
  )
}
