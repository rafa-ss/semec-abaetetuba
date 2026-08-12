import { cn } from '@/lib/cn'

interface LogoProps {
  className?: string
  compact?: boolean
  light?: boolean
}

export function Logo({ className, compact = false, light = false }: LogoProps) {
  return (
    <span className={cn('flex items-center gap-3', className)}>
      <svg
        viewBox="0 0 56 56"
        className="size-11 shrink-0 md:size-12"
        role="img"
        aria-hidden
      >
        <rect width="56" height="56" rx="10" fill={light ? '#F6F2E8' : '#0B2E44'} />
        <path
          d="M10 38c5-5 10-3.5 13.5 0S32 43 38 38s9.5-5 12 0"
          fill="none"
          stroke="#C4A15A"
          strokeWidth="2"
        />
        <path
          d="M10 43.5c5-5 10-3.5 13.5 0S32 48.5 38 43.5s9.5-5 12 0"
          fill="none"
          stroke="#1A7A6D"
          strokeWidth="1.8"
        />
        <path
          d="M16 34V21.5L28 14.5 40 21.5V34"
          fill="none"
          stroke={light ? '#0B2E44' : '#F6F2E8'}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path d="M28 16v19" stroke="#C4A15A" strokeWidth="1.5" />
      </svg>
      {!compact ? (
        <span className="min-w-0 leading-tight">
          <span
            className={cn(
              'block text-[0.62rem] font-bold tracking-[0.16em] uppercase',
              light ? 'text-miriti' : 'text-tide',
            )}
          >
            Prefeitura de Abaetetuba
          </span>
          <span className={cn('block font-serif text-[1.15rem] font-semibold md:text-xl', light ? 'text-white' : 'text-navy')}>
            SEMEC
          </span>
          <span className={cn('block text-[0.78rem]', light ? 'text-white/75' : 'text-slate')}>
            Secretaria Municipal de Educação
          </span>
        </span>
      ) : null}
    </span>
  )
}
