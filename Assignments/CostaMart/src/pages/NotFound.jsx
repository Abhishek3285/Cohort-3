import { ArrowLeft, Zap } from "lucide-react";
import { Link } from "react-router";

const NotFound = () => {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-[#0d0d0d] px-4 text-center text-white">
      <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-red-500">
        <Zap size={28} className="fill-black text-black" />
      </div>

      <h1 className="mt-6 font-syne text-7xl md:text-9xl font-bold text-red-500">
        404
      </h1>
      <h2 className="mt-2 font-syne text-2xl md:text-3xl font-bold">
        Page not found
      </h2>
      <p className="mt-3 max-w-md text-gray-500">
        The page you are looking for does not exist or has been moved.
      </p>

      <Link
        to="/home"
        className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-red-500 px-7 py-4 font-semibold hover:bg-red-400"
      >
        <ArrowLeft size={18} /> Back to Home
      </Link>
    </div>
  );
};

export default NotFound;
