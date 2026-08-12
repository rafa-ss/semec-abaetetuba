import { EventsSection } from '@/components/home/EventsSection'
import { Hero } from '@/components/home/Hero'
import { Indicators } from '@/components/home/Indicators'
import { NewsSection } from '@/components/home/NewsSection'
import { Programs } from '@/components/home/Programs'
import { QuickAccess } from '@/components/home/QuickAccess'
import { Seo } from '@/components/ui/Seo'
import {
  getEvents,
  getIndicators,
  getNews,
  getPrograms,
  getQuickAccess,
} from '@/services/catalog'

export function HomePage() {
  return (
    <>
      <Seo
        title="SEMEC Abaetetuba — Secretaria Municipal de Educação"
        description="Portal institucional da Secretaria Municipal de Educação de Abaetetuba. Rede municipal, serviços, notícias, documentos e transparência."
        path="/"
      />
      <Hero />
      <QuickAccess items={getQuickAccess()} />
      <NewsSection items={getNews()} />
      <Indicators items={getIndicators()} />
      <Programs items={getPrograms()} />
      <EventsSection items={getEvents()} />
    </>
  )
}
