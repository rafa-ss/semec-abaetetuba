import { cn } from '@/lib/cn'

interface FilterChipsProps {
  label: string
  options: readonly string[]
  value: string
  onChange: (value: string) => void
}

export function FilterChips({ label, options, value, onChange }: FilterChipsProps) {
  return (
    <fieldset>
      <legend className="mb-2 text-xs font-bold tracking-[0.12em] text-slate uppercase">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const active = option === value
          return (
            <button
              key={option}
              type="button"
              onClick={() => onChange(option)}
              aria-pressed={active}
              className={cn(
                'min-h-10 rounded-full border px-3 py-1.5 text-sm font-semibold transition-colors',
                active
                  ? 'border-navy bg-navy text-white'
                  : 'border-line bg-white text-navy hover:border-river hover:text-river',
              )}
            >
              {option}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}
