import { LampsCard, MembersCard, ResourcesCard, WaterCard } from '~/components/cards'
import { Hero } from '~/components/hero'
import { PageWrapper } from '~/components/page-wrapper'

export function DashboardPage() {
  return (
    <PageWrapper>
      <div className="flex flex-col gap-6">
        <Hero />
        <div className="grid grid-cols-3 gap-6">
          <MembersCard />
          <WaterCard />
          <LampsCard className="row-span-2" />
          <ResourcesCard className="col-span-2" />
        </div>
      </div>
    </PageWrapper>
  )
}
