import { cn } from "@/lib/utils";

interface ShimmerProps {
  className?: string;
}

export function Shimmer({ className }: ShimmerProps) {
  return (
    <div
      className={cn(
        "animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent bg-[length:200%_100%]",
        className
      )}
    />
  );
}

export function ShimmerCard({ className }: ShimmerProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-lg border bg-card p-6",
        className
      )}
    >
      <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="space-y-3">
        <div className="h-4 w-1/3 rounded bg-muted/50" />
        <div className="h-8 w-1/2 rounded bg-muted/50" />
        <div className="h-3 w-1/4 rounded bg-muted/50" />
      </div>
    </div>
  );
}

export function ShimmerTable({ className }: ShimmerProps) {
  return (
    <div className={cn("space-y-3", className)}>
      {/* Header */}
      <div className="flex gap-4 border-b pb-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-4 flex-1 rounded bg-muted/50" />
        ))}
      </div>
      {/* Rows */}
      {Array.from({ length: 10 }).map((_, rowIndex) => (
        <div key={rowIndex} className="relative overflow-hidden rounded">
          <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="flex gap-4">
            {Array.from({ length: 6 }).map((_, colIndex) => (
              <div key={colIndex} className="h-10 flex-1 rounded bg-muted/30" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function ShimmerForm({ className }: ShimmerProps) {
  return (
    <div className={cn("space-y-6", className)}>
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="space-y-2">
          <div className="h-4 w-24 rounded bg-muted/50" />
          <div className="h-10 w-full rounded bg-muted/30" />
        </div>
      ))}
    </div>
  );
}
