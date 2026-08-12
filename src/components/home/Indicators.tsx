import { SectionTitle } from '@/components/ui/SectionTitle'
import { MockBanner } from '@/components/ui/MockBanner'
import type { IndicatorItem } from '@/types'

export function Indicators({ items }: { items: IndicatorItem[] }) {
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <SectionTitle
          light
          kicker="A rede em números"
          title="Indicadores da educação municipal"
          description="Os valores abaixo descrevem apenas este protótipo. Estatísticas oficiais serão publicadas após integração com o censo e os sistemas da SEMEC."
        />
        <MockBanner className="mt-6 border-white/15 bg-white/8 text-white">
          Não utilize estes números como dado oficial do município.
        </MockBanner>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <li key={item.id} className="rounded-xl border border-white/10 bg-white/5 px-5 py-6">
              <p className="font-serif text-5xl text-miriti">{item.value}</p>
              <p className="mt-2 font-semibold">{item.label}</p>
              <p className="mt-2 text-sm text-white/65">{item.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
