import type { LucideIcon } from 'lucide-react'
import { MoreVertical, User as UserIcon } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { Fragment } from 'react/jsx-runtime'
import { DropdownMenu } from '~/components/ui/dropdown'
import { cn } from '~/lib/utils'

type MenuItem = {
  title: string
  icon: LucideIcon
  separator?: boolean
  onClick?: () => void
}

type UserData = {
  name: string
  email: string
  avatar: string
}

type UserProps = {
  user: UserData
  items: MenuItem[]
  collapsed?: boolean
}

function CollapsedContent() {
  return (
    <motion.div
      animate={{ opacity: 1 }}
      className="flex size-8 items-center justify-center"
      exit={{ opacity: 0 }}
      initial={{ opacity: 0 }}
      key="collapsed"
      transition={{ duration: 0.3 }}
    >
      <UserIcon className="pointer-events-none size-4 text-zinc-600" />
    </motion.div>
  )
}

function ExpandedContent({ user }: { user: UserData }) {
  return (
    <motion.div
      animate={{ opacity: 1 }}
      className="flex h-12 w-full items-center gap-2 px-2"
      exit={{ opacity: 0 }}
      initial={{ opacity: 0 }}
      key="expanded"
      transition={{ duration: 0.3, delay: 0.15 }}
    >
      <img
        alt={user.name}
        className="pointer-events-none size-8 shrink-0 rounded-md object-cover grayscale-100"
        src={user.avatar}
      />
      <div className="flex flex-1 items-center justify-between gap-2 overflow-hidden whitespace-nowrap">
        <div className="flex flex-col items-start text-left">
          <span className="font-medium text-sm">{user.name}</span>
          <span className="text-xs text-zinc-500">{user.email}</span>
        </div>
        <MoreVertical className="pointer-events-none size-4 shrink-0 text-zinc-500" />
      </div>
    </motion.div>
  )
}

export function User({ user, items, collapsed }: UserProps) {
  return (
    <div className="flex h-12 w-full items-center">
      <DropdownMenu.Root>
        <DropdownMenu.Trigger asChild>
          <button
            className={cn(
              'flex cursor-pointer items-center rounded-md outline-0 transition-colors hover:bg-zinc-200 hover:[&_svg]:text-indigo-500',
              collapsed ? 'justify-center' : 'w-full',
            )}
            type="button"
          >
            <AnimatePresence mode="wait">
              {collapsed ? <CollapsedContent /> : <ExpandedContent user={user} />}
            </AnimatePresence>
          </button>
        </DropdownMenu.Trigger>

        <DropdownMenu.Portal>
          <DropdownMenu.Content align="end" side="right">
            <div className="flex items-center gap-2 border-zinc-200 border-b p-2">
              <img alt={user.name} className="size-8 rounded-md" src={user.avatar} />
              <div className="flex flex-col">
                <span className="font-medium text-sm">{user.name}</span>
                <span className="text-xs text-zinc-400">{user.email}</span>
              </div>
            </div>

            <div className="flex flex-col pt-1">
              {items.map((item) => (
                <Fragment key={`user-${item.title}`}>
                  {item.separator && <DropdownMenu.Separator />}
                  <div>
                    <DropdownMenu.Item className="hover:[&_svg]:text-indigo-500" onSelect={item.onClick}>
                      <item.icon className="pointer-events-none size-4 shrink-0 text-zinc-600" />
                      {item.title}
                    </DropdownMenu.Item>
                  </div>
                </Fragment>
              ))}
            </div>
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>
    </div>
  )
}
