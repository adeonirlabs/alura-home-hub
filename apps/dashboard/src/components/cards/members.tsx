import { Users } from 'lucide-react'
import { Card } from '~/components/ui/card'
import { cn } from '~/lib/utils'

type MembersCardProps = {
  className?: string
}

export function MembersCard({ className }: MembersCardProps) {
  return (
    <Card.Root className={cn('bg-zinc-50', className)}>
      <Card.Header className="flex items-center gap-2">
        <Users className="size-7 text-indigo-500" />
        <span className="text-2xl">Family Members</span>
      </Card.Header>
      <Card.Content>A list of names goes here</Card.Content>
    </Card.Root>
  )
}
