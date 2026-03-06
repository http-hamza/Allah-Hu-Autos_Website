import { cn } from '@/lib/utils'

// Shows a grey pulsing box while content is loading
// Usage: <Skeleton className="h-8 w-32" /> → grey pulsing rectangle

type SkeletonProps = {
  className?: string
}

export default function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        'animate-pulse rounded-lg bg-gray-200',
        className
      )}
    />
  )
}

// Pre-made skeleton for product cards
export function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-xl border overflow-hidden">
      <Skeleton className="aspect-square w-full" />
      <div className="p-3 space-y-2">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-5 w-24" />
      </div>
    </div>
  )
}