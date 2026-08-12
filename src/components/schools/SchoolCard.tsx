import { Link } from 'react-router-dom'
import { MapPin, Phone } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import type { School } from '@/types'

export function SchoolCard({ school }: { school: School }) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-line bg-white p-5 shadow-(--shadow-card)">
      <div className="mb-3 flex flex-wrap gap-2">
        <Badge tone="navy">{school.zone}</Badge>
        {school.modalities.slice(0, 2).map((modality) => (
          <Badge key={modality}>{modality}</Badge>
        ))}
      </div>
      <h3 className="font-serif text-xl text-navy">
        <Link to={`/escolas/${school.slug}`} className="hover:underline">
          {school.name}
        </Link>
      </h3>
      <p className="mt-1 text-xs font-medium tracking-wide text-slate uppercase">{school.code}</p>
      <ul className="mt-4 space-y-2 text-sm text-slate">
        <li className="flex gap-2">
          <MapPin className="mt-0.5 size-4 shrink-0 text-tide" aria-hidden />
          <span>
            {school.address}
            <span className="block">{school.neighborhood}</span>
          </span>
        </li>
        <li className="flex gap-2">
          <Phone className="mt-0.5 size-4 shrink-0 text-tide" aria-hidden />
          {school.phone}
        </li>
      </ul>
      <p className="mt-3 text-sm text-slate">Turnos: {school.shifts.join(', ')}</p>
      <Link
        to={`/escolas/${school.slug}`}
        className="mt-auto pt-4 text-sm font-bold text-river hover:underline"
      >
        Ver ficha da escola
      </Link>
    </article>
  )
}
