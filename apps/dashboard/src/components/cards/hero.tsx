import visionaryTechnology from '~/assets/visionary-technology.svg'
import { Card } from '~/components/ui'
import { useUser } from '~/hooks/use-auth'
import { cn } from '~/lib/utils'

type HeroCardProps = {
  className?: string
}

export function HeroCard({ className }: HeroCardProps) {
  const user = useUser()

  return (
    <Card.Root className={cn('bg-indigo-50', className)}>
      <Card.Content className="flex items-center justify-between px-8">
        <div className="flex flex-col gap-2">
          <p className="font-medium text-4xl">Hey, {user?.username ?? 'Guest'}!</p>
          <span className="text-lg text-zinc-700">Check the informations of your smart house.</span>
        </div>
        <img src={visionaryTechnology} alt="Visionary Technology" className="mr-32 h-80" />
      </Card.Content>
    </Card.Root>
  )
}
