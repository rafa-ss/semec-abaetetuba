import { useParams } from 'react-router-dom'
import { PageHero } from '@/components/ui/PageHero'
import { Seo } from '@/components/ui/Seo'
import { MockBanner } from '@/components/ui/MockBanner'
import { ButtonLink } from '@/components/ui/Button'
import { getIcon } from '@/components/icons'
import { getServiceBySlug } from '@/services/catalog'
import { NotFoundPage } from '@/pages/NotFoundPage'

export function ServicoDetalhePage() {
  const { slug } = useParams()
  const service = slug ? getServiceBySlug(slug) : undefined

  if (!service) return <NotFoundPage />

  const Icon = getIcon(service.icon)

  return (
    <>
      <Seo title={service.title} description={service.shortDescription} path={service.href} />
      <PageHero
        kicker="Serviço"
        title={service.title}
        description={service.shortDescription}
        crumbs={[
          { label: 'Início', href: '/' },
          { label: 'Serviços', href: '/servicos' },
          { label: service.title },
        ]}
      />
      <div className="mx-auto max-w-3xl px-4 py-12 md:px-6">
        <MockBanner>Serviço demonstrativo — integração será implementada posteriormente.</MockBanner>
        <div className="mt-8 flex size-14 items-center justify-center rounded-xl bg-tide/10 text-tide">
          <Icon className="size-7" aria-hidden />
        </div>
        <div className="prose-semec mt-6 text-slate">
          <p>{service.description}</p>
          <h2 className="mt-8 font-serif text-2xl text-navy">Quem pode utilizar</h2>
          <p>{service.audience}</p>
          <h2 className="mt-8 font-serif text-2xl text-navy">Como funciona</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5">
            {service.howTo.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink to="/contato">Falar com a SEMEC</ButtonLink>
          <ButtonLink to="/servicos" variant="outline">
            Todos os serviços
          </ButtonLink>
        </div>
      </div>
    </>
  )
}
