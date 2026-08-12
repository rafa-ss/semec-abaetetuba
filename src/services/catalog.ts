/**
 * Camada de serviço do frontend.
 *
 * Hoje as funções leem os arquivos em src/data (MOCK).
 * Quando o backend existir, substitua apenas as implementações deste arquivo
 * por fetch('/api/...'), mantendo as assinaturas.
 */
import { documents } from '@/data/documents'
import { events } from '@/data/events'
import { layoutIndicators } from '@/data/indicators'
import { news } from '@/data/news'
import { programs } from '@/data/programs'
import { quickAccess, services } from '@/data/services'
import { schools } from '@/data/schools'
import { transparencyRecords } from '@/data/transparency'
import { normalize } from '@/lib/format'
import type {
  DocumentCategory,
  DocumentItem,
  EventItem,
  IndicatorItem,
  NewsItem,
  ProgramItem,
  QuickAccessItem,
  School,
  SchoolModality,
  SchoolZone,
  SearchResult,
  ServiceItem,
  TransparencyRecord,
} from '@/types'

export function getNews(): NewsItem[] {
  return [...news].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
}

export function getFeaturedNews(): NewsItem[] {
  return getNews().filter((item) => item.featured)
}

export function getNewsBySlug(slug: string): NewsItem | undefined {
  return news.find((item) => item.slug === slug)
}

export function getRelatedNews(slug: string, limit = 3): NewsItem[] {
  const current = getNewsBySlug(slug)
  return getNews()
    .filter((item) => item.slug !== slug)
    .sort((a, b) => {
      if (!current) return 0
      if (a.category === current.category && b.category !== current.category) return -1
      if (b.category === current.category && a.category !== current.category) return 1
      return 0
    })
    .slice(0, limit)
}

export function getSchools(): School[] {
  return schools
}

export function getSchoolBySlug(slug: string): School | undefined {
  return schools.find((item) => item.slug === slug)
}

export function filterSchools(params: {
  query?: string
  zone?: SchoolZone | 'Todas'
  modality?: SchoolModality | 'Todas'
}): School[] {
  const q = params.query ? normalize(params.query) : ''
  return schools.filter((school) => {
    const matchesQuery =
      !q ||
      normalize(school.name).includes(q) ||
      normalize(school.neighborhood).includes(q) ||
      normalize(school.zone).includes(q)
    const matchesZone = !params.zone || params.zone === 'Todas' || school.zone === params.zone
    const matchesModality =
      !params.modality ||
      params.modality === 'Todas' ||
      school.modalities.includes(params.modality)
    return matchesQuery && matchesZone && matchesModality
  })
}

export function getDocuments(): DocumentItem[] {
  return [...documents].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
}

export function getDocumentBySlug(slug: string): DocumentItem | undefined {
  return documents.find((item) => item.slug === slug)
}

export function filterDocuments(params: {
  query?: string
  category?: DocumentCategory | 'Todas'
}): DocumentItem[] {
  const q = params.query ? normalize(params.query) : ''
  return getDocuments().filter((doc) => {
    const matchesQuery =
      !q || normalize(doc.title).includes(q) || normalize(doc.summary).includes(q)
    const matchesCategory =
      !params.category || params.category === 'Todas' || doc.category === params.category
    return matchesQuery && matchesCategory
  })
}

export function getServices(): ServiceItem[] {
  return services
}

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((item) => item.slug === slug)
}

export function getQuickAccess(): QuickAccessItem[] {
  return quickAccess
}

export function getEvents(): EventItem[] {
  return [...events].sort((a, b) => a.date.localeCompare(b.date))
}

export function getPrograms(): ProgramItem[] {
  return programs
}

export function getIndicators(): IndicatorItem[] {
  return layoutIndicators
}

export function getTransparency(): TransparencyRecord[] {
  return transparencyRecords
}

export function searchPortal(query: string): SearchResult[] {
  const q = normalize(query)
  if (q.length < 2) return []

  const results: SearchResult[] = []

  for (const item of news) {
    if (normalize(`${item.title} ${item.excerpt} ${item.category}`).includes(q)) {
      results.push({
        id: item.id,
        type: 'noticia',
        title: item.title,
        excerpt: item.excerpt,
        href: `/noticias/${item.slug}`,
        meta: item.category,
      })
    }
  }

  for (const item of documents) {
    if (normalize(`${item.title} ${item.summary} ${item.category}`).includes(q)) {
      results.push({
        id: item.id,
        type: 'documento',
        title: item.title,
        excerpt: item.summary,
        href: `/documentos/${item.slug}`,
        meta: item.category,
      })
    }
  }

  for (const item of schools) {
    if (normalize(`${item.name} ${item.neighborhood} ${item.zone} ${item.modalities.join(' ')}`).includes(q)) {
      results.push({
        id: item.id,
        type: 'escola',
        title: item.name,
        excerpt: `${item.zone} · ${item.neighborhood}`,
        href: `/escolas/${item.slug}`,
        meta: item.zone,
      })
    }
  }

  for (const item of services) {
    if (normalize(`${item.title} ${item.shortDescription} ${item.description}`).includes(q)) {
      results.push({
        id: item.id,
        type: 'servico',
        title: item.title,
        excerpt: item.shortDescription,
        href: item.href,
        meta: 'Serviço',
      })
    }
  }

  return results
}
