import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu'
import type { ComponentPropsWithoutRef } from 'react'
import { cn } from '~/lib/utils'

const Root = DropdownMenuPrimitive.Root
const Trigger = DropdownMenuPrimitive.Trigger
const Portal = DropdownMenuPrimitive.Portal

function Content({
  className,
  sideOffset = 8,
  ...props
}: ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Content>) {
  return (
    <DropdownMenuPrimitive.Content
      data-slot="dropdown-content"
      sideOffset={sideOffset}
      className={cn('min-w-56 rounded-lg border border-zinc-200 bg-white p-1 shadow-lg', className)}
      {...props}
    />
  )
}

function Item({ className, ...props }: ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Item>) {
  return (
    <DropdownMenuPrimitive.Item
      data-slot="dropdown-item"
      className={cn(
        'flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm outline-none hover:bg-zinc-200',
        className,
      )}
      {...props}
    />
  )
}

function Separator({ className, ...props }: ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Separator>) {
  return (
    <DropdownMenuPrimitive.Separator
      data-slot="dropdown-separator"
      className={cn('my-1 h-px bg-zinc-200', className)}
      {...props}
    />
  )
}

export const DropdownMenu = {
  Root,
  Trigger,
  Portal,
  Content,
  Item,
  Separator,
}
