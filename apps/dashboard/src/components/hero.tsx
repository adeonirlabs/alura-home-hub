interface HeroProps {
  title: string
  description: string
  image: string
}

export function Hero({ title, description, image }: HeroProps) {
  return (
    <section className="flex items-center justify-between rounded-xl border border-zinc-200 bg-indigo-50 px-8 py-6 text-zinc-900 shadow-lg shadow-zinc-500/5">
      <div className="flex flex-col gap-2">
        <p className="font-medium text-4xl">{title}</p>
        <span className="text-lg text-zinc-700">{description}</span>
      </div>
      {image && <img src={image} alt="" className="mr-32 h-80" />}
    </section>
  )
}
