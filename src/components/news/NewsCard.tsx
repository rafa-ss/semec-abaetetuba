import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { formatDate } from '@/lib/format'
import { cn } from '@/lib/cn'
import type { NewsItem } from '@/types'

interface NewsCardProps {
  item: NewsItem
  featured?: boolean
}

export function NewsCard({ item, featured = false }: NewsCardProps) {
  return (
    <article
      className={cn(
        'group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white shadow-(--shadow-card)',
        featured && 'md:grid md:grid-cols-2 md:gap-0',
      )}
    >
      <Link to={`/noticias/${item.slug}`} className="relative block overflow-hidden">
        <img
          src={item.image}
          alt={item.imageAlt}
          className={cn(
            'h-52 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]',
            featured && 'md:h-full md:min-h-72',
          )}
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <Badge>{item.category}</Badge>
          <time dateTime={item.publishedAt} className="text-xs font-medium tracking-wide text-slate uppercase">
            {formatDate(item.publishedAt)}
          </time>
        </div>
        <h3 className={cn('font-serif text-navy', featured ? 'text-2xl' : 'text-xl')}>
          <Link to={`/noticias/${item.slug}`} className="hover:underline">
            {item.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate md:text-[0.95rem]">{item.excerpt}</p>
        <Link
          to={`/noticias/${item.slug}`}
          className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-river hover:underline"
        >
          Leia mais
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </article>
  )
}
