import { useEffect, useMemo, useState } from 'react'
import { PageHero } from '@/components/ui/PageHero'
import { Seo } from '@/components/ui/Seo'
import { SearchBar } from '@/components/ui/SearchBar'
import { FilterChips } from '@/components/ui/FilterChips'
import { EmptyState } from '@/components/ui/EmptyState'
import { MockBanner } from '@/components/ui/MockBanner'
import { Pagination } from '@/components/ui/Pagination'
import { Toast } from '@/components/ui/Toast'
import { CardSkeleton } from '@/components/ui/Skeleton'
import { DocumentCard } from '@/components/documents/DocumentCard'
import { documentCategories } from '@/data/documents'
import { filterDocuments } from '@/services/catalog'
import type { DocumentCategory, DocumentItem } from '@/types'

const PAGE_SIZE = 5

export function DocumentosPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<DocumentCategory | 'Todas'>('Todas')
  const [page, setPage] = useState(1)
  const [toast, setToast] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  const results = useMemo(() => filterDocuments({ query, category }), [query, category])
  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE))
  const current = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  useEffect(() => {
    setLoading(true)
    const timer = window.setTimeout(() => setLoading(false), 260)
    return () => window.clearTimeout(timer)
  }, [query, category])

  function handleFilter(next: DocumentCategory | 'Todas') {
    setCategory(next)
    setPage(1)
  }

  function handleQuery(value: string) {
    setQuery(value)
    setPage(1)
  }

  function handleDownload(item: DocumentItem) {
    setToast(`Download demonstrativo: “${item.fileName}” não é um arquivo real.`)
  }

  return (
    <>
      <Seo
        title="Documentos"
        description="Portarias, resoluções, editais e calendários da SEMEC — acervo demonstrativo."
        path="/documentos"
      />
      <PageHero
        kicker="Acervo"
        title="Documentos"
        description="Biblioteca pública de atos e comunicados. Os arquivos desta versão são placeholders."
        crumbs={[
          { label: 'Início', href: '/' },
          { label: 'Documentos' },
        ]}
      />
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <MockBanner>
          Visualizar e baixar não abrem PDFs oficiais. Os botões apenas demonstram a interface.
        </MockBanner>
        <div className="mt-8">
          <SearchBar
            id="busca-documento"
            label="Buscar documento"
            placeholder="Título ou trecho do resumo"
            value={query}
            onChange={handleQuery}
          />
        </div>
        <div className="mt-6">
          <FilterChips
            label="Categoria"
            options={['Todas', ...documentCategories]}
            value={category}
            onChange={(value) => handleFilter(value as DocumentCategory | 'Todas')}
          />
        </div>
        {loading ? (
          <ul className="mt-8 space-y-4" aria-busy="true" aria-label="Carregando documentos">
            {Array.from({ length: 3 }, (_, index) => (
              <li key={index}>
                <CardSkeleton />
              </li>
            ))}
          </ul>
        ) : results.length === 0 ? (
          <div className="mt-10">
            <EmptyState
              title="Nenhum documento encontrado"
              description="Tente outra palavra ou selecione a categoria Todas."
            />
          </div>
        ) : (
          <ul className="mt-8 space-y-4">
            {current.map((item) => (
              <li key={item.id}>
                <DocumentCard item={item} onDownload={handleDownload} />
              </li>
            ))}
          </ul>
        )}
        <Pagination page={Math.min(page, totalPages)} totalPages={totalPages} onPageChange={setPage} />
      </div>
      {toast ? <Toast message={toast} onClose={() => setToast(null)} /> : null}
    </>
  )
}
