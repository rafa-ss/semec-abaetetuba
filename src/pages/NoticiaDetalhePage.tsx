import { useParams } from 'react-router-dom'
import { PageHero } from '@/components/ui/PageHero'
import { Seo } from '@/components/ui/Seo'
import { Badge } from '@/components/ui/Badge'
import { NewsCard } from '@/components/news/NewsCard'
import { formatDate } from '@/lib/format'
import { getNewsBySlug, getRelatedNews } from '@/services/catalog'
import { NotFoundPage } from '@/pages/NotFoundPage'

export function NoticiaDetalhePage() {
  const { id } = useParams()
  const item = id ? getNewsBySlug(id) : undefined

  if (!item) return <NotFoundPage />

  const related = getRelatedNews(item.slug)

  return (
    <>
      <Seo title={item.title} description={item.excerpt} path={`/noticias/${item.slug}`} />
      <PageHero
        kicker="Notícia"
        title={item.title}
        crumbs={[
          { label: 'Início', href: '/' },
          { label: 'Notícias', href: '/noticias' },
          { label: item.title },
        ]}
      />
      <article className="mx-auto max-w-3xl px-4 py-12 md:px-6">
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <Badge>{item.category}</Badge>
          <time dateTime={item.publishedAt} className="text-sm text-slate">
            {formatDate(item.publishedAt)}
          </time>
        </div>
        <img
          src={item.image}
          alt={item.imageAlt}
          className="mb-8 h-72 w-full rounded-xl object-cover md:h-96"
        />
        <div className="prose-semec text-lg text-ink">
          {item.content.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>
      {related.length > 0 ? (
        <section className="mx-auto max-w-6xl px-4 pb-16 md:px-6">
          <h2 className="font-serif text-2xl text-navy">Leia também</h2>
          <ul className="mt-6 grid gap-6 md:grid-cols-3">
            {related.map((newsItem) => (
              <li key={newsItem.id}>
                <NewsCard item={newsItem} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  )
}
