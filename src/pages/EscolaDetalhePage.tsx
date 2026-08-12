import { Link, useParams } from 'react-router-dom'
import { PageHero } from '@/components/ui/PageHero'
import { Seo } from '@/components/ui/Seo'
import { Badge } from '@/components/ui/Badge'
import { MockBanner } from '@/components/ui/MockBanner'
import { ButtonLink } from '@/components/ui/Button'
import { getSchoolBySlug } from '@/services/catalog'
import { NotFoundPage } from '@/pages/NotFoundPage'

export function EscolaDetalhePage() {
  const { id } = useParams()
  const school = id ? getSchoolBySlug(id) : undefined

  if (!school) return <NotFoundPage />

  return (
    <>
      <Seo title={school.name} description={`Ficha demonstrativa da ${school.name}.`} path={`/escolas/${school.slug}`} />
      <PageHero
        kicker={school.zone}
        title={school.name}
        description={school.notes}
        crumbs={[
          { label: 'Início', href: '/' },
          { label: 'Rede Municipal', href: '/rede-municipal' },
          { label: school.name },
        ]}
      />
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <MockBanner>Ficha escolar fictícia. Telefone, e-mail, código INEP e quantitativos são placeholders.</MockBanner>

        <div className="mt-8 flex flex-wrap gap-2">
          {school.modalities.map((modality) => (
            <Badge key={modality} tone="navy">
              {modality}
            </Badge>
          ))}
        </div>

        <dl className="mt-8 grid gap-5 rounded-xl border border-line bg-white p-6 sm:grid-cols-2">
          <Field label="Código" value={school.code} />
          <Field label="Zona" value={school.zone} />
          <Field label="Endereço" value={school.address} />
          <Field label="Localidade" value={school.neighborhood} />
          <Field label="Telefone" value={school.phone} />
          <Field label="E-mail" value={school.email} />
          <Field label="Turnos" value={school.shifts.join(', ')} />
          <Field label="Estudantes" value={school.studentsEstimate} />
        </dl>

        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink to="/rede-municipal" variant="outline">
            Voltar à rede
          </ButtonLink>
          <ButtonLink to="/servicos/matricula">Orientações de matrícula</ButtonLink>
        </div>
        <p className="mt-6 text-sm text-slate">
          Precisa de outro serviço? Consulte o{' '}
          <Link to="/servicos" className="font-semibold text-river hover:underline">
            catálogo
          </Link>
          .
        </p>
      </div>
    </>
  )
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-bold tracking-wide text-slate uppercase">{label}</dt>
      <dd className="mt-1 text-navy">{value}</dd>
    </div>
  )
}
