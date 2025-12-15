import { ChartLine, Droplets, Lightbulb, Users } from 'lucide-react'
import visionaryTechnology from '~/assets/visionary-technology.svg'
import { Hero } from '~/components/hero'
import { InfoCard } from '~/components/info-card'
import { PageWrapper } from '~/components/page-wrapper'
import { useUser } from '~/hooks/use-auth'

const cards = [
  { icon: Users, title: 'Family Members', description: 'A list of names goes here' },
  { icon: Droplets, title: 'Water Consumption', description: 'A pie chart goes here' },
  { icon: Lightbulb, title: 'Lamps', description: 'A list of checkboxes goes here', className: 'row-span-2' },
  { icon: ChartLine, title: 'Resources Consumption', description: 'A line chart goes here', className: 'col-span-2' },
]

export function DashboardPage() {
  const user = useUser()
  const greeting = `Hey, ${user?.firstName ?? user?.username ?? 'Guest'}!`

  return (
    <PageWrapper>
      <div className="flex flex-col gap-6">
        <Hero title={greeting} description="Check the information of your smart house." image={visionaryTechnology} />
        <div className="grid grid-cols-3 gap-6">
          {cards.map((card) => (
            <InfoCard key={card.title} {...card} />
          ))}
        </div>
      </div>
    </PageWrapper>
  )
}
