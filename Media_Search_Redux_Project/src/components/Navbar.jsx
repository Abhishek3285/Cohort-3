import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="bg-(--c3) flex  justify-between text-center p-5 text-xl font-semibold">
      <Link to='/'>Media Search</Link>
      <div className="flex gap-5 text-xl">
        <Link
          className="bg-(--c4) text-(--c1) font-medium text-base rounded px-4 py-1 active:scale-95"
          to="/"
        >
          Search
        </Link>
        <Link
          className="bg-(--c4) text-(--c1) font-medium text-base rounded px-4 py-1 active:scale-95"
          to="/collection"
        >
          Collection
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
