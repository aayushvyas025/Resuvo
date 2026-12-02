
function HomeSkeleton() {
  return (
    <main className="animate-pulse">
      {/* Header Skeleton */}
      <header className="w-full px-6 py-5 border-b border-gray-100">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="h-9 w-32 bg-gray-200 rounded-md" />

          {/* Navigation Links */}
          <div className="hidden sm:flex items-center gap-6">
            <div className="h-4 w-16 bg-gray-200 rounded" />
            <div className="h-4 w-20 bg-gray-200 rounded" />
            <div className="h-4 w-16 bg-gray-200 rounded" />
          </div>

          {/* Auth Button */}
          <div className="h-10 w-24 bg-gray-200 rounded-lg" />
        </div>
      </header>

      {/* Main / Hero Section Skeleton */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex flex-col items-center text-center gap-6">
          {/* Badge */}
          <div className="h-7 w-36 bg-gray-200 rounded-full" />

          {/* Heading */}
          <div className="space-y-3 w-full flex flex-col items-center">
            <div className="h-10 sm:h-14 w-3/4 bg-gray-200 rounded-lg" />
            <div className="h-10 sm:h-14 w-2/3 bg-gray-200 rounded-lg" />
          </div>

          {/* Description */}
          <div className="space-y-2 w-full flex flex-col items-center">
            <div className="h-4 w-4/5 sm:w-2/3 bg-gray-200 rounded" />
            <div className="h-4 w-3/5 sm:w-1/2 bg-gray-200 rounded" />
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mt-4">
            <div className="h-12 w-36 bg-gray-300 rounded-lg" />
            <div className="h-12 w-36 bg-gray-200 rounded-lg" />
          </div>

          {/* Preview Image / Resume Preview */}
          <div className="w-full max-w-4xl h-64 sm:h-96 bg-gray-200 rounded-2xl mt-8" />
        </div>
      </section>

      {/* Footer Skeleton */}
      <footer className="border-t border-gray-100 px-6 py-12">
        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-8">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="space-y-4">
              <div className="h-5 w-24 bg-gray-200 rounded" />
              <div className="space-y-3">
                <div className="h-4 w-20 bg-gray-200 rounded" />
                <div className="h-4 w-28 bg-gray-200 rounded" />
                <div className="h-4 w-24 bg-gray-200 rounded" />
              </div>
            </div>
          ))}
        </div>
      </footer>
    </main>
  );
}

export default HomeSkeleton;
