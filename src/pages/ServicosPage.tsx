import { PageHero } from '@/components/ui/PageHero'
import { Seo } from '@/components/ui/Seo'
import { MockBanner } from '@/components/ui/MockBanner'
import { ServiceCard } from '@/components/services/ServiceCard'
import { getServices } from '@/services/catalog'

export function ServicosPage() {
  const items = getServices()
  return (
    <>
      <Seo
        title="Serviços"
        description="Catálogo de serviços da SEMEC Abaetetuba: matrícula, transporte, merenda, documentos e ouvidoria."
        path="/servicos"
      />
      <PageHero
        kicker="Cidadão"
        title="Serviços"
        description="Canais da Secretaria para famílias, estudantes e profissionais da rede. Fluxos ainda demonstrativos."
        crumbs={[
          { label: 'Início', href: '/' },
          { label: 'Serviços' },
        ]}
      />
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <MockBanner>
          Serviço demonstrativo — integração será implementada posteriormente. Nenhum protocolo é gerado neste frontend.
        </MockBanner>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <li key={item.id}>
              <ServiceCard item={item} />
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
