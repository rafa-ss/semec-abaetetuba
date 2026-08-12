import { getIcon } from '@/components/icons'
import { SectionTitle } from '@/components/ui/SectionTitle'
import type { ProgramItem } from '@/types'

export function Programs({ items }: { items: ProgramItem[] }) {
  return (
    <section className="paper-grid">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <SectionTitle
          kicker="Política educacional"
          title="Programas e eixos da rede"
          description="Linhas de atuação apresentadas de forma demonstrativa — os nomes oficiais dos programas serão inseridos pela SEMEC."
        />
        <ul className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => {
            const Icon = getIcon(item.icon)
            return (
              <li key={item.id} className="rounded-xl border border-line bg-white p-5 shadow-(--shadow-card)">
                <div className="mb-4 flex size-11 items-center justify-center rounded-lg bg-sand text-navy">
                  <Icon className="size-5" aria-hidden />
                </div>
                <h3 className="font-serif text-xl text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{item.description}</p>
                <p className="mt-4 text-xs font-bold tracking-wide text-tide uppercase">{item.audience}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
