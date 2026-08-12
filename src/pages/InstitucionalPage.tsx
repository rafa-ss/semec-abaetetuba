import { Compass, Eye, Landmark } from 'lucide-react'
import { PageHero } from '@/components/ui/PageHero'
import { Seo } from '@/components/ui/Seo'
import { MockBanner } from '@/components/ui/MockBanner'
import { aboutParagraphs, departments, mission, values, vision } from '@/data/institutional'
import { site } from '@/data/site'

export function InstitucionalPage() {
  return (
    <>
      <Seo
        title="Institucional"
        description="Missão, visão, valores, estrutura e gabinete da Secretaria Municipal de Educação de Abaetetuba."
        path="/institucional"
      />
      <PageHero
        kicker="A secretaria"
        title="Institucional"
        description="Quem somos, o que nos orienta e como a SEMEC se organiza para cuidar da rede municipal."
        crumbs={[
          { label: 'Início', href: '/' },
          { label: 'Institucional' },
        ]}
      />

      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <MockBanner>
          Nomes de autoridades, organograma e contatos oficiais ainda não foram inseridos. Os campos entre colchetes são placeholders.
        </MockBanner>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <h2 className="font-serif text-3xl text-navy">Sobre a SEMEC</h2>
            <div className="prose-semec mt-4 max-w-prose text-slate">
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <figure className="overflow-hidden rounded-xl border border-line">
            <img
              src="/images/institucional-sede.jpg"
              alt="Fachada ilustrativa de prédio público municipal — imagem demonstrativa"
              className="h-72 w-full object-cover"
            />
            <figcaption className="bg-white px-4 py-3 text-xs text-slate">
              Imagem ilustrativa. Sede oficial: {site.address}
            </figcaption>
          </figure>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          <article className="rounded-xl bg-navy p-6 text-white">
            <Landmark className="size-6 text-miriti" aria-hidden />
            <h3 className="mt-4 font-serif text-2xl">Missão</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/80">{mission}</p>
          </article>
          <article className="rounded-xl border border-line bg-white p-6">
            <Eye className="size-6 text-tide" aria-hidden />
            <h3 className="mt-4 font-serif text-2xl text-navy">Visão</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate">{vision}</p>
          </article>
          <article className="rounded-xl border border-line bg-sand p-6">
            <Compass className="size-6 text-navy" aria-hidden />
            <h3 className="mt-4 font-serif text-2xl text-navy">Território</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate">
              A política educacional precisa caber na cidade, na estrada e nas ilhas do município de Abaetetuba.
            </p>
          </article>
        </div>

        <h2 className="mt-16 font-serif text-3xl text-navy">Valores</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {values.map((value) => (
            <li key={value.title} className="rounded-xl border border-line bg-white p-5">
              <h3 className="font-serif text-xl text-navy">{value.title}</h3>
              <p className="mt-2 text-sm text-slate">{value.text}</p>
            </li>
          ))}
        </ul>

        <section className="mt-16 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <article className="overflow-hidden rounded-xl border border-line bg-white">
            <img
              src="/images/gabinete-placeholder.jpg"
              alt="Gabinete vazio da secretaria — fotografia placeholder, sem identificação de autoridade"
              className="h-56 w-full object-cover"
            />
            <div className="p-5">
              <p className="text-xs font-bold tracking-[0.14em] text-tide uppercase">Gabinete</p>
              <h2 className="mt-1 font-serif text-2xl text-navy">[Nome da Secretária(o)]</h2>
              <p className="mt-1 text-sm text-slate">Secretária(o) Municipal de Educação — cargo a confirmar</p>
              <p className="mt-4 text-sm text-slate">
                Biografia institucional a ser inserida. Não utilize este espaço com nome de autoridade real até a
                validação oficial da SEMEC.
              </p>
            </div>
          </article>

          <div>
            <h2 className="font-serif text-3xl text-navy">Estrutura e departamentos</h2>
            <ul className="mt-5 divide-y divide-line rounded-xl border border-line bg-white">
              {departments.map((department) => (
                <li key={department.id} className="px-5 py-4">
                  <h3 className="font-semibold text-navy">{department.name}</h3>
                  <p className="text-sm text-slate">{department.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-16 rounded-xl border border-line bg-white p-6">
          <h2 className="font-serif text-2xl text-navy">Informações de contato</h2>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-bold tracking-wide text-slate uppercase">Endereço</dt>
              <dd>{site.address}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold tracking-wide text-slate uppercase">Telefone</dt>
              <dd>{site.phone}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold tracking-wide text-slate uppercase">E-mail</dt>
              <dd>{site.email}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold tracking-wide text-slate uppercase">Atendimento</dt>
              <dd>{site.hours}</dd>
            </div>
          </dl>
        </section>
      </div>
    </>
  )
}
