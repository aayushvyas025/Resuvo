
function ResumeBuilderSkeleton() {
  return (
    <main className="min-h-screen bg-slate-100 animate-pulse p-1">

      <div className="max-w-7xl mx-auto px-4 pb-8">
        <div className="grid lg:grid-cols-12 gap-8">

          {/* Left Panel: Resume Builder Form Skeleton */}
          <div className="relative lg:col-span-5 rounded-lg overflow-hidden">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 pt-4 space-y-6">

              {/* Progress Bar */}
              <div className="h-2 w-full bg-gray-200 rounded-full">
                <div className="h-2 w-1/3 bg-gray-300 rounded-full" />
              </div>

              {/* Section Navigation */}
              <div className="flex flex-wrap gap-3">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-9 w-20 bg-gray-200 rounded-lg"
                  />
                ))}
              </div>

              {/* Form Heading */}
              <div className="space-y-2">
                <div className="h-6 w-48 bg-gray-300 rounded-md" />
                <div className="h-4 w-64 bg-gray-200 rounded-md" />
              </div>

              {/* Form Fields */}
              <div className="space-y-5">
                {Array.from({ length: 4 }).map((_, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="h-4 w-28 bg-gray-200 rounded" />
                    <div className="h-11 w-full bg-gray-200 rounded-lg" />
                  </div>
                ))}

                {/* Textarea */}
                <div className="space-y-2">
                  <div className="h-4 w-36 bg-gray-200 rounded" />
                  <div className="h-28 w-full bg-gray-200 rounded-lg" />
                </div>

                {/* Navigation Buttons */}
                <div className="flex justify-between gap-4 pt-4">
                  <div className="h-10 w-24 bg-gray-200 rounded-lg" />
                  <div className="h-10 w-24 bg-gray-300 rounded-lg" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel: Resume Preview Skeleton */}
          <div className="lg:col-span-7 max-lg:mt-6">
            <div className="relative w-full">

              {/* Resume Action Buttons */}
              <div className="flex items-center justify-end gap-2 mb-4">
                <div className="h-9 w-20 bg-gray-200 rounded-lg" />
                <div className="h-9 w-24 bg-gray-200 rounded-lg" />
                <div className="h-9 w-24 bg-gray-200 rounded-lg" />
              </div>

              {/* Resume Document */}
              <div className="bg-white shadow-sm p-8 sm:p-10 space-y-7">

                {/* Personal Information */}
                <section className="space-y-3">
                  <div className="h-8 w-2/3 bg-gray-200 rounded-md" />
                  <div className="h-4 w-1/2 bg-gray-200 rounded" />
                  <div className="flex flex-wrap gap-3">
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
                      <div className="flex justify-between gap-3">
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
                <section className="space-y-3">
                  <div className="h-5 w-28 bg-gray-300 rounded" />
                  <div className="h-4 w-2/3 bg-gray-200 rounded" />
                  <div className="h-3 w-1/2 bg-gray-200 rounded" />
                  <div className="h-3 w-1/3 bg-gray-200 rounded" />
                </section>

                {/* Projects */}
                <section className="space-y-3">
                  <div className="h-5 w-24 bg-gray-300 rounded" />
                  <div className="h-4 w-40 bg-gray-200 rounded" />
                  <div className="h-3 w-full bg-gray-200 rounded" />
                  <div className="h-3 w-4/5 bg-gray-200 rounded" />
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

        </div>
      </div>
    </main>
  );
}

export default ResumeBuilderSkeleton;
