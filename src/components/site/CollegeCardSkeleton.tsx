export function CollegeCardSkeleton() {
  return (
    <div className="glass overflow-hidden rounded-3xl">
      <div className="shimmer aspect-[16/10] w-full" />
      <div className="space-y-3 p-5">
        <div className="shimmer h-4 w-3/4 rounded" />
        <div className="flex gap-1.5">
          <div className="shimmer h-5 w-14 rounded-full" />
          <div className="shimmer h-5 w-14 rounded-full" />
          <div className="shimmer h-5 w-10 rounded-full" />
        </div>
        <div className="flex items-center justify-between pt-1">
          <div className="space-y-1">
            <div className="shimmer h-2.5 w-16 rounded" />
            <div className="shimmer h-4 w-20 rounded" />
          </div>
          <div className="shimmer h-8 w-16 rounded-full" />
        </div>
      </div>
    </div>
  );
}
