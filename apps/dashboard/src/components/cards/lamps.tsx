import { Lightbulb } from 'lucide-react'
import { Card } from '~/components/ui/card'
import { cn } from '~/lib/utils'

type LampsCardProps = {
  className?: string
}

export function LampsCard({ className }: LampsCardProps) {
  return (
    <Card.Root className={cn('bg-zinc-50', className)}>
      <Card.Header className="flex items-center gap-2">
        <Lightbulb className="size-7 text-indigo-500" />
        <span className="text-2xl">Lamps</span>
      </Card.Header>
      <Card.Content>A list of checkboxes goes here</Card.Content>
    </Card.Root>
  )
}
