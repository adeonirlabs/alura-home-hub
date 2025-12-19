import { UiCard, UiCardContent, UiCardHeader } from '@home-hub/ui-react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '~/lib/utils'

type InfoCardProps = {
  icon: LucideIcon
  title: string
  description: string
  className?: string
}

export function InfoCard({ icon: Icon, title, description, className }: InfoCardProps) {
  return (
    <UiCard customClass={cn('bg-zinc-50', className)}>
      <UiCardHeader>
        <div className="flex items-center gap-2">
          <Icon className="size-7 text-indigo-500" />
          <span className="text-2xl">{title}</span>
        </div>
      </UiCardHeader>
      <UiCardContent>{description}</UiCardContent>
    </UiCard>
  )
}
