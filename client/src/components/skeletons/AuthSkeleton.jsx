
function AuthSkeleton() {
  return (
    <main className="w-screen h-screen flex items-center justify-center bg-slate-100">
      <div className="w-full max-w-md mx-4 p-8 bg-white rounded-2xl shadow-sm animate-pulse">

        {/* Logo / Heading */}
        <div className="flex justify-center mb-6">
          <div className="h-12 w-12 rounded-xl bg-gray-200" />
        </div>

        <div className="h-7 w-48 bg-gray-200 rounded-md mx-auto mb-3" />
        <div className="h-4 w-64 bg-gray-200 rounded-md mx-auto mb-8" />

        {/* Form Fields */}
        <div className="space-y-5">
          {/* Email */}
          <div className="space-y-2">
            <div className="h-4 w-16 bg-gray-200 rounded" />
            <div className="h-11 w-full bg-gray-200 rounded-lg" />
          </div>

          {/* Password */}
          <div className="space-y-2">
            <div className="h-4 w-20 bg-gray-200 rounded" />
            <div className="h-11 w-full bg-gray-200 rounded-lg" />
          </div>

          {/* Submit Button */}
          <div className="h-11 w-full bg-gray-300 rounded-lg mt-6" />
        </div>

        {/* Footer */}
        <div className="h-4 w-48 bg-gray-200 rounded mx-auto mt-6" />
      </div>
    </main>
  );
}

export default AuthSkeleton;
