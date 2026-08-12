import { cn } from '@/lib/cn'

interface BadgeProps {
  children: string
  tone?: 'navy' | 'tide' | 'gold' | 'paper'
  className?: string
}

const tones = {
  navy: 'bg-navy text-white',
  tide: 'bg-tide/12 text-tide-deep',
  gold: 'bg-miriti/20 text-miriti-deep',
  paper: 'bg-white/15 text-white border border-white/25',
}

export function Badge({ children, tone = 'tide', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-[0.72rem] font-bold uppercase tracking-[0.08em]',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
