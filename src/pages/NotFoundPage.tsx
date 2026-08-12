import { ButtonLink } from '@/components/ui/Button'
import { Seo } from '@/components/ui/Seo'

export function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col justify-center px-4 py-20 text-center">
      <Seo title="Página não encontrada" description="O endereço solicitado não existe neste portal." />
      <p className="text-xs font-bold tracking-[0.18em] text-tide uppercase">Erro 404</p>
      <h1 className="mt-3 font-serif text-4xl text-navy">Esta margem ainda não tem porto</h1>
      <p className="mt-4 text-slate">
        A página que você procura não está neste protótipo — ou o endereço foi digitado de forma incompleta.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink to="/">Voltar ao início</ButtonLink>
        <ButtonLink to="/busca" variant="outline">
          Buscar no portal
        </ButtonLink>
      </div>
    </div>
  )
}
