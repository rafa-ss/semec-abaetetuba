import { cn } from '@/lib/cn'

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('animate-pulse rounded-md bg-mist', className)} aria-hidden />
}

export function CardSkeleton() {
  return (
    <div className="rounded-xl border border-line bg-white p-5">
      <Skeleton className="h-4 w-24" />
      <Skeleton className="mt-3 h-6 w-3/4" />
      <Skeleton className="mt-3 h-16 w-full" />
    </div>
  )
}
