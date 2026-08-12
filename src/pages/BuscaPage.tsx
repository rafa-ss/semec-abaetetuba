import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { PageHero } from '@/components/ui/PageHero'
import { Seo } from '@/components/ui/Seo'
import { SearchBar } from '@/components/ui/SearchBar'
import { EmptyState } from '@/components/ui/EmptyState'
import { searchPortal } from '@/services/catalog'

const labels = {
  noticia: 'Notícia',
  documento: 'Documento',
  escola: 'Escola',
  servico: 'Serviço',
} as const

export function BuscaPage() {
  const [params, setParams] = useSearchParams()
  const initial = params.get('q') ?? ''
  const [query, setQuery] = useState(initial)
  const results = useMemo(() => searchPortal(query), [query])

  function update(value: string) {
    setQuery(value)
    setParams(value ? { q: value } : {})
  }

  return (
    <>
      <Seo title="Busca" description="Pesquise notícias, documentos, escolas e serviços do portal SEMEC." path="/busca" />
      <PageHero
        kicker="Pesquisa"
        title="Busca no portal"
        description="A consulta percorre apenas os dados mockados disponíveis neste frontend."
        crumbs={[
          { label: 'Início', href: '/' },
          { label: 'Busca' },
        ]}
      />
      <div className="mx-auto max-w-3xl px-4 py-12 md:px-6">
        <SearchBar
          id="busca-pagina"
          label="Buscar no portal"
          placeholder="Digite um termo"
          value={query}
          onChange={update}
        />
        {query.trim().length < 2 ? (
          <p className="mt-6 text-slate">Digite ao menos dois caracteres para iniciar a busca.</p>
        ) : results.length === 0 ? (
          <div className="mt-8">
            <EmptyState
              title="Sem resultados"
              description={`Nada encontrado para “${query}” nos cadastros demonstrativos.`}
            />
          </div>
        ) : (
          <ul className="mt-8 divide-y divide-line rounded-xl border border-line bg-white">
            {results.map((item) => (
              <li key={`${item.type}-${item.id}`}>
                <Link to={item.href} className="block px-5 py-4 hover:bg-mist/60">
                  <p className="text-xs font-bold tracking-wide text-tide uppercase">{labels[item.type]}</p>
                  <p className="font-serif text-xl text-navy">{item.title}</p>
                  <p className="text-sm text-slate">{item.excerpt}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  )
}
