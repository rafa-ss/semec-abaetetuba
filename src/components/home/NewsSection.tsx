import { ButtonLink } from '@/components/ui/Button'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { NewsCard } from '@/components/news/NewsCard'
import type { NewsItem } from '@/types'

export function NewsSection({ items }: { items: NewsItem[] }) {
  const [featured, ...rest] = items
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <SectionTitle
          kicker="Comunicação"
          title="Notícias da rede"
          description="Informes demonstrativos sobre formação, merenda, transporte e a vida das escolas."
        />
        <ButtonLink to="/noticias" variant="outline">
          Todas as notícias
        </ButtonLink>
      </div>
      {featured ? (
        <div className="mb-6">
          <NewsCard item={featured} featured />
        </div>
      ) : null}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {rest.slice(0, 3).map((item) => (
          <NewsCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}
