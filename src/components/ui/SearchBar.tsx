import { Search } from 'lucide-react'
import { cn } from '@/lib/cn'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  label?: string
  id?: string
  className?: string
}

export function SearchBar({
  value,
  onChange,
  placeholder = 'Buscar…',
  label = 'Buscar',
  id = 'search',
  className,
}: SearchBarProps) {
  return (
    <div className={cn('w-full', className)}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate" aria-hidden />
        <input
          id={id}
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className="h-12 w-full rounded-md border border-line bg-white pr-3 pl-10 text-ink shadow-sm placeholder:text-slate/70 focus:border-river focus:ring-2 focus:ring-river/20 focus:outline-none"
        />
      </div>
    </div>
  )
}
