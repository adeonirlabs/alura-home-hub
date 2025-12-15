import type { LucideIcon } from 'lucide-react'
import { Card } from '~/components/ui'
import { cn } from '~/lib/utils'

type InfoCardProps = {
  icon: LucideIcon
  title: string
  description: string
  className?: string
}

export function InfoCard({ icon: Icon, title, description, className }: InfoCardProps) {
  return (
    <Card.Root className={cn('bg-zinc-50', className)}>
      <Card.Header className="flex items-center gap-2">
        <Icon className="size-7 text-indigo-500" />
        <span className="text-2xl">{title}</span>
      </Card.Header>
      <Card.Content>{description}</Card.Content>
    </Card.Root>
  )
}
