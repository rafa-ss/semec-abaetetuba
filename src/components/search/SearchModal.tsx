import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FileText, Newspaper, School, Sparkles } from 'lucide-react'
import { Modal } from '@/components/ui/Modal'
import { SearchBar } from '@/components/ui/SearchBar'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { searchPortal } from '@/services/catalog'
import type { SearchResult } from '@/types'

const icons = {
  noticia: Newspaper,
  documento: FileText,
  escola: School,
  servico: Sparkles,
} as const

interface SearchModalProps {
  open: boolean
  onClose: () => void
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('')
  const debounced = useDebouncedValue(query)
  const results = useMemo(() => searchPortal(debounced), [debounced])
  const navigate = useNavigate()

  useEffect(() => {
    if (!open) setQuery('')
  }, [open])

  function go(href: string) {
    onClose()
    void navigate(href)
  }

  return (
    <Modal open={open} title="Buscar no portal" onClose={onClose}>
      <SearchBar
        id="portal-search"
        value={query}
        onChange={setQuery}
        placeholder="Notícias, escolas, documentos ou serviços"
        label="Buscar no portal"
      />
      <div className="mt-4 max-h-[50vh] overflow-y-auto">
        {debounced.trim().length < 2 ? (
          <p className="text-sm text-slate">Digite ao menos dois caracteres. A busca usa os dados mockados deste frontend.</p>
        ) : results.length === 0 ? (
          <p className="text-sm text-slate">Nenhum resultado para “{debounced}”.</p>
        ) : (
          <ul className="divide-y divide-line">
            {results.map((item) => (
              <ResultRow key={`${item.type}-${item.id}`} item={item} onSelect={go} />
            ))}
          </ul>
        )}
      </div>
      {query.trim().length >= 2 ? (
        <button
          type="button"
          className="mt-4 text-sm font-semibold text-river hover:underline"
          onClick={() => go(`/busca?q=${encodeURIComponent(query)}`)}
        >
          Ver todos os resultados
        </button>
      ) : null}
    </Modal>
  )
}

function ResultRow({ item, onSelect }: { item: SearchResult; onSelect: (href: string) => void }) {
  const Icon = icons[item.type]
  return (
    <li>
      <button
        type="button"
        onClick={() => onSelect(item.href)}
        className="flex w-full gap-3 px-1 py-3 text-left hover:bg-mist/70"
      >
        <Icon className="mt-0.5 size-4 shrink-0 text-tide" aria-hidden />
        <span>
          <span className="block font-semibold text-navy">{item.title}</span>
          <span className="block text-sm text-slate">{item.meta} · {item.excerpt}</span>
        </span>
      </button>
    </li>
  )
}
