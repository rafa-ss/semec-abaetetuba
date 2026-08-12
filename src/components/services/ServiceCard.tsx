import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { getIcon } from '@/components/icons'
import type { ServiceItem } from '@/types'

export function ServiceCard({ item }: { item: ServiceItem }) {
  const Icon = getIcon(item.icon)
  return (
    <article className="flex h-full flex-col rounded-xl border border-line bg-white p-5 shadow-(--shadow-card)">
      <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-tide/10 text-tide">
        <Icon className="size-6" aria-hidden />
      </div>
      <h3 className="font-serif text-xl text-navy">{item.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate">{item.shortDescription}</p>
      <Link
        to={item.href}
        className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-river hover:underline"
      >
        Acessar serviço
        <ArrowUpRight className="size-4" aria-hidden />
      </Link>
    </article>
  )
}
