
function PreviewSkeleton() {
  return (
    <div className="min-h-screen bg-slate-100 animate-pulse">
      <div className="max-w-3xl mx-auto py-10 px-4">
        <div className="bg-white shadow-sm px-8 sm:px-12 py-10 space-y-8">

          {/* Personal Information */}
          <section className="space-y-3">
            <div className="h-8 w-2/3 bg-gray-200 rounded-md" />
            <div className="h-4 w-1/2 bg-gray-200 rounded" />
            <div className="flex flex-wrap gap-3 pt-2">
              {Array.from({ length: 3 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-3 w-24 bg-gray-200 rounded"
                />
              ))}
            </div>
          </section>

          {/* Professional Summary */}
          <section className="space-y-3">
            <div className="h-5 w-40 bg-gray-300 rounded" />
            <div className="h-3 w-full bg-gray-200 rounded" />
            <div className="h-3 w-full bg-gray-200 rounded" />
            <div className="h-3 w-4/5 bg-gray-200 rounded" />
          </section>

          {/* Experience */}
          <section className="space-y-4">
            <div className="h-5 w-32 bg-gray-300 rounded" />

            {Array.from({ length: 2 }).map((_, idx) => (
              <div key={idx} className="space-y-3">
                <div className="flex justify-between gap-4">
                  <div className="h-4 w-40 bg-gray-200 rounded" />
                  <div className="h-3 w-24 bg-gray-200 rounded" />
                </div>
                <div className="h-3 w-32 bg-gray-200 rounded" />
                <div className="h-3 w-full bg-gray-200 rounded" />
                <div className="h-3 w-5/6 bg-gray-200 rounded" />
              </div>
            ))}
          </section>

          {/* Education */}
          <section className="space-y-4">
            <div className="h-5 w-28 bg-gray-300 rounded" />

            {Array.from({ length: 2 }).map((_, idx) => (
              <div key={idx} className="space-y-2">
                <div className="h-4 w-2/3 bg-gray-200 rounded" />
                <div className="h-3 w-1/2 bg-gray-200 rounded" />
                <div className="h-3 w-1/3 bg-gray-200 rounded" />
              </div>
            ))}
          </section>

          {/* Projects */}
          <section className="space-y-4">
            <div className="h-5 w-24 bg-gray-300 rounded" />

            {Array.from({ length: 2 }).map((_, idx) => (
              <div key={idx} className="space-y-2">
                <div className="h-4 w-40 bg-gray-200 rounded" />
                <div className="h-3 w-full bg-gray-200 rounded" />
                <div className="h-3 w-4/5 bg-gray-200 rounded" />
              </div>
            ))}
          </section>

          {/* Skills */}
          <section className="space-y-3">
            <div className="h-5 w-20 bg-gray-300 rounded" />
            <div className="flex flex-wrap gap-2">
              {Array.from({ length: 8 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-7 w-16 bg-gray-200 rounded-md"
                />
              ))}
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}

export default PreviewSkeleton;
