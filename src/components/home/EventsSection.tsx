import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { splitDate } from '@/lib/format'
import type { EventItem } from '@/types'

export function EventsSection({ items }: { items: EventItem[] }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <SectionTitle
            kicker="Agenda"
            title="Próximos eventos"
            description="Formações, reuniões e atividades pedagógicas com datas demonstrativas."
          />
          <Link to="/noticias" className="mt-6 inline-block text-sm font-bold text-river hover:underline">
            Acompanhe também as notícias da rede
          </Link>
        </div>
        <ol className="divide-y divide-line rounded-xl border border-line bg-white">
          {items.map((event) => {
            const { day, month } = splitDate(event.date)
            return (
              <li key={event.id} className="flex gap-4 px-4 py-4 md:px-5">
                <div className="flex h-16 w-14 shrink-0 flex-col items-center justify-center rounded-lg bg-navy text-white">
                  <span className="font-serif text-2xl leading-none">{day}</span>
                  <span className="text-[0.68rem] font-bold tracking-wide uppercase">{month}</span>
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold tracking-wide text-tide uppercase">{event.type}</p>
                  <h3 className="font-serif text-lg text-navy">{event.title}</h3>
                  <p className="mt-1 text-sm text-slate">
                    {event.time} · <MapPin className="inline size-3.5" aria-hidden /> {event.location}
                  </p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
