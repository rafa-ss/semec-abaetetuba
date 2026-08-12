export type NewsCategory =
  | 'Rede municipal'
  | 'Formação'
  | 'Alimentação'
  | 'Inclusão'
  | 'Infraestrutura'
  | 'Eventos'

export interface NewsItem {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string[]
  category: NewsCategory
  publishedAt: string
  image: string
  imageAlt: string
  featured?: boolean
}

export type SchoolZone = 'Urbana' | 'Rural' | 'Ilhas'
export type SchoolModality =
  | 'Educação Infantil'
  | 'Anos Iniciais'
  | 'Anos Finais'
  | 'EJA'
  | 'Educação Especial'

export interface School {
  id: string
  slug: string
  name: string
  code: string
  zone: SchoolZone
  modalities: SchoolModality[]
  address: string
  neighborhood: string
  phone: string
  email: string
  shifts: string[]
  studentsEstimate: string
  notes: string
}

export type DocumentCategory =
  | 'Portarias'
  | 'Resoluções'
  | 'Editais'
  | 'Calendários'
  | 'Comunicados'
  | 'Normativas'
  | 'Outros'

export interface DocumentItem {
  id: string
  slug: string
  title: string
  category: DocumentCategory
  publishedAt: string
  summary: string
  fileName: string
  fileSize: string
  pages: number
}

export interface ServiceItem {
  id: string
  slug: string
  title: string
  shortDescription: string
  description: string
  audience: string
  howTo: string[]
  icon: string
  href: string
  highlight?: boolean
}

export interface EventItem {
  id: string
  title: string
  date: string
  time: string
  location: string
  type: string
  description: string
}

export interface ProgramItem {
  id: string
  title: string
  description: string
  audience: string
  icon: string
}

export interface IndicatorItem {
  id: string
  label: string
  value: string
  note: string
}

export interface QuickAccessItem {
  id: string
  title: string
  description: string
  href: string
  icon: string
}

export interface Department {
  id: string
  name: string
  description: string
}

export interface TransparencyRecord {
  id: string
  title: string
  type: 'Receitas' | 'Despesas' | 'Licitações' | 'Contratos' | 'Convênios' | 'Obras' | 'Prestação de contas'
  period: string
  amount: string
  status: string
  summary: string
}

export interface SearchResult {
  id: string
  type: 'noticia' | 'documento' | 'escola' | 'servico'
  title: string
  excerpt: string
  href: string
  meta: string
}
