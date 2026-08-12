import { Link } from 'react-router-dom'
import { Download, Eye, FileText } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { formatDate } from '@/lib/format'
import type { DocumentItem } from '@/types'

export function DocumentCard({
  item,
  onDownload,
}: {
  item: DocumentItem
  onDownload: (item: DocumentItem) => void
}) {
  return (
    <article className="flex flex-col rounded-xl border border-line bg-white p-5 shadow-(--shadow-card) sm:flex-row sm:items-start sm:gap-4">
      <div className="mb-3 flex size-12 shrink-0 items-center justify-center rounded-lg bg-mist text-river sm:mb-0">
        <FileText className="size-6" aria-hidden />
      </div>
      <div className="min-w-0 flex-1">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <Badge>{item.category}</Badge>
          <time dateTime={item.publishedAt} className="text-xs font-medium text-slate uppercase">
            {formatDate(item.publishedAt)}
          </time>
        </div>
        <h3 className="font-serif text-lg text-navy">
          <Link to={`/documentos/${item.slug}`} className="hover:underline">
            {item.title}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-slate">{item.summary}</p>
        <p className="mt-2 text-xs text-slate">
          {item.fileName} · {item.fileSize} · {item.pages} páginas
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link
            to={`/documentos/${item.slug}`}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-line px-3 text-sm font-semibold text-navy hover:border-river"
          >
            <Eye className="size-4" aria-hidden />
            Visualizar
          </Link>
          <button
            type="button"
            onClick={() => onDownload(item)}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-md bg-river px-3 text-sm font-semibold text-white hover:bg-navy"
          >
            <Download className="size-4" aria-hidden />
            Baixar
          </button>
        </div>
      </div>
    </article>
  )
}
