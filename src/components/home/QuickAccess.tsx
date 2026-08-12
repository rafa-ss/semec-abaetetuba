import { Link } from 'react-router-dom'
import { getIcon } from '@/components/icons'
import { SectionTitle } from '@/components/ui/SectionTitle'
import type { QuickAccessItem } from '@/types'

export function QuickAccess({ items }: { items: QuickAccessItem[] }) {
  return (
    <section className="relative z-10 mx-auto -mt-8 max-w-6xl px-4 md:-mt-12 md:px-6">
      <div className="rounded-2xl border border-line bg-white p-5 shadow-(--shadow-card) md:p-8">
        <SectionTitle
          kicker="Acesso rápido"
          title="O que você precisa resolver hoje"
          description="Caminhos curtos para os serviços mais procurados pela comunidade escolar."
        />
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const Icon = getIcon(item.icon)
            return (
              <li key={item.id}>
                <Link
                  to={item.href}
                  className="group flex h-full gap-3 rounded-xl border border-transparent bg-paper px-4 py-4 transition-colors hover:border-river/25 hover:bg-mist focus-visible:border-river"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-navy text-miriti">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block font-serif text-lg text-navy group-hover:underline">{item.title}</span>
                    <span className="block text-sm text-slate">{item.description}</span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
