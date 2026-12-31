import { LogOutIcon, Menu, ShoppingCart, X, Zap } from "lucide-react";
import { useContext, useState } from "react";
import { NavLink, useNavigate } from "react-router";
import { MyStore } from "../context/MyContext";

const links = [
  { to: "/main", label: "Home" },
  { to: "/main/shop", label: "Shop" },
  { to: "/main/about", label: "About" },
];

const linkClass = ({ isActive }) =>
  isActive ? "text-red-500" : "text-gray-500";

const Navbar = () => {
  const navigate = useNavigate();
  const { cart, setIsCartOpen } = useContext(MyStore);
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/", { replace: true });
  };

  return (
    <div className="relative flex justify-between items-center h-10">
      {/* logo */}
      <div className="flex items-center gap-2 md:gap-4">
        <div className="h-8 w-8 rounded-xl bg-red-500 flex items-center justify-center">
          <Zap size={18} className="text-black fill-black" />
        </div>
        <h2 className="font-syne text-lg md:text-xl font-bold text-white">
          Costa<span className="text-red-500">Mart</span>
        </h2>
      </div>

      {/* desktop links */}
      <div className="hidden md:flex text-sm gap-8">
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} end className={linkClass}>
            {link.label}
          </NavLink>
        ))}
      </div>

      <div className="text-gray-300 text-sm flex items-center gap-2">
        <div className="bg-[#2d2d2d] flex items-center gap-2 border border-white/10 py-1 px-1 lg:px-4 rounded-xl">
          <h1 className="bg-red-500 px-2 py-1.5 rounded-lg text-white text-xs">
            {currentUser?.name?.charAt(0).toUpperCase()}
          </h1>
          <p className="hidden lg:block text-gray-300">{currentUser?.name}</p>
        </div>

        <button
          onClick={() => setIsCartOpen(true)}
          className="relative cursor-pointer border border-white/10 p-2 rounded-xl flex items-center"
        >
          <ShoppingCart className="text-white" size={16} />
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white">
              {cart.length}
            </span>
          )}
        </button>

        <button
          onClick={handleLogout}
          className="hover:bg-[#2d2d2d] hover:text-white cursor-pointer border border-white/10 p-2 rounded-xl flex items-center"
        >
          <LogOutIcon size={16} />
        </button>

        {/* hamburger */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden cursor-pointer border border-white/10 p-2 rounded-xl text-white"
        >
          {isMenuOpen ? <X size={16} /> : <Menu size={16} />}
        </button>
      </div>

      {/* mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-12 left-0 z-30 flex w-full flex-col gap-4 rounded-2xl border border-white/10 bg-[#151515] p-5">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end
              className={linkClass}
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
};

export default Navbar;
