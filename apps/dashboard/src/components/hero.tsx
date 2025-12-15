import visionaryTechnology from '~/assets/visionary-technology.svg'
import { useUser } from '~/hooks/use-auth'

export function Hero() {
  const user = useUser()

  return (
    <section className="flex items-center justify-between rounded-xl border border-zinc-200 bg-indigo-50 px-8 py-6 text-zinc-900 shadow-lg shadow-zinc-500/5">
      <div className="flex flex-col gap-2">
        <p className="font-medium text-4xl">Hey, {user?.firstName ?? user?.username ?? 'Guest'}!</p>
        <span className="text-lg text-zinc-700">Check the informations of your smart house.</span>
      </div>
      <img src={visionaryTechnology} alt="Visionary Technology" className="mr-32 h-80" />
    </section>
  )
}
