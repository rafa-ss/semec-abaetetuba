import { useMemo, useState } from 'react'
import { PageHero } from '@/components/ui/PageHero'
import { Seo } from '@/components/ui/Seo'
import { FilterChips } from '@/components/ui/FilterChips'
import { NewsCard } from '@/components/news/NewsCard'
import { getNews } from '@/services/catalog'
import type { NewsCategory } from '@/types'

const categories: Array<NewsCategory | 'Todas'> = [
  'Todas',
  'Rede municipal',
  'Formação',
  'Alimentação',
  'Inclusão',
  'Infraestrutura',
  'Eventos',
]

export function NoticiasPage() {
  const [category, setCategory] = useState<NewsCategory | 'Todas'>('Todas')
  const items = useMemo(() => {
    const all = getNews()
    return category === 'Todas' ? all : all.filter((item) => item.category === category)
  }, [category])

  return (
    <>
      <Seo
        title="Notícias"
        description="Notícias demonstrativas da Secretaria Municipal de Educação de Abaetetuba."
        path="/noticias"
      />
      <PageHero
        kicker="Comunicação"
        title="Notícias"
        description="Informes da rede municipal. As matérias desta versão são fictícias e marcam o lugar da futura assessoria de comunicação."
        crumbs={[
          { label: 'Início', href: '/' },
          { label: 'Notícias' },
        ]}
      />
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <FilterChips
          label="Categoria"
          options={categories}
          value={category}
          onChange={(value) => setCategory(value as NewsCategory | 'Todas')}
        />
        <ul className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <li key={item.id}>
              <NewsCard item={item} />
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
