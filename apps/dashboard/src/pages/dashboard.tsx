import { HeroCard, LampsCard, MembersCard, ResourcesCard, WaterCard } from '~/components/cards'
import { PageWrapper } from '~/components/page-wrapper'

export function DashboardPage() {
  return (
    <PageWrapper>
      <div className="grid grid-cols-3 gap-6">
        <HeroCard className="col-span-3" />
        <MembersCard />
        <WaterCard />
        <LampsCard className="row-span-2" />
        <ResourcesCard className="col-span-2" />
      </div>
    </PageWrapper>
  )
}
