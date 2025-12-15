import { AirVent, Bot, WashingMachine } from 'lucide-react'
import softwareEngineer from '~/assets/software-engineer.svg'
import { Hero } from '~/components/hero'
import { InfoCard } from '~/components/info-card'
import { PageWrapper } from '~/components/page-wrapper'

const cards = [
  { icon: AirVent, title: 'Air Conditioner', description: 'Temperature and mode controls go here' },
  { icon: WashingMachine, title: 'Washing Machine', description: 'Cycle status and settings go here' },
  { icon: Bot, title: 'Robot Vacuum', description: 'Cleaning schedule and status go here' },
]

export function DevicesPage() {
  return (
    <PageWrapper>
      <div className="flex flex-col gap-6">
        <Hero title="Devices" description="Control your devices from near or far away." image={softwareEngineer} />
        <div className="grid grid-cols-3 gap-6">
          {cards.map((card) => (
            <InfoCard key={card.title} {...card} />
          ))}
        </div>
      </div>
    </PageWrapper>
  )
}
