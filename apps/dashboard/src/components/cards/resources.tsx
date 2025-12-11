import { ChartLine } from 'lucide-react'
import { Card } from '~/components/ui/card'
import { cn } from '~/lib/utils'

type ResourcesCardProps = {
  className?: string
}

export function ResourcesCard({ className }: ResourcesCardProps) {
  return (
    <Card.Root className={cn('bg-zinc-50', className)}>
      <Card.Header className="flex items-center gap-2">
        <ChartLine className="size-7 text-indigo-500" />
        <span className="text-2xl">Resources Consumption</span>
      </Card.Header>
      <Card.Content>A line chart goes here</Card.Content>
    </Card.Root>
  )
}
