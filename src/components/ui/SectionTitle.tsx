import { cn } from '@/lib/cn'

interface SectionTitleProps {
  kicker?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  light?: boolean
}

export function SectionTitle({
  kicker,
  title,
  description,
  align = 'left',
  light = false,
}: SectionTitleProps) {
  return (
    <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center')}>
      {kicker ? (
        <p
          className={cn(
            'mb-2 text-[0.72rem] font-bold uppercase tracking-[0.18em]',
            light ? 'text-miriti' : 'text-tide',
          )}
        >
          {kicker}
        </p>
      ) : null}
      <h2
        className={cn(
          'font-serif text-3xl font-semibold tracking-tight text-balance md:text-4xl',
          light ? 'text-white' : 'text-navy',
        )}
      >
        {title}
      </h2>
      {description ? (
        <p className={cn('mt-3 text-base leading-relaxed md:text-lg', light ? 'text-white/80' : 'text-slate')}>
          {description}
        </p>
      ) : null}
    </div>
  )
}
