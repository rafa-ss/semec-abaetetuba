import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { Download, FileText } from 'lucide-react'
import { PageHero } from '@/components/ui/PageHero'
import { Seo } from '@/components/ui/Seo'
import { Badge } from '@/components/ui/Badge'
import { MockBanner } from '@/components/ui/MockBanner'
import { Button } from '@/components/ui/Button'
import { ButtonLink } from '@/components/ui/Button'
import { Toast } from '@/components/ui/Toast'
import { formatDate } from '@/lib/format'
import { getDocumentBySlug } from '@/services/catalog'
import { NotFoundPage } from '@/pages/NotFoundPage'

export function DocumentoDetalhePage() {
  const { id } = useParams()
  const item = id ? getDocumentBySlug(id) : undefined
  const [toast, setToast] = useState<string | null>(null)

  if (!item) return <NotFoundPage />

  return (
    <>
      <Seo title={item.title} description={item.summary} path={`/documentos/${item.slug}`} />
      <PageHero
        kicker={item.category}
        title={item.title}
        crumbs={[
          { label: 'Início', href: '/' },
          { label: 'Documentos', href: '/documentos' },
          { label: item.title },
        ]}
      />
      <div className="mx-auto max-w-3xl px-4 py-12 md:px-6">
        <MockBanner>
          Este é um placeholder de documento. Não há PDF anexado e o conteúdo não possui validade jurídica.
        </MockBanner>
        <div className="mt-8 rounded-xl border border-line bg-white p-6">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <Badge>{item.category}</Badge>
            <time dateTime={item.publishedAt} className="text-sm text-slate">
              {formatDate(item.publishedAt)}
            </time>
          </div>
          <p className="text-slate">{item.summary}</p>
          <dl className="mt-6 grid gap-4 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-bold text-slate uppercase">Arquivo</dt>
              <dd className="break-all">{item.fileName}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold text-slate uppercase">Tamanho</dt>
              <dd>{item.fileSize}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold text-slate uppercase">Páginas</dt>
              <dd>{item.pages}</dd>
            </div>
          </dl>
          <div className="mt-8 flex min-h-64 flex-col items-center justify-center rounded-lg border border-dashed border-line bg-paper text-center">
            <FileText className="size-10 text-slate" aria-hidden />
            <p className="mt-3 max-w-sm text-sm text-slate">
              Pré-visualização indisponível neste protótipo. O visualizador de PDF será ligado ao repositório de
              arquivos.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button onClick={() => setToast('Download demonstrativo. Nenhum arquivo foi gerado.')}>
              <Download className="size-4" aria-hidden />
              Baixar
            </Button>
            <ButtonLink to="/documentos" variant="outline">
              Voltar ao acervo
            </ButtonLink>
          </div>
        </div>
      </div>
      {toast ? <Toast message={toast} onClose={() => setToast(null)} /> : null}
    </>
  )
}
