import { Droplets } from 'lucide-react'
import { Card } from '~/components/ui/card'
import { cn } from '~/lib/utils'

type WaterCardProps = {
  className?: string
}

export function WaterCard({ className }: WaterCardProps) {
  return (
    <Card.Root className={cn('bg-zinc-50', className)}>
      <Card.Header className="flex items-center gap-2">
        <Droplets className="size-7 text-indigo-500" />
        <span className="text-2xl">Water Consumption</span>
      </Card.Header>
      <Card.Content>A pie chart goes here</Card.Content>
    </Card.Root>
  )
}
