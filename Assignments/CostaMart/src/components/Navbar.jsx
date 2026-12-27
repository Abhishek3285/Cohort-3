import { LogOutIcon, ShoppingCart, Zap } from "lucide-react";
import { useContext } from "react";
import { NavLink, useNavigate } from "react-router";
import { MyStore } from "../context/MyContext";

const Navbar = () => {
  const navigate = useNavigate();
  const { cart, setIsCartOpen } = useContext(MyStore);
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/login", { replace: true });
  };

  return (
    <div className="flex justify-between items-center h-10 ">
      <div>
        {/* logo */}
        <div className="relative flex items-center gap-4">
          <div className="h-8 w-8 rounded-xl bg-red-500 flex items-center justify-center">
            <Zap size={18} className="text-black fill-black" />
          </div>
          <h2 className="font-syne text-xl font-bold text-white">
            Costa<span className="text-red-500">Mart</span>
          </h2>
        </div>
      </div>
      <div className="text-gray-300 text-sm flex gap-8 ">
        <NavLink
          className={({ isActive }) =>
            isActive ? "text-red-500" : "text-gray-500"
          }
          to={"/home"}
        >
          Home
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive ? "text-red-500" : "text-gray-500"
          }
          to={"/shop"}
        >
          Shop
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive ? "text-red-500" : "text-gray-500"
          }
          to={"/about"}
        >
          About
        </NavLink>
      </div>
      <div className="text-gray-300 text-sm flex gap-2 ">
        <div className="bg-[#2d2d2d] flex items-center gap-2 border border-white/10 py-1 px-4 rounded-xl">
          <h1 className="bg-red-500 px-2 py-1.5 rounded-lg text-white text-xs">
            {currentUser?.name?.charAt(0).toUpperCase()}
          </h1>
          <p className="text-gray-300">{currentUser?.name}</p>
        </div>
        <button
          onClick={() => setIsCartOpen(true)}
          className="relative cursor-pointer border border-white/10 py-1 px-2 rounded-xl flex items-center"
        >
          <ShoppingCart className="text-white" size={18} />
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[12px] text-white">
              {cart.length}
            </span>
          )}
        </button>
        <div>
          <button
            onClick={() => handleLogout()}
            className="hover:bg-[#2d2d2d] hover:text-white cursor-pointer border border-white/10 p-2 rounded-xl flex items-center"
          >
            <LogOutIcon size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
