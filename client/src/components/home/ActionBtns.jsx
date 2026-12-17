import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function ActionBtns() {
  const { user } = useSelector((state) => state.auth);
  return (
    <div className="flex gap-2 p-3">
      <Link
        to="/auth?state=register"
        className="hidden md:block px-6 py-2 bg-indigo-500 hover:bg-indigo-700 active:scale-95 transition-all rounded-full text-white"
        hidden={user}
      >
        Get started
      </Link>
      <Link
        to="/auth?state=login"
        className="hidden md:block px-6 py-2 border active:scale-95 hover:bg-slate-50 transition-all rounded-full text-slate-700 hover:text-slate-900"
        hidden={user}
      >
        Login
      </Link>
      <Link
        to="/app"
        className="hidden md:block px-8 py-2 bg-indigo-500 hover:bg-indigo-700 active:scale-95 transition-all rounded-full text-white"
        hidden={!user}
      >
        Dashboard
      </Link>
    </div>
  );
}

export default ActionBtns;
