function DashboardSkeleton() {
  return (
    <main>
      <div className="max-w-7xl mx-auto px-4 py-8 animate-pulse">
        {/* Dashboard Greeting Skeleton */}
        <div className="mb-6 space-y-3">
          <div className="h-8 w-64 bg-gray-200 rounded-md" />
          <div className="h-4 w-80 bg-gray-200 rounded-md" />
        </div>

        {/* Dashboard Action Buttons Skeleton */}
        <div className="flex gap-4">
          <div className="h-11 w-40 bg-gray-200 rounded-lg" />
          <div className="h-11 w-40 bg-gray-200 rounded-lg" />
        </div>

        {/* Horizontal Rule Skeleton */}
        <div className="h-px bg-gray-200 my-6 sm:w-[305px]" />

        {/* Resume Cards Skeleton */}
        <div className="grid grid-cols-2 sm:flex flex-wrap gap-4">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div
              key={idx}
              className="w-full sm:w-48 h-52 bg-gray-200 rounded-xl"
            >
              <div className="p-4 space-y-3">
                <div className="h-5 w-3/4 bg-gray-300 rounded-md" />
                <div className="h-3 w-1/2 bg-gray-300 rounded-md" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

export default DashboardSkeleton;
