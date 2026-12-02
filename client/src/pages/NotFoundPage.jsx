
import { Link } from "react-router-dom";
import { ArrowLeftIcon, HomeIcon } from "lucide-react";

function NotFoundPage() {
  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-center px-4 py-10 bg-slate-50 text-center">

      {/* Error Code */}
      <h1 className="text-7xl sm:text-8xl md:text-9xl font-bold text-indigo-500">
        404
      </h1>

      {/* Divider */}
      <div className="h-1 w-14 sm:w-16 rounded-full bg-indigo-500 my-4 sm:my-6" />

      {/* Heading */}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
        Page Not Found
      </h2>

      {/* Description */}
      <p className="text-sm sm:text-base text-gray-500 mt-4 max-w-sm sm:max-w-md leading-relaxed">
        The page you are looking for might have been removed, had its name
        changed, or is temporarily unavailable.
      </p>

      {/* Return Home Button */}
      <div className="mt-7">
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 bg-indigo-700 hover:bg-indigo-500 px-6 sm:px-8 py-3 text-sm sm:text-base text-white rounded-lg active:scale-95 transition-all duration-200"
        >
          <HomeIcon className="size-4" />
          Return Home
        </Link>
      </div>

    </main>
  );
}

export default NotFoundPage;

