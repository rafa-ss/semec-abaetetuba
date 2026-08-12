import { useEffect, useMemo, useState } from 'react'
import { PageHero } from '@/components/ui/PageHero'
import { Seo } from '@/components/ui/Seo'
import { SearchBar } from '@/components/ui/SearchBar'
import { FilterChips } from '@/components/ui/FilterChips'
import { EmptyState } from '@/components/ui/EmptyState'
import { MockBanner } from '@/components/ui/MockBanner'
import { CardSkeleton } from '@/components/ui/Skeleton'
import { SchoolCard } from '@/components/schools/SchoolCard'
import { filterSchools } from '@/services/catalog'
import type { SchoolModality, SchoolZone } from '@/types'

const zones: Array<SchoolZone | 'Todas'> = ['Todas', 'Urbana', 'Rural', 'Ilhas']
const modalities: Array<SchoolModality | 'Todas'> = [
  'Todas',
  'Educação Infantil',
  'Anos Iniciais',
  'Anos Finais',
  'EJA',
  'Educação Especial',
]

export function RedeMunicipalPage() {
  const [query, setQuery] = useState('')
  const [zone, setZone] = useState<SchoolZone | 'Todas'>('Todas')
  const [modality, setModality] = useState<SchoolModality | 'Todas'>('Todas')
  const [loading, setLoading] = useState(true)

  const results = useMemo(
    () => filterSchools({ query, zone, modality }),
    [query, zone, modality],
  )

  useEffect(() => {
    setLoading(true)
    const timer = window.setTimeout(() => setLoading(false), 260)
    return () => window.clearTimeout(timer)
  }, [query, zone, modality])

  return (
    <>
      <Seo
        title="Rede Municipal de Ensino"
        description="Consulte escolas municipais de Abaetetuba por nome, zona e modalidade. Cadastro demonstrativo."
        path="/rede-municipal"
      />
      <PageHero
        kicker="Território"
        title="Rede Municipal de Ensino"
        description="Escolas da sede, da estrada e das ilhas. Os cadastros desta página são fictícios e servem para validar a consulta."
        crumbs={[
          { label: 'Início', href: '/' },
          { label: 'Rede Municipal' },
        ]}
      />

      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <MockBanner>
          Nenhuma escola listada corresponde, de propósito, a um estabelecimento oficial. Substitua src/data/schools.ts pelo retorno da API.
        </MockBanner>

        <div className="mt-8 grid gap-6 rounded-xl border border-line bg-white p-5 md:grid-cols-[1fr_auto] md:p-6">
          <SearchBar
            id="busca-escola"
            label="Buscar escola"
            placeholder="Nome, bairro ou zona"
            value={query}
            onChange={setQuery}
          />
          <p className="self-center text-sm text-slate" aria-live="polite">
            {results.length} {results.length === 1 ? 'escola encontrada' : 'escolas encontradas'}
          </p>
        </div>

        <div className="mt-6 space-y-5">
          <FilterChips
            label="Zona"
            options={zones}
            value={zone}
            onChange={(value) => setZone(value as SchoolZone | 'Todas')}
          />
          <FilterChips
            label="Modalidade"
            options={modalities}
            value={modality}
            onChange={(value) => setModality(value as SchoolModality | 'Todas')}
          />
        </div>

        {loading ? (
          <ul className="mt-10 grid gap-5 md:grid-cols-2" aria-busy="true" aria-label="Carregando escolas">
            {Array.from({ length: 4 }, (_, index) => (
              <li key={index}>
                <CardSkeleton />
              </li>
            ))}
          </ul>
        ) : results.length === 0 ? (
          <div className="mt-10">
            <EmptyState
              title="Nenhuma escola encontrada"
              description="Ajuste a busca ou limpe os filtros. Os dados atuais são apenas demonstrativos."
            />
          </div>
        ) : (
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {results.map((school) => (
              <li key={school.id}>
                <SchoolCard school={school} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  )
}
