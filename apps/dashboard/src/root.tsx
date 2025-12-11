import { HeroCard } from '~/components/cards/hero'
import { LampsCard } from '~/components/cards/lamps'
import { MembersCard } from '~/components/cards/members'
import { ResourcesCard } from '~/components/cards/resources'
import { WaterCard } from '~/components/cards/water'

export default function Root() {
  return (
    <div className="flex h-screen bg-zinc-100 p-2 pl-0!">
      <div className="flex-1 overflow-y-auto rounded-3xl border border-zinc-200 bg-white p-6 shadow-lg shadow-zinc-500/10">
        <div className="grid grid-cols-3 gap-6">
          <HeroCard className="col-span-3" />
          <MembersCard />
          <WaterCard />
          <LampsCard className="row-span-2" />
          <ResourcesCard className="col-span-2" />
        </div>
      </div>
    </div>
  )
}
