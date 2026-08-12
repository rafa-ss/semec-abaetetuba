import { Breadcrumb } from '@/components/ui/Breadcrumb'

interface PageHeroProps {
  kicker?: string
  title: string
  description?: string
  crumbs: Array<{ label: string; href?: string }>
}

export function PageHero({ kicker, title, description, crumbs }: PageHeroProps) {
  return (
    <header className="border-b border-navy/10 bg-navy text-white">
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-14">
        <div className="[&_a]:text-white/75 [&_a:hover]:text-miriti [&_span]:text-white">
          <Breadcrumb items={crumbs} />
        </div>
        {kicker ? (
          <p className="mb-2 text-[0.72rem] font-bold tracking-[0.18em] text-miriti uppercase">{kicker}</p>
        ) : null}
        <h1 className="max-w-3xl font-serif text-3xl leading-tight font-semibold text-balance md:text-5xl">
          {title}
        </h1>
        {description ? <p className="mt-4 max-w-2xl text-base text-white/80 md:text-lg">{description}</p> : null}
      </div>
    </header>
  )
}
