import type { ButtonHTMLAttributes } from 'react'
import { cn } from '~/lib/utils'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>

export function Button({ className, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex h-10 w-full cursor-pointer items-center justify-center rounded-md bg-indigo-500 px-4 py-2 font-medium text-sm text-white shadow-sm transition-shadow',
        'hover:bg-indigo-400',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/50 focus-visible:ring-offset-2',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    />
  )
}
