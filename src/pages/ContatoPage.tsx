import { useState, type FormEvent } from 'react'
import { Mail, MapPin, Phone, Clock } from 'lucide-react'
import { PageHero } from '@/components/ui/PageHero'
import { Seo } from '@/components/ui/Seo'
import { MockBanner } from '@/components/ui/MockBanner'
import { Button } from '@/components/ui/Button'
import { Toast } from '@/components/ui/Toast'
import { site } from '@/data/site'

export function ContatoPage() {
  const [toast, setToast] = useState<string | null>(null)
  const [sent, setSent] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSent(true)
    setToast('Mensagem demonstrativa registrada apenas nesta tela. Nenhum e-mail foi enviado.')
    event.currentTarget.reset()
  }

  return (
    <>
      <Seo
        title="Contato"
        description="Fale com a Secretaria Municipal de Educação de Abaetetuba. Endereço, telefone e formulário demonstrativo."
        path="/contato"
      />
      <PageHero
        kicker="Atendimento"
        title="Contato"
        description="Canais institucionais da SEMEC. Os dados abaixo são placeholders até a publicação oficial."
        crumbs={[
          { label: 'Início', href: '/' },
          { label: 'Contato' },
        ]}
      />
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <MockBanner>
          O formulário não envia correspondência. Endereço, telefone e e-mail aguardam inserção da equipe da SEMEC.
        </MockBanner>

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <aside className="space-y-4">
            <Info icon={MapPin} title="Endereço" text={site.address} />
            <Info icon={Phone} title="Telefone" text={site.phone} />
            <Info icon={Mail} title="E-mail" text={site.email} />
            <Info icon={Clock} title="Horário" text={site.hours} />
            <figure className="overflow-hidden rounded-xl border border-line">
              <img
                src="/images/mapa-abaetetuba.jpg"
                alt="Mapa ilustrativo e fictício do município, com rios e ilhas — não usar para navegação"
                className="h-64 w-full object-cover"
              />
              <figcaption className="bg-white px-4 py-3 text-xs text-slate">
                Mapa placeholder. Substituir por mapa oficial ou embed quando houver endereço validado.
              </figcaption>
            </figure>
          </aside>

          <form onSubmit={handleSubmit} className="rounded-xl border border-line bg-white p-6 shadow-(--shadow-card)">
            <h2 className="font-serif text-2xl text-navy">Escreva para a SEMEC</h2>
            <p className="mt-1 text-sm text-slate">Todos os campos são visuais. Nada é persistido.</p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Field id="nome" label="Nome completo" required />
              <Field id="email" label="E-mail" type="email" required />
              <Field id="telefone" label="Telefone" />
              <div>
                <label htmlFor="assunto" className="mb-1 block text-sm font-semibold text-navy">
                  Assunto
                </label>
                <select
                  id="assunto"
                  name="assunto"
                  className="h-12 w-full rounded-md border border-line bg-white px-3"
                  defaultValue="informação"
                >
                  <option value="informação">Pedido de informação</option>
                  <option value="matricula">Matrícula</option>
                  <option value="ouvidoria">Ouvidoria</option>
                  <option value="imprensa">Imprensa</option>
                </select>
              </div>
            </div>
            <div className="mt-4">
              <label htmlFor="mensagem" className="mb-1 block text-sm font-semibold text-navy">
                Mensagem
              </label>
              <textarea
                id="mensagem"
                name="mensagem"
                required
                rows={6}
                className="w-full rounded-md border border-line px-3 py-2"
              />
            </div>
            <Button type="submit" className="mt-5">
              Enviar mensagem
            </Button>
            {sent ? (
              <p className="mt-3 text-sm text-tide-deep" role="status">
                Formulário processado localmente. Nenhuma mensagem saiu deste navegador.
              </p>
            ) : null}
          </form>
        </div>
      </div>
      {toast ? <Toast message={toast} onClose={() => setToast(null)} /> : null}
    </>
  )
}

function Info({
  icon: Icon,
  title,
  text,
}: {
  icon: typeof Mail
  title: string
  text: string
}) {
  return (
    <div className="flex gap-3 rounded-xl border border-line bg-white p-4">
      <Icon className="mt-0.5 size-5 text-tide" aria-hidden />
      <div>
        <p className="text-xs font-bold tracking-wide text-slate uppercase">{title}</p>
        <p className="text-navy">{text}</p>
      </div>
    </div>
  )
}

function Field({
  id,
  label,
  type = 'text',
  required = false,
}: {
  id: string
  label: string
  type?: string
  required?: boolean
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-semibold text-navy">
        {label}
        {required ? <span className="text-tide"> *</span> : null}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        className="h-12 w-full rounded-md border border-line px-3"
      />
    </div>
  )
}
