import { Info } from 'lucide-react'
import { cn } from '@/lib/cn'

interface MockBannerProps {
  children: string
  className?: string
}

export function MockBanner({ children, className }: MockBannerProps) {
  return (
    <div
      role="status"
      className={cn(
        'flex gap-3 rounded-md border border-miriti/40 bg-miriti/12 px-4 py-3 text-sm text-navy',
        className,
      )}
    >
      <Info className="mt-0.5 size-4 shrink-0 text-miriti-deep" aria-hidden />
      <p>
        <span className="font-bold">Dados demonstrativos. </span>
        {children}
      </p>
    </div>
  )
}
